"use client";
import Script from "next/script";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendNote } from "@/app/actions";
import type { ContactState } from "@/lib/contact";

declare global {
  interface Window {
    turnstile?: {
      render: (box: HTMLElement, options: Record<string, string>) => string;
      reset: (id: string) => void;
      remove: (id: string) => void;
    };
  }
}
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const fields = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", autoComplete: "email", type: "email" },
  { name: "message", label: "Message" },
] as const;

export function ContactForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(sendNote, { status: "idle" } as ContactState);
  const form = useRef<HTMLFormElement>(null);
  const human = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);

  // Cloudflare Turnstile, usually invisible: it adds a cf-turnstile-response field that the server checks.
  // Rendered explicitly because the footer is re-created on every page change.
  const renderHuman = () => {
    if (!siteKey || !human.current || widget.current || !window.turnstile) return;
    widget.current = window.turnstile.render(human.current, { sitekey: siteKey, theme: "dark", appearance: "interaction-only" });
  };
  useEffect(() => {
    renderHuman();
    return () => {
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = undefined;
    };
  }, []);
  // A token works once, so a retry needs a fresh one. After a sent note, wait until the visitor starts another.
  useEffect(() => {
    if (state.status === "idle" || !widget.current) return;
    if (state.status !== "sent") return window.turnstile?.reset(widget.current);
    window.turnstile?.remove(widget.current);
    widget.current = undefined;
    const box = form.current;
    box?.addEventListener("focusin", renderHuman, { once: true });
    return () => box?.removeEventListener("focusin", renderHuman);
  }, [state]);

  // The thank-you leaves after three seconds.
  const [thanked, setThanked] = useState<ContactState>();
  useEffect(() => {
    if (state.status !== "sent") return;
    const timer = setTimeout(() => setThanked(state), 3000);
    return () => clearTimeout(timer);
  }, [state]);

  // After a note is sent, the three pieces in the closing line slot into place again.
  useEffect(() => {
    const footer = form.current?.closest(".contact");
    if (state.status !== "sent" || !footer) return;
    footer.classList.remove("sent");
    void (footer as HTMLElement).offsetWidth; // restart the animation
    footer.classList.add("sent");
  }, [state]);

  const fallback = <a href={`mailto:${email}`}>{email}</a>;
  const settled = !pending && state.status;

  return (
    <form className="note" action={action} ref={form}>
      <p className="mono dim">Or leave a note</p>
      {fields.map((field) => {
        const error = state.errors?.[field.name];
        const props = {
          id: `note-${field.name}`,
          name: field.name,
          required: true,
          defaultValue: state.values?.[field.name] ?? "",
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `note-${field.name}-error` : undefined,
        };
        return (
          <div className="field" key={field.name}>
            <label className="mono" htmlFor={props.id}>
              {field.label}
            </label>
            {field.name === "message" ? (
              <textarea {...props} rows={3} maxLength={5000} />
            ) : (
              <input {...props} type={"type" in field ? field.type : "text"} autoComplete={field.autoComplete} maxLength={field.name === "name" ? 100 : 254} />
            )}
            {error && (
              <p className="err" id={props["aria-describedby"]}>
                {error}
              </p>
            )}
          </div>
        );
      })}
      {siteKey && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onReady={renderHuman} />
          <div className="human" ref={human} />
        </>
      )}
      <div className="send-row">
        <button className="btn" type="submit" disabled={pending}>
          Send note <span className="glyph sh" aria-hidden="true" />
        </button>
        <p className={`status mono${settled === "sent" ? " ok" : settled === "limited" || settled === "failed" || settled === "unverified" ? " fail" : ""}`} role="status">
          {pending ? (
            "Sending…"
          ) : state.status === "sent" && state !== thanked ? (
            <>
              <span className="mini" aria-hidden="true">
                <span className="sh qbr" />
                <span className="sh ring" />
                <span className="sh qtl" />
              </span>
              Thanks, I’ll reply soon.
            </>
          ) : state.status === "unverified" ? (
            <>I couldn’t confirm the note came from a person. Please try again.</>
          ) : state.status === "limited" ? (
            <>That’s a few notes in a short time. Please email me at {fallback} instead.</>
          ) : state.status === "failed" ? (
            <>The note didn’t send. Your text is still here; please try again or email me at {fallback}.</>
          ) : null}
        </p>
      </div>
    </form>
  );
}

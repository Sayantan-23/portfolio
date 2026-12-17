"use client";
import { useActionState, useEffect, useRef } from "react";
import { sendNote } from "@/app/actions";
import type { ContactState } from "@/lib/contact";

const fields = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", autoComplete: "email", type: "email" },
  { name: "message", label: "Message" },
] as const;

export function ContactForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(sendNote, { status: "idle" } as ContactState);
  const form = useRef<HTMLFormElement>(null);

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
      <div className="trap" aria-hidden="true">
        <label htmlFor="note-company">Company</label>
        <input id="note-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="send-row">
        <button className="btn" type="submit" disabled={pending}>
          Send note <span className="glyph sh" aria-hidden="true" />
        </button>
        <p className={`status mono${settled === "sent" ? " ok" : settled === "limited" || settled === "failed" ? " fail" : ""}`} role="status">
          {pending ? (
            "Sending…"
          ) : state.status === "sent" ? (
            <>
              <span className="mini" aria-hidden="true">
                <span className="sh qbr" />
                <span className="sh ring" />
                <span className="sh qtl" />
              </span>
              Thanks, I’ll reply soon.
            </>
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

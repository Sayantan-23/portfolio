import { z } from "zod";

export const noteSchema = z.object({
  name: z.string().trim().min(1, "Add your name.").max(100, "Keep the name under 100 characters."),
  email: z.string().trim().max(254).pipe(z.email("Enter an email I can reply to.")),
  message: z.string().trim().min(1, "Write a short message.").max(5000, "Keep the message under 5,000 characters."),
});
export type Note = z.output<typeof noteSchema>;
type Field = keyof Note;

export type ContactState = {
  status: "idle" | "sent" | "invalid" | "limited" | "failed";
  errors?: Partial<Record<Field, string>>;
  // what the visitor typed, so nothing is lost when a note is not sent
  values?: Record<Field, string>;
};

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

// shortcut: per-process memory, so the limit resets on restart and is per instance on serverless hosts; move to the database or a KV store if spam gets through.
export function allowNote(ip: string, now = Date.now()) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return false;
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  return true;
}

export async function handleNote(
  form: FormData,
  ip: string,
  send: (note: Note) => Promise<boolean>,
  now = Date.now(),
): Promise<ContactState> {
  const text = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" ? value : "";
  };
  // Honeypot: people never see this field. Pretend it worked so bots learn nothing.
  if (text("company")) return { status: "sent" };
  const values = { name: text("name"), email: text("email"), message: text("message") };
  const parsed = noteSchema.safeParse(values);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) errors[issue.path[0] as Field] ??= issue.message;
    return { status: "invalid", errors, values };
  }
  if (!allowNote(ip, now)) return { status: "limited", values };
  return (await send(parsed.data)) ? { status: "sent" } : { status: "failed", values };
}

export async function sendWithResend(note: Note, to: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is not set.");
    return false;
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-contact-form",
      },
      body: JSON.stringify({
        // Resend's shared test sender; it delivers only to the account owner's address until a domain is verified.
        from: "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: note.email,
        subject: `Portfolio note from ${note.name.replace(/\s+/g, " ")}`,
        text: `${note.message}\n\n— ${note.name} <${note.email}>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error(`Contact form: Resend answered ${response.status}.`);
    return response.ok;
  } catch (error) {
    console.error("Contact form: could not reach Resend.", error instanceof Error ? error.name : "");
    return false;
  }
}

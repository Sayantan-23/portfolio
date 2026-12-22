"use server";
import { headers } from "next/headers";
import { handleNote, sendWithResend, type ContactState } from "@/lib/contact";
import { allowHit, clientIp } from "@/lib/rate-limit";
import { verifyHuman } from "@/lib/turnstile";
import { profile } from "@/lib/profile";

export async function sendNote(_previous: ContactState, form: FormData): Promise<ContactState> {
  const ip = clientIp(await headers());
  return handleNote(
    form,
    {
      human: (token) => verifyHuman(token, ip),
      // Five notes per address in ten minutes. If the database is down, notes still go out (Turnstile still applies).
      allow: () =>
        allowHit(`contact:${ip}`, 5, 600).catch(() => {
          console.error("Contact form: rate limit unavailable.");
          return true;
        }),
    },
    (note) => sendWithResend(note, profile.email),
  );
}

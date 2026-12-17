"use server";
import { headers } from "next/headers";
import { handleNote, sendWithResend, type ContactState } from "@/lib/contact";
import { profile } from "@/lib/profile";

export async function sendNote(_previous: ContactState, form: FormData): Promise<ContactState> {
  const list = await headers();
  // shortcut: trusts the first forwarded address, which a client can forge when no proxy overwrites it; use the host's verified client-IP header once hosting is chosen.
  const ip = list.get("x-forwarded-for")?.split(",")[0].trim() || list.get("x-real-ip") || "unknown";
  return handleNote(form, ip, (note) => sendWithResend(note, profile.email));
}

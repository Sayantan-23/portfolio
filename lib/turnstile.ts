import "server-only";

/** Checks a Cloudflare Turnstile token. Without a secret key, development skips the check and production refuses. */
export async function verifyHuman(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      console.error("Contact form: TURNSTILE_SECRET_KEY is not set.");
      return false;
    }
    return true;
  }
  if (!token || token.length > 2048) return false;
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, ...(ip !== "unknown" ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(8000),
    });
    return ((await response.json()) as { success?: boolean }).success === true;
  } catch {
    console.error("Contact form: could not reach Turnstile.");
    return false;
  }
}

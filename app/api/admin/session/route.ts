import { cookies } from "next/headers";
import { authConfigured, createSession, passwordMatches, sessionCookie, verifySession } from "@/lib/session";
import { allowHit, clearHits, clientIp } from "@/lib/rate-limit";
import { body, json, sameOrigin } from "@/lib/admin-api";

// Is this browser signed in? The admin pages ask this before loading anything.
export async function GET() {
  return json({ admin: await verifySession((await cookies()).get(sessionCookie)?.value) });
}

// Sign in. Each address gets 10 tries per 15 minutes, so a stranger guessing can only lock themselves out.
export async function POST(request: Request) {
  if (!authConfigured()) return json({ error: "Admin access is not configured. Set ADMIN_PASSWORD and a session secret on the server." }, 503);
  if (!sameOrigin(request)) return json({ error: "Sign in from the admin page." }, 403);
  const { password } = await body(request);
  if (typeof password !== "string" || password.length > 1024) return json({ error: "The password was not accepted." }, 400);
  const key = `login:${clientIp(request.headers)}`;
  try {
    if (!(await allowHit(key, 10, 15 * 60))) return json({ error: "Too many sign-in attempts. Please try again in 15 minutes." }, 429);
    if (!passwordMatches(password)) return json({ error: "The password was not accepted." }, 401);
    await clearHits(key);
  } catch {
    return json({ error: "Sign-in is temporarily unavailable. Check the database connection and try again." }, 503);
  }
  (await cookies()).set(sessionCookie, await createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 8 * 60 * 60,
  });
  return json({ admin: true });
}

// Sign out.
export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Sign out from the admin page." }, 403);
  (await cookies()).delete(sessionCookie);
  return json({ admin: false });
}

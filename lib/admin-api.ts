import "server-only";
import { cookies } from "next/headers";
import { apiTokenMatches, sessionCookie, verifySession } from "./session";

/** A request may use the admin API with the bearer token, or with the admin session cookie from this site. */
export async function authorized(request: Request) {
  const header = request.headers.get("authorization");
  if (header?.startsWith("Bearer ")) return apiTokenMatches(header.slice(7));
  if (!(await verifySession((await cookies()).get(sessionCookie)?.value))) return false;
  // Cookies travel with requests from other sites too, so changes must come from a page on this site.
  return request.method === "GET" || sameOrigin(request);
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return !!origin && !!host && new URL(origin).host === host;
  } catch {
    return false;
  }
}

export const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
export const denied = () => json({ error: "Sign in again, or check the API token." }, 401);

/** Reads a JSON object body; anything else becomes an empty object, which validation then rejects. */
export async function body(request: Request): Promise<Record<string, unknown>> {
  try {
    const value = await request.json();
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

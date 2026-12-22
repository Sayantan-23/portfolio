import "server-only";
import { database } from "./db";

/** Counts one hit for `key` and says whether it is within `limit` hits per window. */
export async function allowHit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const { rows } = await database().query<{ hits: number }>(
    `INSERT INTO rate_limits(key,hits,window_start) VALUES($1,1,now())
     ON CONFLICT(key) DO UPDATE SET
       hits=CASE WHEN rate_limits.window_start < now()-make_interval(secs=>$2) THEN 1 ELSE rate_limits.hits+1 END,
       window_start=CASE WHEN rate_limits.window_start < now()-make_interval(secs=>$2) THEN now() ELSE rate_limits.window_start END
     RETURNING hits`,
    [key, windowSeconds],
  );
  // Now and then, drop rows whose windows ended long ago so the table stays small.
  if (Math.random() < 0.02) await database().query("DELETE FROM rate_limits WHERE window_start < now()-interval '1 day'");
  return rows[0].hits <= limit;
}

export async function clearHits(key: string) {
  await database().query("DELETE FROM rate_limits WHERE key=$1", [key]);
}

// shortcut: Vercel overwrites X-Forwarded-For, so it can't be faked there; a host that passes the client's header through would let it be forged, so recheck this if the site leaves Vercel.
export function clientIp(headers: Headers) {
  return headers.get("x-forwarded-for")?.split(",")[0].trim() || headers.get("x-real-ip") || "unknown";
}

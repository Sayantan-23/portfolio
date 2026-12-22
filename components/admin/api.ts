import type { Project } from "@/lib/project";

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; error: string; fields?: Record<string, string> };

/** Calls the private admin API from the browser. A lost session sends the visitor to the sign-in page. */
export async function api<T>(path: string, method = "GET", body?: unknown): Promise<ApiResult<T>> {
  try {
    const response = await fetch(`/api/admin${path}`, {
      method,
      cache: "no-store",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    if (response.status === 401 && path !== "/session") location.assign("/admin/login");
    return response.ok
      ? { ok: true, data }
      : { ok: false, status: response.status, error: data.error ?? "Something went wrong. Please try again.", fields: data.fields };
  } catch {
    return { ok: false, status: 0, error: "The server could not be reached. Check your connection and try again." };
  }
}

export type { Project };

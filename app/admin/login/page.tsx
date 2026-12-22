"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/lib/profile";
import { toggleTheme, useDarkTheme } from "@/components/site/theme-switch";
import { api } from "@/components/admin/api";
import { Icon } from "@/components/admin/icon";

export default function LoginPage() {
  const router = useRouter();
  const dark = useDarkTheme();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  // Already signed in: go straight to the dashboard.
  useEffect(() => {
    api<{ admin: boolean }>("/session").then((result) => result.ok && result.data.admin && router.replace("/admin"));
  }, [router]);

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const result = await api("/session", "POST", { password: new FormData(event.currentTarget).get("password") });
    if (result.ok) return router.replace("/admin");
    setPending(false);
    setError(result.error);
  }

  return (
    <div className="ad-login">
      <button className="ad-btn icon quiet ad-login-theme" type="button" onClick={toggleTheme} aria-pressed={dark} aria-label="Dark mode">
        <Icon name={dark ? "sun" : "moon"} />
      </button>
      <main id="main" className="ad-login-box">
        <div className="ad-brand">
          <span className="ad-logo" aria-hidden="true"><i /></span>
          <span>
            <strong>{profile.name}</strong>
            <small>Portfolio admin</small>
          </span>
        </div>
        <form className="ad-card ad-card-body" onSubmit={signIn}>
          <div>
            <h1>Sign in</h1>
            <p className="ad-muted">Enter the admin password to manage your projects.</p>
          </div>
          {error && (
            <p className="ad-notice error" role="alert">
              {error}
            </p>
          )}
          <div className="ad-field">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required maxLength={1024} autoFocus />
          </div>
          <button className="ad-btn primary wide" disabled={pending}>
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <Link className="ad-back" href="/">
          <Icon name="back" />
          Back to the site
        </Link>
      </main>
    </div>
  );
}

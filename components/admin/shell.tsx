"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/lib/profile";
import { toggleTheme, useDarkTheme } from "@/components/site/theme-switch";
import { api } from "./api";
import { Icon } from "./icon";

// Sections of the admin. Projects is the only one today; later CMS sections are added here.
const sections = [{ href: "/admin", label: "Projects", icon: "projects" as const }];

/** Dashboard frame: sidebar, top bar and content. Nothing loads until the browser confirms the session. */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const dark = useDarkTheme();
  const [ready, setReady] = useState(false);
  // The phone drawer remembers the page it opened on, so moving to another page closes it.
  const [navPath, setNavPath] = useState<string | null>(null);
  const navOpen = navPath === path;
  const setNavOpen = (open: boolean) => setNavPath(open ? path : null);

  useEffect(() => {
    api<{ admin: boolean }>("/session").then((result) => {
      if (result.ok && result.data.admin) setReady(true);
      else router.replace("/admin/login");
    });
  }, [router]);

  // Esc closes the phone drawer.
  useEffect(() => {
    if (!navOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setNavPath(null);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [navOpen]);

  async function signOut() {
    await api("/session", "DELETE");
    router.replace("/admin/login");
  }

  const crumbs = path === "/admin" ? ["Projects"] : path.endsWith("/new") ? ["Projects", "New project"] : ["Projects", "Edit project"];

  return (
    <div className="ad-app" data-nav={navOpen ? "open" : undefined}>
      <aside className="ad-side" aria-label="Admin">
        <Link className="ad-brand" href="/admin">
          <span className="ad-logo" aria-hidden="true"><i /></span>
          <span>
            <strong>{profile.name}</strong>
            <small>Portfolio admin</small>
          </span>
        </Link>
        <nav className="ad-nav" aria-label="Sections">
          <p className="ad-nav-label">Content</p>
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              aria-current={path === section.href || path.startsWith("/admin/projects") ? "page" : undefined}
            >
              <Icon name={section.icon} />
              {section.label}
            </Link>
          ))}
          <p className="ad-nav-label">Site</p>
          <a href="/" target="_blank" rel="noopener">
            <Icon name="external" />
            View site
          </a>
        </nav>
        <div className="ad-side-foot">
          <button type="button" onClick={toggleTheme} aria-pressed={dark}>
            <Icon name={dark ? "sun" : "moon"} />
            {dark ? "Light mode" : "Dark mode"}
          </button>
          <button type="button" onClick={signOut}>
            <Icon name="logout" />
            Log out
          </button>
        </div>
      </aside>
      {navOpen && <div className="ad-scrim" onClick={() => setNavOpen(false)} />}
      <div className="ad-main">
        <header className="ad-top">
          <button className="ad-btn icon quiet ad-menu-btn" type="button" onClick={() => setNavOpen(true)} aria-label="Open menu">
            <Icon name="menu" />
          </button>
          <ol className="ad-crumbs">
            {crumbs.map((crumb, i) => (
              <li key={crumb} aria-current={i === crumbs.length - 1 ? "page" : undefined}>
                {i < crumbs.length - 1 ? <Link href="/admin">{crumb}</Link> : crumb}
              </li>
            ))}
          </ol>
          <button className="ad-btn icon quiet ad-top-theme" type="button" onClick={toggleTheme} aria-pressed={dark} aria-label="Dark mode">
            <Icon name={dark ? "sun" : "moon"} />
          </button>
        </header>
        <main id="main" className="ad-content">
          {ready ? children : <p className="ad-loading" role="status">Checking your session…</p>}
        </main>
      </div>
    </div>
  );
}

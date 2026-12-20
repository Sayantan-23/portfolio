import Link from "next/link";
import { profile } from "@/lib/profile";
import { navLinks } from "./nav-links";
import { SiteMenu } from "./site-menu";
import { ThemeSwitch } from "./theme-switch";

export function SiteHeader({ current }: { current?: "work" }) {
  return (
    <header className="header">
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label={`${profile.name}, home`}>
          <span className="glyph sh qbr c-acc" aria-hidden="true" />
          {profile.name}
        </Link>
        <nav className="nav" aria-label="Main navigation">
          {navLinks.map((link) =>
            link.page ? (
              <Link href={link.href} aria-current={current === link.page ? "page" : undefined} key={link.label}>
                {link.label}
              </Link>
            ) : (
              <a className={link.optional ? "opt" : undefined} href={link.href} key={link.label}>
                {link.label}
              </a>
            ),
          )}
          {profile.resume && <a href={profile.resume}>Résumé</a>}
        </nav>
        <div className="bar-end">
          <ThemeSwitch />
          <SiteMenu current={current} />
          <a className="btn small" href={`mailto:${profile.email}`}>
            Say hello <span className="glyph sh" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="progress" aria-hidden="true" />
    </header>
  );
}

import Link from "next/link";
import { profile } from "@/lib/profile";
import { ThemeSwitch } from "./theme-switch";

/* eslint-disable @next/next/no-html-link-for-pages -- plain hash links scroll natively on the home page and load it from elsewhere */
export function SiteHeader({ current }: { current?: "work" }) {
  return (
    <header className="header">
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label={`${profile.name}, home`}>
          <span className="glyph sh qbr c-acc" aria-hidden="true" />
          {profile.name}
        </Link>
        <nav className="nav" aria-label="Main navigation">
          <a className="opt" href="/#about">About</a>
          <a className="opt" href="/#experience">Experience</a>
          <a className="opt" href="/#toolkit">Toolkit</a>
          <Link href="/work" aria-current={current === "work" ? "page" : undefined}>
            Work
          </Link>
          <a href="#contact">Contact</a>
        </nav>
        <div className="bar-end">
          <ThemeSwitch />
          <a className="btn small" href={`mailto:${profile.email}`}>
            Say hello <span className="glyph sh" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="progress" aria-hidden="true" />
    </header>
  );
}
/* eslint-enable @next/next/no-html-link-for-pages */

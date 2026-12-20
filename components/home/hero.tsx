import Link from "next/link";
import type { CSSProperties } from "react";
import { profile, yearsSince } from "@/lib/profile";
import { TileSheet } from "./tile-sheet";

const lines = ["Sayantan", "Ghosh"];

export function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="name">
      <div>
        <p className="role-line mono">
          <span className="glyph sh qtl" aria-hidden="true" />
          {profile.roleLine}
        </p>
        <h1 className="name" id="name">
          <span className="sr">{profile.name}</span>
          <span aria-hidden="true">
            {lines.map((line, n) => (
              <span className="line" style={{ "--d": `${0.35 + n * 0.15}s` } as CSSProperties} key={line}>
                {/* --k counts letters across both lines, for the staggered entry */}
                {[...line].map((letter, j) => (
                  <span className="ltr" style={{ "--k": n * lines[0].length + j } as CSSProperties} key={j}>
                    {letter}
                  </span>
                ))}
                {n === 1 && <span className="sq" />}
              </span>
            ))}
          </span>
        </h1>
        <p className="lede">{profile.lede}</p>
        <div className="actions">
          <Link className="btn" href="/work">
            View my work <span className="glyph sh" aria-hidden="true" />
          </Link>
          <a className="btn line" href="#contact">
            Get in touch
          </a>
        </div>
        <dl className="spec">
          {[...profile.spec, ["Experience", yearsSince(profile.experience.start)]].map(([term, value]) => (
            <div key={term}>
              <dt className="mono">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <TileSheet />
    </section>
  );
}

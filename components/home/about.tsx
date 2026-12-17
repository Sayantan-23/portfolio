import type { CSSProperties } from "react";
import { profile } from "@/lib/profile";
import { SectionLabel } from "@/components/site/section-heading";

// The 3×3 "Fig. 02 / Kolkata" figure; cells without a colour are empty.
const figure = ["qbr c-ink", "c-tone", "qbl c-acc", "disc c-acc", "", "arch c-ink", "", "qtr c-ink", "qtl c-mute"];
const Mark = ({ i, children }: { i: number; children: string }) => <mark style={{ "--i": i } as CSSProperties}>{children}</mark>;

export function About() {
  return (
    <section className="wrap section" id="about" aria-labelledby="about-title">
      <SectionLabel shape="qbr" id="about-title">About</SectionLabel>
      <div className="about">
        <div className="fig reveal" aria-hidden="true">
          <div className="cluster">
            {figure.map((cls, i) => <span className={`sh ${cls}`} key={i} />)}
          </div>
          <p className="fig-cap mono"><span>Fig. 02</span><span>Kolkata</span></p>
        </div>
        <div>
          {/* the marks sweep in one after another on scroll */}
          <p className="statement">
            I’m a <Mark i={0}>software engineer</Mark> in Kolkata. I <Mark i={1}>lead a team</Mark> at Weloin and build{" "}
            <Mark i={2}>web and mobile apps</Mark>, from the flows people use to the <Mark i={3}>APIs and data</Mark> that power them.
          </p>
          <div className="story">
            <div className="reveal">
              <span className="mono">How I work</span>
              <p className="story-text">{profile.about.howIWork}</p>
            </div>
            <dl className="kv reveal">
              {profile.about.facts.map(([term, value]) => (
                <div key={term}><dt className="mono">{term}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

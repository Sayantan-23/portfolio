import type { CSSProperties } from "react";
import { profile } from "@/lib/profile";
import { SectionHeading, SectionLabel } from "@/components/site/section-heading";

const job = profile.experience;
const dutyShapes = ["qbr", "arch", "qtl", "ring"];
// The rail runs from January 2024 to now; the middle years show on wider screens only.
const ticks = [["Jan 2024", "0%"], ["2025", "34.3%"], ["2026", "68.6%"], ["Present", "100%"]];

export function Experience() {
  return (
    <section className="wrap section" id="experience" aria-labelledby="xp-title">
      <SectionLabel shape="qtl">Experience</SectionLabel>
      <div className="head">
        <SectionHeading id="xp-title" lead="Where I’ve" word="built" />
        <p className="reveal">{job.intro}</p>
      </div>
      <article className="job">
        <div className="job-head reveal">
          <div>
            <h3 className="job-role">{job.role}</h3>
            <p className="sum">{job.summary}</p>
          </div>
          <div className="job-meta">
            <p className="tag mono"><time dateTime={job.start}>{job.startLabel}</time> — {job.endLabel}</p>
            <p className="org"><strong>{job.employer}</strong> · {job.place}</p>
          </div>
        </div>
        <div className="rail" aria-hidden="true">
          <div className="rail-line"><i /></div>
          {ticks.map(([label, at], n) => (
            <span className={`tick${n === ticks.length - 1 ? " now" : ""}`} style={{ "--at": at } as CSSProperties} key={label}>{label}</span>
          ))}
        </div>
        <ul className="duties">
          {job.duties.map(([title, text], i) => (
            <li className="duty" key={title}>
              <span className={`sh ${dutyShapes[i]} c-ink`} aria-hidden="true" />
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}

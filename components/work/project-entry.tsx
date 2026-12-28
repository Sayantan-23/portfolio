import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/project";

// The board's mosaic is the same artwork for every project: class and the nudge on hover (px).
const mosaic: [string, number, number][] = [
  ["c-ink", -8, -8], ["c-ink", -4, -10], ["c-ink", 0, -10], ["qtr c-ink", 6, -8], ["empty", 0, 0], ["qbl c-acc", 12, -6],
  ["c-tone", -10, -2], ["c-tone", -6, 0], ["c-mute", 0, -2], ["empty", 0, 0], ["arch c-ink", 10, 2], ["c-acc", 14, 0],
  ["c-tone", -10, 4], ["dots c-ink", -6, 6], ["c-mute", 0, 4], ["empty", 0, 0], ["c-ink", 10, 8], ["qtl c-acc", 14, 6],
  ["qbl c-mute", -8, 10], ["c-mute", -4, 12], ["qbr c-mute", 0, 12], ["ring c-acc", 6, 14], ["c-ink", 10, 12], ["empty", 0, 0],
];

const firstParagraph = (text: string) => text.split(/\n\s*\n/)[0];

export function ProjectEntry({ project, code }: { project: Project; code: string }) {
  const titleId = `${project.slug}-title`;
  const notes = [
    ["Why I built it", project.problem],
    ["How it fits together", project.implementation],
  ].filter(([, text]) => text);
  return (
    <article className="project" id={project.slug} aria-labelledby={titleId}>
      <figure className="board reveal" aria-hidden="true">
        <div className="board-top mono">
          <span>{code} / {project.name}</span>
          <span className="tag">{project.state}</span>
        </div>
        <div className="mosaic">
          {mosaic.map(([cls, dx, dy], i) => (
            <span className={`sh ${cls}`} style={{ "--dx": `${dx}px`, "--dy": `${dy}px` } as CSSProperties} key={i} />
          ))}
        </div>
        <figcaption className="board-cap mono">
          <span>{project.technologies.slice(0, 3).join(" · ")}</span>
          <span>{project.category === "learning" ? "Learning" : "Personal"}</span>
        </figcaption>
      </figure>
      <div className="reveal">
        <p className="p-meta mono">
          <span className="glyph sh qtl" aria-hidden="true" />
          {code} · {project.category === "learning" ? "Learning project" : "Personal project"}
        </p>
        <h2 id={titleId}>
          <Link className="p-title" href={`/work/${project.slug}`}>
            {project.name}
            <sup aria-hidden="true">→</sup>
          </Link>
        </h2>
        <p className="p-desc">{project.summary}</p>
        <dl className="kv">
          <div><dt className="mono">Status</dt><dd>{project.state}</dd></div>
        </dl>
        {notes.length > 0 && (
          <div className="notes">
            {notes.map(([heading, text]) => (
              <div key={heading}>
                <h3>{heading}</h3>
                <p>{firstParagraph(text)}</p>
              </div>
            ))}
          </div>
        )}
        {project.technologies.length > 0 && (
          <ul className="chips">
            {project.technologies.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        )}
        <ProjectLinks project={project} story />
      </div>
    </article>
  );
}

export function ProjectLinks({ project, story = false }: { project: Project; story?: boolean }) {
  return (
    <p className="p-links">
      {story && <Link className="src" href={`/work/${project.slug}`}>Read the story <span aria-hidden="true">→</span></Link>}
      {project.repository && <a className="src" href={project.repository} target="_blank" rel="noopener">View source<span className="sr"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>}
      {project.demo && <a className="src" href={project.demo} target="_blank" rel="noopener">Open demo<span className="sr"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>}
    </p>
  );
}

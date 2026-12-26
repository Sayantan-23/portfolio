import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SectionHeading, SectionLabel } from "@/components/site/section-heading";
import { ProjectEntry } from "@/components/work/project-entry";
import { listProjects } from "@/lib/projects";
import { profile } from "@/lib/profile";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/work",
  "Personal software projects, the decisions behind them, and lessons from building.",
  "Work",
);
// Static: built once and rebuilt when a project is saved in the admin (see lib/admin-projects.ts).

const code = (group: number, index: number) => `B${group}.${String(index + 1).padStart(2, "0")}`;

export default async function Work() {
  const projects = await listProjects();
  const selected = projects.filter((p) => p.category === "selected");
  const learning = projects.filter((p) => p.category === "learning");
  const entries = [
    ...selected.map((project, i) => ({ project, code: code(1, i) })),
    ...learning.map((project, i) => ({ project, code: code(2, i) })),
  ];
  return (
    <>
      <SiteHeader current="work" />
      <main id="main" className="wrap">
        <Link className="back mono" href="/">
          <span aria-hidden="true">←</span> Home
        </Link>
        <section className="work-open" aria-labelledby="work-title">
          <SectionLabel shape="qbr">Work</SectionLabel>
          <div className="head">
            <SectionHeading as="h1" id="work-title" lead="What I’m" word="building" />
            <p>Personal projects I’m building and maintaining, from first commit to release. The list grows as new work ships.</p>
          </div>
          {entries.length > 0 && (
            // One row per published project, linking down to its entry, so the page reads as a collection as it grows.
            <ol className="index" aria-label="Projects">
              {entries.map(({ project, code: label }) => (
                <li key={project.id}>
                  <a href={`#${project.slug}`}>
                    <span className="ix-code mono">{label}</span>
                    <span className="ix-name">{project.name}</span>
                    <span className="ix-kind">{project.technologies.slice(0, 3).join(" · ")}</span>
                    <span className="ix-status mono">{project.state}</span>
                    <span className="ix-go" aria-hidden="true">↓</span>
                  </a>
                </li>
              ))}
            </ol>
          )}
        </section>
        {selected.map((project, i) => <ProjectEntry project={project} code={code(1, i)} key={project.id} />)}
        {!selected.length && (
          <p className="empty-note">
            The first project is taking shape. Meanwhile, see what I’m working on{" "}
            <a href={profile.github}>on GitHub</a>.
          </p>
        )}
        {learning.length > 0 && (
          <section className="work-more" aria-labelledby="learning-title">
            <SectionLabel shape="qtl">Learning</SectionLabel>
            <div className="head">
              <SectionHeading id="learning-title" lead="What I" word="learned" />
              <p>Earlier experiments, each one a lesson worth keeping.</p>
            </div>
          </section>
        )}
        {learning.map((project, i) => <ProjectEntry project={project} code={code(2, i)} key={project.id} />)}
      </main>
      <SiteFooter />
    </>
  );
}

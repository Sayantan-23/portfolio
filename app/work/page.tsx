import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SectionLabel } from "@/components/site/section-heading";
import { ProjectEntry } from "@/components/work/project-entry";
import { listProjects } from "@/lib/projects";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Work",
  description: "Personal software projects, the decisions behind them, and lessons from building.",
};
export const dynamic = "force-dynamic";

const code = (group: number, index: number) => `B${group}.${String(index + 1).padStart(2, "0")}`;

export default async function Work() {
  const projects = await listProjects();
  const selected = projects.filter((p) => p.category === "selected");
  const learning = projects.filter((p) => p.category === "learning");
  return (
    <>
      <SiteHeader current="work" />
      <main id="main" className="wrap">
        <Link className="back mono" href="/">
          <span aria-hidden="true">←</span> Home
        </Link>
        <section className="work-open" aria-labelledby="work-title">
          <div>
            <SectionLabel shape="qbr">Work</SectionLabel>
            <h1 id="work-title"><span className="line">Work</span></h1>
          </div>
          <p>Personal projects I’m building and maintaining. The list grows as new work ships.</p>
        </section>
        {selected.map((project, i) => <ProjectEntry project={project} code={code(1, i)} key={project.id} />)}
        {!selected.length && (
          <p className="empty-note">
            The first project is taking shape. Meanwhile, see what I’m working on{" "}
            <a href={profile.github}>on GitHub</a>.
          </p>
        )}
        {learning.length > 0 && (
          <section className="work-open" aria-labelledby="learning-title">
            <div>
              <SectionLabel shape="qtl">Learning</SectionLabel>
              <h2 className="h2" id="learning-title">Learning</h2>
            </div>
            <p>Earlier experiments, each one a lesson worth keeping.</p>
          </section>
        )}
        {learning.map((project, i) => <ProjectEntry project={project} code={code(2, i)} key={project.id} />)}
      </main>
      <SiteFooter />
    </>
  );
}

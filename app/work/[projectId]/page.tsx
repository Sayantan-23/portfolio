import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { DropText, SectionLabel } from "@/components/site/section-heading";
import { ProjectLinks } from "@/components/work/project-entry";
import { getPublishedProject } from "@/lib/projects";
import { storyLabels } from "@/lib/project";
import { pageMetadata } from "@/lib/seo";

// Each project page is made on its first visit, then served as static HTML until a save in the admin refreshes it.
export function generateStaticParams() {
  return [];
}
type Props = { params: Promise<{ projectId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getPublishedProject((await params).projectId);
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  return pageMetadata(`/work/${project.slug}`, project.summary, project.name);
}

export default async function ProjectPage({ params }: Props) {
  const project = await getPublishedProject((await params).projectId);
  if (!project) notFound();
  const story = (Object.keys(storyLabels) as (keyof typeof storyLabels)[]).filter((key) => project[key]);
  return (
    <>
      <SiteHeader current="work" />
      <main id="main" className="wrap">
        <Link className="back mono" href="/work">
          <span aria-hidden="true">←</span> Work
        </Link>
        <section className="case-open" aria-labelledby="project-title">
          <div>
            <SectionLabel shape="qtl">{project.category === "learning" ? "Learning project" : "Personal project"}</SectionLabel>
            <h1 id="project-title"><DropText text={project.name} /></h1>
          </div>
          <p>{project.state}</p>
        </section>
        <div className="case">
          <div className="case-meta">
            <p className="p-desc">{project.summary}</p>
            <dl className="kv">
              <div><dt className="mono">Status</dt><dd>{project.state}</dd></div>
            </dl>
            {project.technologies.length > 0 && (
              <ul className="chips" aria-label="Built with">
                {project.technologies.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            )}
            <ProjectLinks project={project} />
          </div>
          <div>
            {project.image && (
              <figure className="case-image">
                {/* External images load directly; no server-side URL fetching. */}
                <Image unoptimized width={1600} height={900} src={project.image} alt={project.imageAlt} referrerPolicy="no-referrer" />
              </figure>
            )}
            <div className="case-story">
              {story.map((key) => (
                <section key={key} aria-labelledby={`story-${key}`}>
                  <h2 id={`story-${key}`}>{storyLabels[key]}</h2>
                  <p>{project[key]}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

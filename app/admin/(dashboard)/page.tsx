"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { api, type Project } from "@/components/admin/api";
import { Confirm } from "@/components/admin/confirm";
import { Icon } from "@/components/admin/icon";

const date = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);

  const show = useCallback((result: Awaited<ReturnType<typeof api<{ projects: Project[] }>>>) => {
    if (result.ok) setProjects(result.data.projects);
    else setNotice({ ok: false, text: result.error });
  }, []);
  const load = async () => show(await api<{ projects: Project[] }>("/projects"));

  useEffect(() => {
    api<{ projects: Project[] }>("/projects").then((result) => {
      show(result);
      // The editor comes back here with ?saved=1.
      if (!new URLSearchParams(location.search).has("saved")) return;
      setNotice({ ok: true, text: "Project saved." });
      history.replaceState(null, "", "/admin");
    });
  }, [show]);

  async function change(project: Project, action: "publish" | "unpublish" | "up" | "down" | "delete") {
    setBusy(project.id);
    const result =
      action === "delete"
        ? await api(`/projects/${project.id}?revision=${project.revision}`, "DELETE")
        : await api(`/projects/${project.id}`, "PATCH", { action, revision: project.revision });
    const done = { publish: "published", unpublish: "moved to drafts", up: "moved up", down: "moved down", delete: "deleted" }[action];
    setNotice(result.ok ? { ok: true, text: `“${project.name}” ${done}.` } : { ok: false, text: result.error });
    setDeleting(null);
    await load();
    setBusy(null);
  }

  const live = projects?.filter((p) => p.published).length ?? 0;

  return (
    <>
      <div className="ad-page-head">
        <div>
          <h1>Projects</h1>
          <p>Your work, in the order it appears on the Work page.</p>
        </div>
        <Link className="ad-btn primary" href="/admin/projects/new">
          <Icon name="plus" />
          New project
        </Link>
      </div>

      {notice && (
        <p className={`ad-notice ${notice.ok ? "ok" : "error"}`} role="status">
          {notice.text}
          <button className="ad-btn icon quiet" type="button" onClick={() => setNotice(null)} aria-label="Dismiss">
            <Icon name="close" />
          </button>
        </p>
      )}

      <div className="ad-stats">
        {[
          ["Total", projects?.length],
          ["Published", projects && live],
          ["Drafts", projects && projects.length - live],
        ].map(([label, value]) => (
          <div className="ad-card ad-stat" key={label as string}>
            <span>{label}</span>
            <strong>{value ?? "–"}</strong>
          </div>
        ))}
      </div>

      <div className="ad-card">
        <div className="ad-table-wrap">
          <table className="ad-table">
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Project</th>
                <th scope="col" className="ad-hide-sm">Collection</th>
                <th scope="col">Status</th>
                <th scope="col" className="ad-hide-sm">Updated</th>
                <th scope="col"><span className="sr">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {!projects &&
                [0, 1].map((i) => (
                  <tr key={i} aria-hidden="true">
                    <td colSpan={6}><span className="ad-skel" /></td>
                  </tr>
                ))}
              {projects?.length === 0 && (
                <tr>
                  <td colSpan={6} className="ad-empty">
                    No projects yet. <Link href="/admin/projects/new">Add your first project</Link>.
                  </td>
                </tr>
              )}
              {projects?.map((project, index) => (
                <tr key={project.id}>
                  <td>
                    <div className="ad-order">
                      <button className="ad-btn icon quiet" type="button" disabled={index === 0 || !!busy} onClick={() => change(project, "up")} aria-label={`Move ${project.name} up`}>
                        <Icon name="up" />
                      </button>
                      <button className="ad-btn icon quiet" type="button" disabled={index === projects.length - 1 || !!busy} onClick={() => change(project, "down")} aria-label={`Move ${project.name} down`}>
                        <Icon name="down" />
                      </button>
                    </div>
                  </td>
                  <td className="ad-name">
                    <Link href={`/admin/projects/${project.id}`}>{project.name}</Link>
                    <p>{project.summary}</p>
                  </td>
                  <td className="ad-hide-sm">{project.category === "learning" ? "Learning" : "Selected work"}</td>
                  <td>
                    <span className={`ad-badge${project.published ? " live" : ""}`}>{project.published ? "Published" : "Draft"}</span>
                  </td>
                  <td className="ad-hide-sm ad-muted">{date(project.updated_at)}</td>
                  <td>
                    <div className="ad-row-actions">
                      <Link className="ad-btn ad-hide-sm" href={`/admin/projects/${project.id}`}>Edit</Link>
                      <button className="ad-btn ad-hide-sm" type="button" disabled={!!busy} onClick={() => change(project, project.published ? "unpublish" : "publish")}>
                        {project.published ? "Unpublish" : "Publish"}
                      </button>
                      <button className="ad-btn icon quiet danger" type="button" disabled={!!busy} onClick={() => setDeleting(project)} aria-label={`Delete ${project.name}`}>
                        <Icon name="trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {deleting && (
        <Confirm
          title={`Delete “${deleting.name}”?`}
          text="The project and its story are removed for good, and its page stops working."
          action="Delete project"
          busy={busy === deleting.id}
          onConfirm={() => change(deleting, "delete")}
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  );
}

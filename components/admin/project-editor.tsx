"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { api, type Project } from "./api";
import { Confirm } from "./confirm";
import { Icon } from "./icon";

type Field = { name: keyof Project; label: string; required?: boolean; max: number; area?: boolean; full?: boolean; type?: string; hint?: string };

const groups: { title: string; text: string; fields: Field[] }[] = [
  {
    title: "Details",
    text: "What the project is, as it appears in the Work index.",
    fields: [
      { name: "name", label: "Name", required: true, max: 100 },
      { name: "slug", label: "Web address", max: 80, hint: "The end of the page’s link, for example hunt-lane for /work/hunt-lane. Leave empty to make it from the name." },
      { name: "state", label: "Current state", required: true, max: 60, hint: "For example: In development, Released." },
      { name: "technologies", label: "Technologies", max: 400, full: true, hint: "Comma-separated, for example: Next.js, PostgreSQL." },
      { name: "summary", label: "Short summary", required: true, max: 400, area: true, full: true },
    ],
  },
  {
    title: "Links & image",
    text: "All optional.",
    fields: [
      { name: "repository", label: "Repository URL", max: 2048, type: "url" },
      { name: "demo", label: "Demo URL", max: 2048, type: "url" },
      { name: "image", label: "Image URL", max: 2048, type: "url", hint: "An https:// link to an image hosted elsewhere." },
      { name: "imageAlt", label: "Image description", max: 250, hint: "Needed when there is an image." },
    ],
  },
  {
    title: "The story",
    text: "Each section is optional and shows on the project page when filled in.",
    fields: [
      { name: "problem", label: "The problem", max: 10000, area: true, full: true },
      { name: "contribution", label: "What you built", max: 10000, area: true, full: true },
      { name: "implementation", label: "Inside the build", max: 10000, area: true, full: true },
      { name: "decisions", label: "Decisions & tradeoffs", max: 10000, area: true, full: true },
      { name: "lessons", label: "What you learned", max: 10000, area: true, full: true },
    ],
  },
];

/** Create (no id) or edit a project. The form keeps what was typed when a save fails. */
export function ProjectEditor({ id }: { id?: string }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [missing, setMissing] = useState(false);
  const [saving, setSaving] = useState<"draft" | "publish" | null>(null);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    api<{ project: Project }>(`/projects/${id}`).then((result) => (result.ok ? setProject(result.data.project) : setMissing(true)));
  }, [id]);

  // Warn before leaving with unsaved edits, by closing the tab or following a link.
  useEffect(() => {
    if (!dirty || saving) return;
    const leave = (event: BeforeUnloadEvent) => event.preventDefault();
    const navigate = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest("a");
      if (anchor && anchor.origin === location.origin && !window.confirm("Leave without saving your changes?")) event.preventDefault();
    };
    addEventListener("beforeunload", leave);
    document.addEventListener("click", navigate, true);
    return () => {
      removeEventListener("beforeunload", leave);
      document.removeEventListener("click", navigate, true);
    };
  }, [dirty, saving]);

  async function save(intent: "draft" | "publish") {
    if (!form.current?.reportValidity()) return;
    setSaving(intent);
    setError("");
    const values = Object.fromEntries(new FormData(form.current));
    const body = { ...values, published: intent === "publish", revision: project?.revision };
    const result = id ? await api(`/projects/${id}`, "PUT", body) : await api("/projects", "POST", body);
    if (result.ok) {
      setDirty(false);
      router.push("/admin?saved=1");
      return;
    }
    setSaving(null);
    setError(result.error);
    setFields(result.fields ?? {});
    form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }

  async function remove() {
    if (!project) return;
    const result = await api(`/projects/${project.id}?revision=${project.revision}`, "DELETE");
    if (result.ok) {
      setDirty(false);
      router.push("/admin");
    } else {
      setDeleting(false);
      setError(result.error);
    }
  }

  if (missing)
    return (
      <div className="ad-card ad-empty">
        This project doesn’t exist any more. <Link href="/admin">Back to projects</Link>
      </div>
    );
  if (id && !project) return <p className="ad-loading" role="status">Loading the project…</p>;

  const value = (name: keyof Project) => {
    const v = project?.[name];
    return Array.isArray(v) ? v.join(", ") : v === undefined || v === null ? "" : String(v);
  };

  return (
    <>
      <div className="ad-page-head">
        <div>
          <Link className="ad-back" href="/admin">
            <Icon name="back" />
            Projects
          </Link>
          <h1>{project ? project.name : "New project"}</h1>
          <p>{project ? "Changing the name keeps the web address. Edit the address below to change it." : "Start with the details; add the story whenever you’re ready."}</p>
        </div>
      </div>

      {error && (
        <p className="ad-notice error" role="alert">
          {error}
        </p>
      )}

      <form className="ad-editor" ref={form} onChange={() => setDirty(true)} onSubmit={(event) => (event.preventDefault(), save("publish"))}>
        <div className="ad-editor-main">
          {groups.map((group) => (
            <section className="ad-card" key={group.title} aria-labelledby={`g-${group.title}`}>
              <div className="ad-card-head">
                <h2 id={`g-${group.title}`}>{group.title}</h2>
                <p>{group.text}</p>
              </div>
              <div className="ad-card-body ad-grid2">
                {group.fields.map((field) => {
                  const fieldError = fields[field.name];
                  const props = {
                    id: field.name,
                    name: field.name,
                    defaultValue: value(field.name) || (field.name === "state" && !project ? "In development" : ""),
                    required: field.required,
                    maxLength: field.max,
                    "aria-invalid": fieldError ? true : undefined,
                    "aria-describedby": fieldError ? `${field.name}-error` : field.hint ? `${field.name}-hint` : undefined,
                  };
                  return (
                    <Fragment key={field.name}>
                      {field.name === "technologies" && (
                        <div className="ad-field">
                          <label htmlFor="category">Collection</label>
                          <select id="category" name="category" defaultValue={project?.category ?? "selected"}>
                            <option value="selected">Selected work</option>
                            <option value="learning">Learning archive</option>
                          </select>
                        </div>
                      )}
                      <div className={`ad-field${field.full ? " full" : ""}`}>
                        <label htmlFor={field.name}>
                          {field.label}
                          {field.required && <span aria-hidden="true"> *</span>}
                        </label>
                        {field.area ? <textarea rows={field.name === "summary" ? 3 : 5} {...props} /> : <input type={field.type ?? "text"} {...props} />}
                        {fieldError ? (
                          <small className="ad-error" id={`${field.name}-error`}>{fieldError}</small>
                        ) : (
                          field.hint && <small id={`${field.name}-hint`}>{field.hint}</small>
                        )}
                      </div>
                    </Fragment>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <aside className="ad-editor-side">
          <div className="ad-card">
            <div className="ad-card-head">
              <h2>Publishing</h2>
              <p>
                <span className={`ad-badge${project?.published ? " live" : ""}`}>{project?.published ? "Published" : "Draft"}</span>
              </p>
            </div>
            <div className="ad-card-body ad-publish">
              <button className="ad-btn primary" type="submit" disabled={!!saving}>
                {saving === "publish" ? "Saving…" : project?.published ? "Save changes" : "Publish"}
              </button>
              <button className="ad-btn" type="button" disabled={!!saving} onClick={() => save("draft")}>
                {saving === "draft" ? "Saving…" : project?.published ? "Unpublish & save as draft" : "Save draft"}
              </button>
              <small>{project?.published ? "Live on the Work page. Saving as a draft takes it down." : "Drafts are only visible here."}</small>
              {project?.published && (
                <a className="ad-link" href={`/work/${project.slug}`} target="_blank" rel="noopener">
                  View on site <Icon name="external" />
                </a>
              )}
            </div>
          </div>
          {project && (
            <div className="ad-card">
              <div className="ad-card-body ad-publish">
                <button className="ad-btn danger" type="button" onClick={() => setDeleting(true)}>
                  <Icon name="trash" />
                  Delete project
                </button>
              </div>
            </div>
          )}
        </aside>
      </form>

      {deleting && project && (
        <Confirm
          title={`Delete “${project.name}”?`}
          text="The project and its story are removed for good, and its page stops working."
          action="Delete project"
          onConfirm={remove}
          onClose={() => setDeleting(false)}
        />
      )}
    </>
  );
}

import { getProject } from "@/lib/projects";
import { changeProject, saveProject } from "@/lib/admin-projects";
import { authorized, body, denied, json } from "@/lib/admin-api";

type Context = { params: Promise<{ id: string }> };

// One project, draft or not.
export async function GET(request: Request, { params }: Context) {
  if (!(await authorized(request))) return denied();
  const project = await getProject((await params).id, true);
  return project ? json({ project }) : json({ error: "No project with that id." }, 404);
}

// Replace a project's fields: all fields, plus `published` and the current `revision`.
export async function PUT(request: Request, { params }: Context) {
  if (!(await authorized(request))) return denied();
  const input = await body(request);
  const result = await saveProject((await params).id, input, input.published === true, input.revision as number);
  return result.ok ? json({ id: result.id }) : json(result, result.status);
}

// Publish, unpublish or move: { "action": "publish" | "unpublish" | "up" | "down", "revision": n }.
export async function PATCH(request: Request, { params }: Context) {
  if (!(await authorized(request))) return denied();
  const { action, revision } = await body(request);
  if (action === "delete") return json({ error: "Use DELETE to remove a project." }, 400);
  const result = await changeProject((await params).id, revision, action);
  return result.ok ? json({ id: result.id }) : json(result, result.status);
}

// Delete: DELETE /api/admin/projects/{id}?revision=n
export async function DELETE(request: Request, { params }: Context) {
  if (!(await authorized(request))) return denied();
  const revision = Number(new URL(request.url).searchParams.get("revision"));
  const result = await changeProject((await params).id, revision, "delete");
  return result.ok ? json({ deleted: result.id }) : json(result, result.status);
}

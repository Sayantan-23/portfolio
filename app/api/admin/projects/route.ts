import { listProjects } from "@/lib/projects";
import { saveProject } from "@/lib/admin-projects";
import { authorized, body, denied, json } from "@/lib/admin-api";

// All projects, drafts included, in display order.
export async function GET(request: Request) {
  if (!(await authorized(request))) return denied();
  return json({ projects: await listProjects(true) });
}

// Create a project: the project fields, plus `published` (default false, a draft).
export async function POST(request: Request) {
  if (!(await authorized(request))) return denied();
  const input = await body(request);
  const result = await saveProject(null, input, input.published === true);
  return result.ok ? json({ id: result.id }, 201) : json(result, result.status);
}

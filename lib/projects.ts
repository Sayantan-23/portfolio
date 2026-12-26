import "server-only";
import { database } from "./db";
import { validId, type Project, type ProjectContent } from "./project";
type Row = {
  id: string;
  content: ProjectContent;
  published: boolean;
  sort_order: number;
  revision: number;
  updated_at: Date;
};
function project(row: Row): Project {
  return {
    ...row.content,
    id: row.id,
    slug: row.content.slug || row.id, // records saved before slugs existed
    published: row.published,
    sort_order: row.sort_order,
    revision: row.revision,
    updated_at: row.updated_at.toISOString(),
  };
}
export async function listProjects(includeDrafts = false): Promise<Project[]> {
  const { rows } = await database().query<Row>(
    "SELECT * FROM projects WHERE ($1::boolean OR published) ORDER BY sort_order, id",
    [includeDrafts],
  );
  return rows.map(project);
}
/** One project by its internal ID, draft or not: for the admin only. */
export async function getProject(id: string): Promise<Project | null> {
  if (!validId(id)) return null;
  const { rows } = await database().query<Row>("SELECT * FROM projects WHERE id=$1", [id]);
  return rows[0] ? project(rows[0]) : null;
}
/** A published project by its web address. */
export async function getPublishedProject(address: string): Promise<Project | null> {
  if (!validId(address)) return null;
  const { rows } = await database().query<Row>(
    "SELECT * FROM projects WHERE published AND COALESCE(content->>'slug', id)=$1",
    [address],
  );
  return rows[0] ? project(rows[0]) : null;
}

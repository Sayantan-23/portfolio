import "server-only";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { database } from "./db";
import { projectFields, projectSchema, slugify, validId } from "./project";

export type Outcome =
  | { ok: true; id: string }
  | { ok: false; status: number; error: string; fields?: Record<string, string> };

const bad = (status: number, error: string, fields?: Record<string, string>): Outcome => ({ ok: false, status, error, fields });

// The public pages are static; every change marks them to be rebuilt on their next visit.
function refresh() {
  revalidatePath("/work");
  revalidatePath("/work/[projectId]", "page"); // every project page, as an edit can change the address
  revalidatePath("/sitemap.xml");
}

/** Creates (id null) or updates a project. `revision` must match the stored one, so a stale edit can't overwrite a newer one. */
export async function saveProject(
  id: string | null,
  input: Record<string, unknown>,
  published: boolean,
  revision?: number,
): Promise<Outcome> {
  const values = Object.fromEntries(
    projectFields.map((key) => {
      const value = input[key];
      // technologies may come as a list from the API, or as comma-separated text from the form
      return [key, Array.isArray(value) ? value.join(", ") : typeof value === "string" ? value : ""];
    }),
  );
  const parsed = projectSchema.safeParse(values);
  if (!parsed.success)
    return bad(
      422,
      "Check the highlighted fields.",
      Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message])),
    );
  if (id && (!validId(id) || !Number.isInteger(revision) || revision! < 1))
    return bad(400, "This project could not be identified. Reload the page.");
  const projectId = id || randomUUID();
  const slug = parsed.data.slug || slugify(parsed.data.name) || projectId;
  const content = JSON.stringify({ ...parsed.data, slug });
  try {
    if (id) {
      const result = await database().query(
        "UPDATE projects SET content=$1,published=$2,revision=revision+1,updated_at=now() WHERE id=$3 AND revision=$4",
        [content, published, id, revision],
      );
      if (!result.rowCount)
        return bad(409, "This project changed somewhere else or was removed. Copy your edits, then reload.");
    } else {
      const client = await database().connect();
      try {
        await client.query("BEGIN");
        await client.query("SELECT pg_advisory_xact_lock(726410)");
        await client.query(
          "INSERT INTO projects(id,content,published,sort_order) VALUES($1,$2,$3,(SELECT COALESCE(MAX(sort_order),-1)+1 FROM projects))",
          [projectId, content, published],
        );
        await client.query("COMMIT");
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    }
  } catch (error) {
    if ((error as { constraint?: string }).constraint === "projects_slug")
      return bad(422, "Check the highlighted fields.", { slug: "Another project already uses this address." });
    return bad(500, "The project could not be saved. Your changes are still here; please try again.");
  }
  refresh();
  return { ok: true, id: projectId };
}

export const operations = ["publish", "unpublish", "delete", "up", "down"] as const;
export type Operation = (typeof operations)[number];

/** Publishes, unpublishes, deletes or moves a project, if `revision` is still current. */
export async function changeProject(id: string, revision: unknown, operation: unknown): Promise<Outcome> {
  if (!validId(id) || !Number.isInteger(revision) || (revision as number) < 1 || !operations.includes(operation as Operation))
    return bad(400, "The project or the change could not be identified.");
  try {
    const client = await database().connect();
    try {
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock(726410)");
      const { rows } = await client.query<{ id: string; revision: number; sort_order: number }>(
        "SELECT id,revision,sort_order FROM projects ORDER BY sort_order,id FOR UPDATE",
      );
      const index = rows.findIndex((row) => row.id === id);
      if (index < 0 || rows[index].revision !== revision) {
        await client.query("ROLLBACK");
        return bad(409, "The project changed somewhere else. Reload and try again.");
      }
      if (operation === "up" || operation === "down") {
        const neighbor = rows[index + (operation === "up" ? -1 : 1)];
        if (neighbor) {
          const move = "UPDATE projects SET sort_order=$1,revision=revision+1,updated_at=now() WHERE id=$2";
          await client.query(move, [neighbor.sort_order, id]);
          await client.query(move, [rows[index].sort_order, neighbor.id]);
        }
      } else if (operation === "delete") await client.query("DELETE FROM projects WHERE id=$1", [id]);
      else
        await client.query("UPDATE projects SET published=$1,revision=revision+1,updated_at=now() WHERE id=$2", [
          operation === "publish",
          id,
        ]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } catch {
    return bad(500, "The change could not be saved. Please try again.");
  }
  refresh();
  return { ok: true, id };
}

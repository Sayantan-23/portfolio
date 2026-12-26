import test from "node:test";
import assert from "node:assert/strict";
import nextEnv from "@next/env";
import { database } from "../lib/db";
import { createSession, sessionCookie } from "../lib/session";

// Run explicitly against the local production server, never a hosted site.
test(
  "admin API: authorisation, drafts, static pages refreshed on save, ordering, conflicts, and sign-in limits",
  { skip: !process.env.TEST_BASE_URL },
  async () => {
    const base = process.env.TEST_BASE_URL!;
    assert.ok(["127.0.0.1", "localhost"].includes(new URL(base).hostname));
    nextEnv.loadEnvConfig(process.cwd());
    const pool = database();
    const cookie = `${sessionCookie}=${await createSession()}`;
    const prefix = `__integration_${Date.now()}_`;
    const testIps = [`198.51.100.${Date.now() % 200}`, `198.51.100.${(Date.now() % 200) + 1}`];
    const ids: string[] = [];
    const input = {
      name: prefix + "first",
      summary: "Temporary integration fixture.",
      category: "selected",
      state: "Testing",
      technologies: ["Next.js", "PostgreSQL"],
      problem: "Test fixture.",
    };

    // A browser call: the session cookie plus this site's Origin.
    async function call(path: string, method = "GET", body?: unknown, headers: Record<string, string> = { Cookie: cookie, Origin: base }) {
      const response = await fetch(`${base}/api/admin${path}`, {
        method,
        headers: { ...headers, ...(body === undefined ? {} : { "Content-Type": "application/json" }) },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      return { status: response.status, data: await response.json().catch(() => ({})), response };
    }
    const row = async (id: string) => (await pool.query("SELECT * FROM projects WHERE id=$1", [id])).rows[0];
    // The public page at a project's current web address.
    const page = (address: string) => fetch(`${base}/work/${address}`);
    const pageOf = async (id: string) => page((await row(id)).content.slug);
    const sitemap = async () => (await fetch(`${base}/sitemap.xml`)).text();

    try {
      assert.equal((await call("/projects", "GET", undefined, {})).status, 401, "no credentials");
      assert.equal((await call("/projects", "GET", undefined, { Cookie: `${sessionCookie}=tampered` })).status, 401, "bad session");
      assert.equal((await call("/projects", "GET", undefined, { Authorization: "Bearer wrong-token-wrong-token-wrong-token" })).status, 401, "bad token");
      assert.equal((await call("/projects", "POST", input, {})).status, 401);
      assert.equal((await pool.query("SELECT id FROM projects WHERE content->>'name'=$1", [input.name])).rowCount, 0);

      const invalid = await call("/projects", "POST", { ...input, name: "" });
      assert.equal(invalid.status, 422);
      assert.ok(invalid.data.fields.name);

      for (const name of [input.name, prefix + "second"]) {
        const created = await call("/projects", "POST", { ...input, name });
        assert.equal(created.status, 201);
        ids.push(created.data.id);
      }
      assert.equal((await pageOf(ids[0])).status, 404, "a draft must return 404");
      assert.ok(!(await sitemap()).includes((await row(ids[0])).content.slug));

      await call(`/projects/${ids[0]}`, "PATCH", { action: "publish", revision: (await row(ids[0])).revision });
      assert.equal((await pageOf(ids[0])).status, 200, "publishing refreshes the static page");
      assert.ok((await sitemap()).includes((await row(ids[0])).content.slug));
      assert.match(await (await fetch(`${base}/work`)).text(), new RegExp(prefix + "first"));

      const revision = (await row(ids[0])).revision;
      const renamed = await call(`/projects/${ids[0]}`, "PUT", { ...input, name: prefix + "renamed", published: true, revision });
      assert.equal(renamed.status, 200);
      assert.match(await (await pageOf(ids[0])).text(), new RegExp(prefix + "renamed"), "saving refreshes the static page");
      const stale = await call(`/projects/${ids[0]}`, "PUT", { ...input, name: prefix + "stale", published: true, revision });
      assert.equal(stale.status, 409);
      assert.equal((await row(ids[0])).content.name, prefix + "renamed");

      // The web address: made from the name, editable and unique.
      const slug = `it-${Date.now()}`;
      assert.match((await row(ids[1])).content.slug, /^integration-\d+-second$/);
      const fixture = { ...input, name: prefix + "renamed", published: true };
      assert.equal((await call(`/projects/${ids[0]}`, "PUT", { ...fixture, slug, revision: (await row(ids[0])).revision })).status, 200);
      assert.equal((await page(slug)).status, 200);
      assert.ok((await sitemap()).includes(`/work/${slug}<`));
      const moved = await call(`/projects/${ids[0]}`, "PUT", { ...fixture, slug: slug + "-b", revision: (await row(ids[0])).revision });
      assert.equal(moved.status, 200);
      assert.equal((await page(slug)).status, 404, "the previous address stops working");
      assert.equal((await page(slug + "-b")).status, 200);
      const taken = await call(`/projects/${ids[1]}`, "PUT", { ...input, name: prefix + "second", slug: slug + "-b", revision: (await row(ids[1])).revision });
      assert.equal(taken.status, 422);
      assert.ok(taken.data.fields.slug);

      const orderBefore = (await row(ids[0])).sort_order;
      assert.equal((await call(`/projects/${ids[0]}`, "PATCH", { action: "sideways", revision: (await row(ids[0])).revision })).status, 400);
      assert.equal((await row(ids[0])).sort_order, orderBefore);
      await call(`/projects/${ids[1]}`, "PATCH", { action: "up", revision: (await row(ids[1])).revision });
      assert.ok((await row(ids[1])).sort_order < (await row(ids[0])).sort_order);

      const csrf = await call(`/projects/${ids[0]}`, "PATCH", { action: "unpublish", revision: (await row(ids[0])).revision }, { Cookie: cookie, Origin: "https://untrusted.example" });
      assert.equal(csrf.status, 401, "cookie requests from another site are refused");
      assert.equal((await row(ids[0])).published, true);

      // The terminal path: bearer token, no cookie, no Origin.
      const token = { Authorization: `Bearer ${process.env.ADMIN_API_TOKEN}` };
      if (process.env.ADMIN_API_TOKEN) {
        const listed = await call("/projects", "GET", undefined, token);
        assert.equal(listed.status, 200);
        assert.ok(listed.data.projects.some((p: { id: string }) => p.id === ids[0]));
        assert.equal((await call(`/projects/${ids[0]}`, "PATCH", { action: "unpublish", revision: (await row(ids[0])).revision }, token)).status, 200);
      } else await call(`/projects/${ids[0]}`, "PATCH", { action: "unpublish", revision: (await row(ids[0])).revision });
      assert.equal((await pageOf(ids[0])).status, 404, "unpublishing refreshes the static page");

      assert.equal((await call(`/projects/${ids[1]}?revision=${(await row(ids[1])).revision}`, "DELETE")).status, 200);
      assert.equal(await row(ids[1]), undefined);

      const loggedOut = await call("/session", "DELETE");
      assert.match(loggedOut.response.headers.get("set-cookie") || "", /signal-bench-session=;.*(?:Max-Age=0|Expires=Thu, 01 Jan 1970)/i);

      // Sign-in limits are per address: one address is blocked after 10 tries, another is not.
      const login = (ip: string) =>
        call("/session", "POST", { password: "incorrect-integration-test-password" }, { Origin: base, "X-Forwarded-For": ip });
      for (let attempt = 1; attempt <= 11; attempt++) assert.equal((await login(testIps[0])).status, attempt <= 10 ? 401 : 429);
      assert.equal((await login(testIps[1])).status, 401, "another address can still try");
    } finally {
      // Only remove the test's own records, including partial creations after a failed assertion.
      await pool.query("DELETE FROM projects WHERE id=ANY($1::text[]) OR starts_with(content->>'name',$2)", [ids, prefix]);
      await pool.query("DELETE FROM rate_limits WHERE key=ANY($1::text[])", [testIps.map((ip) => `login:${ip}`)]);
      await pool.end();
    }
  },
);

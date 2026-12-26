# Sayantan Ghosh — portfolio

Sayantan Ghosh’s personal portfolio: Next.js App Router, TypeScript, and PostgreSQL. The home introduces the person; `/work` contains published personal projects. `/admin` is a project dashboard protected by one environment-configured password. It renders in the browser from a private JSON API (`/api/admin`), which also accepts a bearer token for terminal use.

Vercel is the selected application host, with `https://sayantanghosh.dev` as the intended canonical origin. Deployment and production PostgreSQL setup are pending. Final copy, project visuals, and resume remain open; no resume download is shown until an approved file exists. HuntLane’s initial story (the project was formerly called JobVault) is based on repository documentation, not verified production usage.

## Run locally

Node 20.9+ is supported by the installed Next.js; developed with Node 24.19.0. Exact dependencies are locked. Current versions: Next.js 16.4.6, React 19.3.1, TypeScript 6.0.3.

```sh
pnpm install --frozen-lockfile
pnpm setup:local
```

Setup generates separate random database/admin credentials in ignored `.env.local` and `.env.database` files and never overwrites existing configuration. Open `.env.local` locally to obtain or change `ADMIN_PASSWORD`; credentials are not printed in logs. The session secret must be at least 32 characters. Rotate the password/secret and restart the app when changing them; old sessions become invalid.

For the current workstation, the dedicated database container already exists:

```sh
docker start portfolio-postgres
pnpm db:setup
pnpm dev
```

For a fresh machine with Docker, create it once instead:

```sh
docker run -d --name portfolio-postgres --restart unless-stopped --env-file .env.database -p 127.0.0.1:5434:5432 -v portfolio_pgdata:/var/lib/postgresql/data postgres:16-alpine
pnpm db:setup --seed
pnpm dev
```

The optional seed adds HuntLane (at `/work/hunt-lane`; its internal ID is still `job-vault`, from its former name JobVault) as a **draft** only when its ID is absent. It never resets edits or existing publication state. Publish through the admin to show it locally. This workstation’s seed was published while verifying the admin, so the current Work page contains it; rename the stored record to HuntLane through the admin.

- Portfolio: http://127.0.0.1:3000
- Admin: http://127.0.0.1:3000/admin
- PostgreSQL: localhost:5434, database/user `portfolio`; password stays in local configuration.

The footer's contact form sends through [Resend](https://resend.com/docs/api-reference/emails/send-email). Add `RESEND_API_KEY` to `.env.local` (server-side only; never commit it). Without a key the form shows its error state with the email address as a fallback. Notes are sent from `portfolio@sayantanghosh.dev` (the domain is verified in Resend) to the public email in `lib/profile.ts`; how the domain's email is set up, and why, is in [EMAIL_SETUP.md](EMAIL_SETUP.md). To show a Résumé link, put the reviewed PDF in `public/` and set `resume` in `lib/profile.ts` to its path. Known limits are in [RISKS.md](RISKS.md).

Alternatively supply your own `DATABASE_URL` and the two admin secrets; Docker is optional. PostgreSQL connection options, including TLS where required, belong in the provider’s connection string. Never disable certificate verification as a workaround. Set `SITE_URL` to the eventual canonical origin before production.

## Design and structure

The public site is the Monograph v3 design (`mockups/monograph-v3*.html`). Styles are in `app/globals.css`, ported from `mockups/monograph-v3.css`; the admin dashboard has its own neutral design in the scoped `app/admin/admin.css`.

- `components/site/`: header and phone menu (sharing `nav-links.ts`), theme switch, footer, contact form, section heading, and `page-effects.tsx` (custom cursor, background shapes, heading measurements).
- `components/home/`: one component per home section; `tile-sheet.tsx` is the interactive hero grid (deal logic in `lib/tiles.ts`).
- `components/work/`: the Work page's project entry; `components/admin/`: the dashboard shell, projects editor and API client.
- `app/api/admin/` plus `lib/admin-api.ts` and `lib/admin-projects.ts`: the private admin API (see below).
- `app/actions.ts` plus `lib/contact.ts`: the contact server action (validation, honeypot, Cloudflare Turnstile in `lib/turnstile.ts`, a per-address limit in `lib/rate-limit.ts`, Resend).

The theme follows the system until the visitor chooses, and is stored in `localStorage` under `theme`; a small inline script in `app/layout.tsx` applies it before first paint. Scroll effects are CSS scroll timelines and only run where supported and when reduced motion is not requested. Pointer effects need a fine pointer and allowed motion, and are not mounted on `/admin`. Every page reads and navigates without JavaScript, and the contact form posts without it.

## Project editing

Add/edit a name, summary, project state, collection, technologies, links, and optional story sections. New entries can be saved as drafts or published explicitly. Published entries show on Work, their stable-ID route, and the sitemap. Drafts return 404 publicly. Use up/down controls for ordering, unpublish to hide, and confirm deletion to permanently remove a record.

Each project has a **Web address** (its slug) in the editor: `hunt-lane` gives `/work/hunt-lane`. Left empty, it is made from the name. It must be unique, renaming a project does not change it, and changing it stops the previous link working. The internal ID is only used by the admin and its API. Saves detect stale revisions to avoid silently overwriting another tab’s edits. Public reads are dynamic, so edits need no redeploy. The database setup is idempotent; future schema changes should be added as reviewed migrations rather than modifying live data by hand.

Images are optional. The admin accepts HTTPS image URLs plus alt text; external images load directly in the visitor’s browser without a server-side image proxy. This avoids arbitrary server URL fetching but means remote image hosts can receive visitors’ IP addresses and images are not automatically optimised. Prefer trusted static assets/sources. File upload infrastructure is deferred.

## Authentication

The password is checked only on the server. Sessions are signed, expire after eight hours, and use HttpOnly/SameSite cookies; production cookies require HTTPS. Password or session-secret rotation invalidates previous sessions. Logout clears the current browser’s session cookie. There is no account registration or password-reset service.

Every protected read and server mutation checks the session independently. Next.js Server Actions check request origins; no data mutations use GET. Input is validated server-side and story text is escaped. Failed saves preserve form values. A PostgreSQL-backed global attempt window allows ten sign-in attempts per fifteen minutes, shared across instances; as a single-owner simplification, a burst can temporarily lock out the owner too. Successful sign-in clears the attempt window.

Keep `.env` files out of Git. `.env.example` documents the required names. Local generated passwords are for development; configure new production values through the eventual host’s secret settings. Admin is excluded from public navigation and indexing, but access checks provide the actual protection.

## Checks

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Admin API

The dashboard and the terminal use the same endpoints. Browser calls use the session cookie and must come from this site; terminal calls send `Authorization: Bearer $ADMIN_API_TOKEN` instead. Every change is validated with the same schema as the editor, and updates and deletes must send the project's current `revision`, so a stale edit is refused (409) instead of overwriting newer data. Saving marks the static Work pages and sitemap to be rebuilt.

| Method and path | Does |
| --- | --- |
| `GET /api/admin/projects` | All projects, drafts included, in order |
| `POST /api/admin/projects` | Create: the project fields, plus `"published": true` to publish (default draft) |
| `GET /api/admin/projects/{id}` | One project |
| `PUT /api/admin/projects/{id}` | Replace its fields: all fields, `published` and `revision` |
| `PATCH /api/admin/projects/{id}` | `{"action": "publish" \| "unpublish" \| "up" \| "down", "revision": n}` |
| `DELETE /api/admin/projects/{id}?revision=n` | Delete |
| `POST`/`DELETE`/`GET /api/admin/session` | Sign in (`{"password"}`), sign out, check |

```sh
curl -s -H "Authorization: Bearer $ADMIN_API_TOKEN" https://sayantanghosh.dev/api/admin/projects
```

For production integration tests, start the built app separately and then run:

```sh
pnpm start --port 3001
```

```sh
pnpm test:integration
```

Integration tests are opt-in, localhost-only, and require the same local PostgreSQL configuration as the app. They create uniquely named temporary records and clean up only their fixtures. They go through the admin API and verify authorised CRUD with the session cookie and the bearer token, static Work pages refreshed on save, ordering, optimistic concurrency, draft privacy/404s, sitemap visibility, invalid inputs, per-address sign-in limits, logout, and rejection of unauthorised and cross-site requests. Unit tests cover input validation and session tampering/expiry/password rotation. These do not replace visual/keyboard review or a security audit.

At implementation time `npm audit --omit=dev` reported zero advisories. The full audit reported 16 moderate advisories through development lint tooling’s `minimatch` dependency chain. The suggested automatic major-version fixes would replace the framework lint configuration with incompatible versions; no forced downgrade was applied. Recheck/update that tooling before exposing development tools to untrusted repositories.

## Local database backup and restore

The `portfolio_pgdata` volume survives container restarts. A volume is not a backup. Keep dumps separately and review production backup requirements when choosing hosting.

```sh
mkdir -p backups
docker exec portfolio-postgres pg_dump -U portfolio -d portfolio -Fc > backups/portfolio.dump
```

Restore into a separate empty database first to verify a backup:

```sh
docker exec portfolio-postgres createdb -U portfolio portfolio_restore_check
docker exec -i portfolio-postgres pg_restore -U portfolio -d portfolio_restore_check < backups/portfolio.dump
```

The dump contains project content, including drafts. `backups/` is ignored. No automatic backup scheduler or hosted service is configured.

## Project notes

- `PORTFOLIO_PLAN.md`: chosen design, content constraints, admin scope.
- `BUILD_LOG.md`: tasks, decisions, actual verification, next steps.
- `AGENTS.md`: instructions for future work.
- `mockups/` and `sample.html`: preserved design studies; they are not the Next.js app.

## Deploy to Vercel

Commit and push the pnpm conversion before importing the GitHub repository. The project pins pnpm 11.25.0 in `package.json`; use Corepack locally if pnpm is not installed. Do not keep an npm or Yarn lockfile alongside `pnpm-lock.yaml`.

Use these settings on Vercel's New Project screen:

| Setting | Value |
| --- | --- |
| Team | Your personal team |
| Project name | `portfolio` |
| Root directory | `./` |
| Application preset | Next.js |
| Build command | `pnpm build` |
| Output directory | Next.js default (no override) |
| Install command | `pnpm install --frozen-lockfile` |

Set Node.js to 24.x under Build and Deployment to match the locally checked runtime. Add these environment variables:

| Name | Production value |
| --- | --- |
| `ENABLE_EXPERIMENTAL_COREPACK` | `1`, to use the pinned pnpm version |
| `DATABASE_URL` | Hosted PostgreSQL connection URL with the provider's required TLS settings; use its pooled endpoint when supplied for serverless workloads |
| `ADMIN_PASSWORD` | A new strong production password |
| `ADMIN_SESSION_SECRET` | A separate random secret of at least 32 characters |
| `SITE_URL` | `https://sayantanghosh.dev` |
| `RESEND_API_KEY` | The sending-only Resend key |
| `TURNSTILE_SECRET_KEY` | The Turnstile widget's secret key (Cloudflare dashboard, Turnstile). Without it, production refuses contact notes |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | The same widget's site key; set it before building, since it is built into the page |
| `ADMIN_API_TOKEN` | Optional: a random token of at least 32 characters to manage projects from a terminal; leave it unset to turn the token off |

Use Production for the production database and credentials. Configure Preview separately with its own database and secrets before using previews; do not let preview writes modify production data. Enable Corepack for both environments. Do not import `.env.local`: it contains development credentials and a loopback database URL unreachable from Vercel.

Before deploying, create the schema in the hosted database. With its connection URL supplied privately as `DATABASE_URL` in the shell, run `pnpm db:setup`. A shell environment value takes precedence over `.env.local`; verify the target privately before running. This setup does not run during `pnpm build`. Add `--seed` only if you want the original HuntLane seed as a draft; it will not copy the current locally edited story. Transfer reviewed local project data separately if needed, then verify publication through `/admin`.

After deployment, open Settings → Domains and add `sayantanghosh.dev`. Add `www.sayantanghosh.dev` if desired and redirect it to the apex domain. Copy the exact DNS records Vercel shows into your registrar/DNS provider; do not assume a generic A or CNAME target. Verify DNS and HTTPS before treating the domain as live.

Verify production Home, Work, direct project URLs, draft 404s, login/logout, and a project save surviving a fresh request. Production persistence and domain configuration have not yet been tested.

References: [Vercel package managers](https://vercel.com/docs/package-managers), [Corepack configuration](https://vercel.com/docs/builds/configure-a-build#corepack), [custom domains](https://vercel.com/docs/domains/set-up-custom-domain).

## Personal content

Identity, experience, toolkit and education copy live in `lib/profile.ts` (provisional until the content pass). Project content is edited through the PostgreSQL-backed admin. Changing `scripts/seed.ts` does not overwrite existing admin records.

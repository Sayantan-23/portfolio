# Build Log

Lightweight tracking for Sayantan’s Signal Bench portfolio. Created 1 November 2026. Plain Markdown; no plugin, CLI, or external account required.

## Current handoff

- **18 December 2026: Monograph v3 is ready to build in Next.js.** The build specification is in [the portfolio plan](PORTFOLIO_PLAN.md#monograph-v3--nextjs-build-brief--18-december-2026); decided and deferred choices are in `DESIGN_DECISIONS.md`.
  - **v3** (`mockups/monograph-v3*`) is the current design, with the flipping-tile theme switch.
  - **v2** now holds the curled page-corner switch experiment.
  - **v1** shows the original tile switch as a visual only.
  - **18 December 2026: T36 built** (in progress until the live Resend send is checked). The public site is now Monograph v3 in Next.js, with the flipping-tile theme switch the user chose. Admin, storage, project routes, and tests are kept. See the T36 session notes below and [RISKS.md](RISKS.md) for known limits.
  - **26 December 2026: live at https://sayantanghosh.dev** on Vercel with Prisma Postgres. A push to `master` deploys. HuntLane is published there.
  - **Next:** send one real note through the live form (Turnstile), submit the sitemap to Google Search Console, then the content pass, a résumé PDF, and real-device, Firefox, zoom, accessibility and performance checks.
- *The notes below predate Monograph and describe the Signal Bench build.*
- Completed [Form study](mockups/form.html). Sampled both references on load, scroll and hover. Chromium checked 1280×800 and 390×800, no horizontal overflow, initial Tab focus, tile click and Work reveal. Mobile reduced motion reported zero animations. Review the geometric direction alongside Layers. App unchanged.

- Résumé v2 is saved as a promising design direction. Open [the HTML mockup](mockups/resume-v2.html) and its [Work page](mockups/resume-v2-work.html). The page-wide home hover and floating JobVault preview are saved as one exploration. Compare the saved [Kolkata Postcard study](mockups/postcard.html) and the new [Layers mockup](mockups/layers.html) before choosing a design to implement.

- Phase: first local implementation built; content review and release work remain.
- Application: Next.js 16.4.6 / React 19.3.1 / TypeScript 6.0.3, developed on Node 24.19.0. Historical HTML studies are preserved.
- Selected direction: Signal Bench. The richer motion layer, floating navigation, and recruiter-information refinement are implemented; the design specification is in [the portfolio plan](PORTFOLIO_PLAN.md).
- Next work: manual review of skills, personal copy and project story; select approved resume, project visuals and learning entries (T05), finish physical-device/zoom/performance checks (T03/T12), then choose hosting (T13).
- PostgreSQL is selected. Hosting and image hosting remain undecided; local development is authorised.

## Tracking rules

Use `planned`, `in progress`, `done`, `blocked`, or `dropped`. Change a task to `in progress` when starting it. Mark it `done` only when its result and relevant checks are complete. For a blocked task, record the specific dependency; an undecided choice is not automatically a blocker. Keep dropped tasks and their reason.

Update this file for meaningful task progress, decisions, and session handoff. Add the next unused task/decision ID when needed. Keep design specifications in the portfolio plan; link to them rather than copying them here. Never put passwords, session secrets, or private project data in tracking files.

## Milestones

| ID  | Milestone                          | Status      | Tasks   |
| --- | ---------------------------------- | ----------- | ------- |
| M01 | Foundation | done | T01 |
| M02 | Public portfolio                   | in progress | T02–T05, T16–T17, T20 |
| M03 | Project storage and admin | done | T06–T09 |
| M04 | Motion and polish | done | T10–T11, T14–T15, T18–T19 |
| M05 | Validation and release preparation | in progress | T12–T13, T21 |

## Tasks

Statuses below record current implementation progress. Research and mockups predate this tracker; their established decisions are recorded below.

| ID  | Milestone | Task / completion evidence                                                                                                                                                          | Status      |
| --- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| T00 | —         | Create Build Log, repository instructions, and storage clarification; verify document links and consistency.                                                                        | done        |
| T01 | M01 | Initialise Git if needed and scaffold the latest stable Next.js with TypeScript; record supported runtime, versions, lockfile, and working development/build commands. | done |
| T02 | M02 | Build the static Signal Bench home with the proposed palette and readable type; inspect the real desktop composition. | done |
| T03 | M02       | Recompose for mobile and keyboard use; verify zoom, focus, and no clipped content.                                                                                                  | in progress |
| T04 | M02 | Build Work and stable-ID project pages using the shared project model; verify rename-safe URLs and missing-project handling. | done |
| T05 | M02       | Add reviewed About, capabilities, contact, and resume content when available; verify personal work claims and links.                                                                | in progress |
| T06 | M03 | Use the user-selected PostgreSQL; configure the isolated local database, verify durable saves, and document setup and backup/restore. | done |
| T07 | M03 | Implement server-side environment-password login, sessions, logout, and per-action access checks; verify unauthorised access, expiry, and password rotation. | done |
| T08 | M03 | Build the plain project list and editor; verify create/edit validation, safe rendering, image URL fields, and failed-save feedback. | done |
| T09 | M03 | Add draft/publish, ordering, and confirmed deletion; verify public refresh, draft privacy, and saves surviving restart. | done |
| T10 | M04 | Add restrained button feedback, one-shot diagram signal, and arrival reveals; verify reduced motion and uninterrupted navigation. | done |
| T11 | M04 | Add metadata, social preview, favicon, and real image/font optimisation; verify unpublished entries stay out of metadata/sitemap. | done |
| T12 | M05       | Run relevant type/lint/build checks and inspect public/admin flows, mobile, contrast, keyboard, throttling, and cross-site request protection. Record results and remaining limits. | in progress |
| T13 | M05       | Prepare deployment once hosting is chosen; verify production persistence, environment configuration, and final public content before any publication.                               | in progress |
| T14 | M04 | Build the user-approved technical motion, eased desktop scrolling, scroll reveals, and contextual crosshair cursor; verify public routes and reduced-motion/touch/admin fallbacks. | done |
| T15 | M04 | Refine the approach display palette and add a smoothly compacting sticky public header; desktop/mobile, anchors, keyboard and motion-off checks passed. | done |
| T16 | M02 | Add resume-backed professional experience and compact education; verified against the supplied resume and inspected at desktop/mobile widths. | done |
| T17 | M02 | Build the six-circuit skills workbench with all 28 resume-backed tools; six-selection assertions, mobile inline feedback and keyboard/motion-off checks passed. | done |
| T18 | M04 | Add individual tool icons/popovers, React Native, clipped white cursor contrast and a lightly trailing dot; unit, browser, accessibility and integration checks passed. | done |
| T19 | M04 | Replace generic popover level text with the user-approved per-tool proficiency levels; typecheck, lint, focused test, production build, and live JavaScript popover verification passed. | done |
| T20 | M02 | Revise the Weloin experience copy to reflect team leadership, user experience design, and backend API development. Typecheck and lint passed. | done |
| T21 | M05 | Run and verify the Next.js security upgrade, then verify the combined changes on `master`. | done |
| T22 | M02 | Update Kolkata location and About copy, and group the location/social links into a compact footer. Typecheck, lint, whitespace check, and live HTTP copy check passed. | done |
| T23 | M05 | Review the current application and pending About changes, run release checks, and commit verified work on master. | done |
| T24 | M02 | Study six portfolio references and produce a standalone résumé-style v2 mockup for visual review. Rendered all references and checked the two mockup pages at four widths and with keyboard navigation. | done |
| T25 | M02 | Save the accepted v2 mockup and record hover references for a later interaction study. Verified the saved image and observed Aman’s pointer effects in Chromium. | done |
| T26 | M02 | Prototype the résumé v2 artwork hover and floating project preview in HTML/CSS. Verified placement, keyboard, touch fallback, and reduced motion in Chromium. | done |
| T27 | M02 | Recheck Aman’s page-wide hover and refine the résumé v2 home prototype. Verified the decorative trail, fading, navigation, and reduced motion in Chromium. | done |
| T28 | M02 | Save the v2 hover checkpoint and compare the two theme switch references. Observed palette activation and pull-cord behavior in Chromium. | done |
| T29 | M02 | Mock up the theme shutter button in the résumé v2 home header for visual review. Checked visual states, focus, and four viewport widths in Chromium. | done |
| T30 | M02 | Replace the shutter styling with a theme button based on the v2 editorial typography. Verified the visual states and four viewport widths in Chromium. | done |
| T31 | M02 | Build and verify a separate dark, grid-based HTML/CSS portfolio concept for comparison with résumé v2. Verified rendered pages, navigation, and five widths in Chromium. | done |
| T32 | M02 | Rework the Index composition and prototype entrance and scroll motion in HTML/CSS. Verified the asset, movement, reduced-motion mode, and five viewport widths. | done |
| T33 | M02 | Build a separate Kolkata postcard concept in plain HTML/CSS for visual comparison. Verified rendered pages, links, motion preferences, and five widths. | done |
| T34 | M02 | Save the Postcard checkpoint and build a separate Field Guide HTML/CSS concept. Verified both pages, six widths, and keyboard disclosure behavior. | done |
| T35 | M02 | Discard Field Guide, study three live motion references, and build a new HTML/CSS mockup with a motion plan. Verified live controls and local motion, layout, and navigation in Chromium. | done |
| T36 | M02 | Rebuild the public site from Monograph v3 in Next.js (home, Work, project page, theme switch, motion, Resend contact form), keeping admin, storage, and tests; see the build brief in the plan. Theme switch: v3 flipping tiles (user, 18 December 2026). Built and checked; a live Resend send arrived on 21 December 2026 (from `portfolio@sayantanghosh.dev`). | done |
| T37 | M02 | Mobile pass (phone menu, touch wording), a fuller Work heading with a project index, and letter-drop headings (option B): built in `mockups/monograph-v3*`, approved by the user, and ported to Next.js. Open: real-device check. | in progress |
| T38 | M02 | Resume-backed copy update (user-approved 20 December 2026): full-stack role line, general intro and experience, years counted from Jan 2024, toolkit additions, public email `hello@sayantanghosh.dev`, contact notes sent from the verified domain, and an optional résumé link. No employer projects or production figures. | done |
| T39 | M02 | Pre-release security fixes from the 21 December 2026 review (see RISKS.md, "Must fix before release"): redesign the admin sign-in limit (critical), harden the contact form (critical), cache the Work pages (medium). Blocks publication. | done |
| T40 | M02 | Restyle the project admin in the Monograph v3 language, monochrome (ink as the accent) with an "Admin" tag by the logo, so it is clearly not the public site. Projects only; behaviour unchanged. Replaced on 23 December 2026 by a dashboard layout (sidebar, plain buttons, theme toggle), rendered in the browser from a private JSON API with no server-rendered admin pages. | in progress |
| T41 | M02 | Private project API (`/api/admin/*`, session cookie or `ADMIN_API_TOKEN` bearer) so projects can be managed from the terminal with the user's approval; rate limits in PostgreSQL (contact form and admin sign-in, per address); Cloudflare Turnstile on the contact form; static Work pages refreshed on save. Part of T39. | done |
| T42 | M02 | Search and sharing metadata: canonical URLs, full Open Graph data on every public page, a Monograph share image, `Person` structured data and an Apple touch icon. | done |
| T43 | M02 | Replace the Experience section's year line, which only showed time passing. The user compared four options in `mockups/experience-compare.html` and chose option 1: the rail now reads Idea, Screen, API, Release. Option 2 (connected line) is liked but not being tried now. | done |
| T44 | M03 | Editable web address (slug) per project in the admin, made from the name when empty and unique; HuntLane moves from `/work/job-vault` to `/work/hunt-lane`. | done |

## Decision record

Recorded at tracker creation as a summary of the existing plan and user instructions; these are not reconstructed historical task events.

| ID  | Decision                                                    | Reason / consequence                                                                                                                                          |
| --- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D01 | Use Signal Bench for the current build direction.           | Preserve the selected instrument composition; earlier alternatives remain references.                                                                         |
| D02 | Introduce Sayantan first; projects open through Work.       | The identity must not depend on one named project.                                                                                                            |
| D03 | Keep professional projects out.                             | Only verified personal work and clearly labelled learning work are in scope.                                                                                  |
| D04 | Build now with the latest stable Next.js.                   | The user superseded the earlier deferral and authorised implementation on 1 November 2026.                                                                    |
| D05 | Include a single-owner, environment-password project admin. | Project management only; no account system or general page editor.                                                                                            |
| D06 | Keep project IDs stable and separate from display names.    | Renaming and growing the collection must not require global edits or break links.                                                                             |
| D07 | Use PostgreSQL; leave hosting undecided.                    | The user selected PostgreSQL and authorised implementation in this session. Use an isolated local database; no hosting provider or image service is selected. |
| D08 | Image uploads are deferred; images are optional.            | Initial forms can accept image URLs with alt text; bundled static assets can also be used.                                                                    |
| D09 | Use Build Log for tracking.                                 | A small local document is sufficient; no additional tracking installation is required.                                                                        |
| D10 | Use four consistent proficiency labels in skill popovers.   | The user explicitly supplied the level for each tool; retain practical context alongside Expert, Advanced, Intermediate, or Beginner.                         |

## Open decisions and dependencies

- Proposed palette needs review in the actual layout; it is not final visual approval.
- Final personal copy, capabilities, resume version, and learning-project selection remain open.
- Verify JobVault’s current features and demo status before final case-study claims.
- PostgreSQL is selected; its production host must be resolved before deployment. No provider account is required for local development.

## Session notes

- 1 November 2026: created tracking during the planning stage. The user subsequently selected PostgreSQL and authorised implementation in this same chat. Hosting/publication remain undecided.

## Checks

Record dated implementation checks and their outcome here as they occur. Do not treat a planned check as a passing result.

- 1 November 2026 — Documentation checks passed: local Markdown links resolve, task IDs are unique, tracker naming is consistent, and the plan explicitly preserves undecided hosting/persistence and optional image storage. No application tests were run; this change only adds tracking and clarifies the plan.

- Implementation status reconciliation: the initial coding pass progressed across T02–T12 before their individual rows were updated. Those rows are marked in progress now; this is not a backdated record. Browser and integration verification are ongoing.

## Implementation handoff — 1 November 2026

- The root Next.js app implements the selected Signal Bench with the silver/ink/cyan/orange palette, responsive layouts, personal About/capabilities/contact, separate Work and stable-ID stories, and restrained motion. No named project appears in the home instrument.
- Project admin implements environment-password login, signed eight-hour sessions, logout, persistent login throttling, per-operation authorisation, validated forms, draft/publish, ordering, stale-edit detection, and confirmed deletion. PostgreSQL is shared by public pages and admin.
- Local PostgreSQL runs as `portfolio-postgres` on localhost:5434 with its own `portfolio_pgdata` volume. JobVault’s database was not altered. Its own initial story is published only in this local portfolio preview; no hosted deployment occurred.
- Local credentials are generated in ignored `.env.local` and `.env.database`; values are not stored in this log. README explains access, startup, optional seed, backup/restore, and production configuration.
- Git is initialised; no remote, commit, or deployment was created. The temporary layout-check page was removed. Production preview is running at http://127.0.0.1:3000; run `npm run dev` for further edits after stopping an existing listener.

### Verification completed

- TypeScript check and ESLint: pass.
- Unit tests: five pass (validation, stable IDs, session tampering/expiry/password rotation, private credential generation/non-overwrite). The separate integration suite is opt-in and skipped by the default unit invocation.
- Production build: pass, including static home/metadata and dynamic project/admin routes.
- Production integration suite: pass for actual create/edit/publish/unpublish/reorder/delete actions with temporary fixture cleanup; stale edits, invalid inputs, unsigned/tampered access, draft 404s and sitemap privacy, CSRF rejection, logout, login throttling, and cross-connection persistence.
- PostgreSQL container restarted; the real local JobVault record and publication state survived. Only that project remained after fixture cleanup.
- Browser QA: 1280px desktop and 390px mobile layouts inspected; the responsive display spacing was corrected. Browser login failure/success, editing/rename, draft/public visibility, publishing, logout, direct editor protection, approach selection, visible skip-link focus, and production Back navigation verified. Desktop document had no horizontal overflow. Screenshots are in ignored `previews/`.
- Runtime dependency audit: zero reported advisories. Full audit: 16 moderate advisories in development lint tooling via minimatch. Incompatible automatic major-version fixes were not applied; see README.

### Remaining work and limits

- T03/T12 remain in progress for a broader device/browser matrix, 200% zoom, actual reduced-motion preference emulation, and a full rendered accessibility/performance audit. Reduced-motion CSS is implemented; these broader checks are not claimed as completed.
- T05 remains in progress: copy/capabilities are provisional, no approved resume is linked, no screenshots are invented, and JobVault's running functionality/demo still needs content verification.
- T13 stays planned until hosting and the production PostgreSQL provider are chosen. Production backup/restore has not been exercised, and no automatic backup service is configured.

- Final production recheck: build and localhost integration suite passed after stricter ID/ordering validation. Production browser sign-in and logout also passed. Generated admin/database secret values were checked against client JavaScript bundles and were absent.

- Visual refinement authorised: the user approved snappy technical interactions with smooth scroll reveals, gentle desktop wheel easing, and a restrained crosshair with contextual labels. This supersedes the earlier no-custom-cursor recommendation. T14 is now in progress; the earlier T10 only covered minimal motion, not a finished visual experience.

## Visual motion pass — 1 November 2026

The user found the initial site too static, then approved snappy technical interactions, smooth section reveals, gently eased desktop scrolling, and a restrained contextual crosshair. This explicitly supersedes the earlier cursor restriction. T14 covers this pass; the earlier T10 was only the minimal initial motion.

- Added Lenis 1.3.27 for fine-pointer wheel easing. Touch remains native; the media decision uses pointer/hover capability, not window width. Lenis instances, listeners, reveal observers, animation frames, and entry animations are cleaned up on route/preference changes.
- Public pages now have coordinated header/name/display entrances, a short perspective-and-mask screen reveal, one-time section reveals, a subtle display lift, project-row hover treatment, SVG engineering icons, replayable signal packets, and changing layer descriptions.
- The cursor has contextual labels and display-aware colours, updates its context while scrolling, and restores the native cursor for keyboard navigation, text fields, window exit, admin routes, and reduced motion.
- Added a footer Motion control. Its setting persists when storage is available, has an in-memory fallback, and cannot override system reduced motion. Static rendering is readable before hydration and without JavaScript; focused reveal content is immediately visible.
- Browser checks: native 1280px iframe preview showed active easing/cursor, running entrance animations that settled to zero, signal selection, progressive scroll reveals, smooth About navigation, and no horizontal overflow. Motion-off showed zero running animations, no easing/cursor, no hidden reveal nodes, and persisted after reload. Admin remained entirely native; returning to public pages re-enabled the visual layer. Client navigation to Work triggered its arrival sequence.
- A 390px layout was checked for overflow. Final pointer capability behaviour intentionally allows mouse effects in narrow desktop windows; a physical coarse-pointer/touch-device matrix remains open. Actual OS preference emulation is also still open; its priority is covered by unit tests.
- Final direct-page check verified the contextual INSPECT cursor, active Lenis, layer selection, and keyboard Tab/Enter with a visible focus outline and native cursor restoration. Proof screenshot: ignored `previews/motion.png`.
- Typecheck, ESLint, production build, seven unit tests, and the opt-in PostgreSQL/HTTP integration suite passed. Runtime dependency audit still reports zero advisories. The pre-existing development-tool audit findings remain documented in README.
- Temporary visual QA HTML was removed. The built portfolio is running at http://127.0.0.1:3000. No hosting, database content changes, or publication were part of this visual pass; integration fixtures were cleaned up.

The visual layer is ready for user review. Final copy, resume, project visuals, broader device/accessibility/performance review, and hosting remain open as recorded above.

## Recruiter information and navigation pass — 1 November 2026

- Before any edits, committed and pushed the existing application to `origin/master`: `60d9193`. Local credentials were checked against staged content and excluded.
- Current scope: a richer display colour, a compact floating sticky header, professional experience, and subordinate education. The user explicitly deferred the skills redesign; its existing content and styling stay unchanged.
- Source: supplied resume. Employment history is now requested; the earlier exclusion of professional project case studies remains in force. Avoid publishing its phone number, unsupported current-status claims, project names, or production metrics.
- Plan: reuse the public shell and motion layer, adjust anchor offsets for the header, add an editorial experience ledger and a small education strip, then run code checks and inspect scroll/navigation at desktop and mobile widths.

### Completion and handoff — 2 November 2026

- T15/T16 complete. The display uses smoked indigo, a restrained lavender glow and the existing mint signal. Navigation stays sticky and contracts into a light floating surface without changing document layout or hiding links. The functional sticky state works independently of the motion preference.
- Added Experience navigation, a professional role ledger with general responsibilities, subordinate education, location and LinkedIn. Facts came from the supplied resume; no professional project names, production metrics, phone number or downloadable private resume were added. Personal background stays in `lib/profile.ts`.
- Native section anchors support repeated clicks, keyboard activation, and cross-page navigation from Work. Lenis now uses the shared CSS scroll padding rather than adding a second offset. The header entrance targets its inner surface so its sticky positioning remains independent.
- Browser checks passed: desktop 1280px and mobile 390px showed no document overflow and all navigation links fit. Floating desktop surface settled at 980px wide, 12px from the top; mobile at 8px. Experience anchors settled around 110px, clear of navigation. Direct-page motion-off navigation remained sticky with 0s transition; repeating the same anchor after returning to the top worked. Tab showed a 3px focus outline on Experience and Enter opened its section. Work-to-Experience navigation passed.
- Education was inspected on mobile; the real desktop experience and floating header are captured in ignored `previews/recruiter-update.png`. Temporary layout-check HTML was removed. Per-site motion was restored to on.
- Typecheck, ESLint, seven unit tests, final production build, and the PostgreSQL/HTTP integration suite passed. The integration fixture cleanup preserved existing project data. An explicit comparison confirmed the capabilities markup and CSS are unchanged from the baseline commit.
- No dependency, database schema, hosted service or deployment change. Production preview remains at http://127.0.0.1:3000. Broader physical-device/OS reduced-motion/accessibility checks and final content approval remain open. T17 is planned only, at the user’s request.
- Git: baseline snapshot was pushed to `origin/master` before editing. This refinement is a separate commit on the same branch.

## Skills, content and local release review — 2 November 2026

- Scope: complete the creative skills workbench, refine personal copy and the existing project presentation, inspect source evidence, and complete available local quality checks. Hosting/publication and an approved public resume remain dependent on user choices; do not invent screenshots, demo availability, learning projects or claims.
- Reach: home/capabilities component, profile data, shared navigation and motion selectors, CSS, project source/content only if verified, relevant checks and handoff. Preserve the existing admin/database state.
- T03/T05/T12 continue in progress. T17 is now authorised and in progress.

### Completed for manual review — 2 November 2026

- T17 done: six selectable skill circuits, a responsive SVG circuit display and purpose-focused explanations. All 28 tools from the supplied resume remain visible; no invented proficiency scores or extra technologies. Mobile displays the selected explanation inline. Small-screen navigation keeps Work, Skills, Experience and Contact accessible, including the 320px layout.
- About copy now connects professional experience and personal work. JobVault’s three original seed story paragraphs were refined using its local README, jobs/reminders/resumes services and the document-generation decision. A guarded one-time update changed only those untouched fields, preserved all other data/publication/IDs, and backed up the original row in ignored `backups/job-vault-before-content-review.json`. The seed remains non-overwriting. New story-section anchors are generated only for populated sections.
- Source review is not a running-app feature test. No invented screenshot, adoption claim, live demo, new project, professional case study or unreviewed downloadable resume was introduced. T05 stays in progress for user review and asset selection.
- Browser assertions passed for all six skill selections: exactly one selected area, matching explanation, and 28 tools retained. At 390px, selecting the last row displayed its explanation beside the selected tools. At 320/640/768/1280px, the document had no horizontal overflow and header navigation fitted. Desktop screenshot: ignored `previews/skills-workbench.png`.
- Keyboard Tab reached Services with a 3px focus outline and Space selected it. With per-site motion off, selection worked, hidden reveal count was zero, Lenis was absent, header transition was 0s, and the selected route had no CSS animation. Motion was restored to on. Physical coarse-pointer devices and actual OS reduced-motion emulation remain untested.
- Rendered axe-core checks (WCAG 2 A/AA, 2.1 AA and best practices) on Home, Work, JobVault and Login found the earlier orange/grey text contrast failure. Darkened the shared action token to #AD3E22. Recheck: zero reported violations on all four routes (37/34/34/37 passing rules). Gradient contrast remains flagged for manual review; conservative primary token checks passed: Action/Canvas 4.95:1, white/Action 6.02:1, muted/casing’s darker endpoint 5.38:1, display secondary/brightest skills gradient 6.35:1. This is not a claim of complete WCAG conformance. Full reports are in ignored `previews/accessibility-review.json`.
- Reflow was checked at 640px; the in-app browser did not apply keyboard zoom shortcuts, so actual 200% browser zoom is still open. Local gzip size of scripts referenced by the rendered page: Home 188.6 KiB; story 190.6 KiB. These are payload measurements, not Lighthouse or real-device performance scores. A broader performance audit remains open.
- Local PostgreSQL backup/restore verified: a custom-format dump restored into a new isolated database and the complete project-record digest matched the source; only that temporary database was dropped. Dump retained privately in ignored `backups/portfolio-review-20261102-JFTP6I.dump`. Production backup configuration still depends on hosting.
- Typecheck, lint, seven unit tests, production build and PostgreSQL/HTTP admin integration passed. No runtime dependency, schema or hosting changes. Temporary accessibility HTML/axe files are removed before handoff.

Manual review order: skills on desktop/mobile; personal facts and copy; JobVault story wording. Remaining choices: approved public resume, real project screenshots/demo, older learning entries, application/PostgreSQL hosting. T03/T05/T12 stay in progress for the explicit limits above; T13 remains planned.

## Skill details and cursor refinement — 2 November 2026

- User references: yashahire.info skill chips/popovers and aahanabobade.com cursor feel. Preserve the workbench and add verified individual tool context; do not copy another candidate’s expertise claims.
- Reach: skills data and markup, local icon assets, popover positioning/dismissal, cursor rendering/CSS/event cleanup, keyboard/touch/reduced-motion fallbacks, and focused geometry/browser checks. React Native is supported by JobVault’s source and is explicitly requested. No database, admin, hosting or dependency upgrade is needed.

### T18 completion — 2 November 2026

- Inspected Yash Ahire’s skills chip/detail bubble and Aahana Bobade’s layered cursor visually. Applied the interaction ideas to Signal Bench; did not reuse their personal copy or infer their timings.
- All 29 tools now have a local icon, a glow on hover/focus, and a detail popover with practical context. React Native was added based on the user’s instruction and JobVault’s React Native/Expo source. Descriptions distinguish professional practice, personal-project use, and toolkit context; no unsupported Expert labels, tenure or scores were invented. Update individual descriptions in `lib/skill-details.ts`.
- Refactored group selection and tool buttons into siblings so buttons are never nested. Opening a tool does not change the selected circuit or shift the page. Popovers support hover, focus and click/tap activation, remain hoverable across the gap, follow their anchor during scrolling, clamp/flip to the viewport, and close on Escape or outside click. Event handlers, close timers and positioning frames are cleaned up.
- Brand glyphs are copied from Simple Icons 16.36.0 (CC0; source/licence in `public/icons`). Generic API/network/cloud/pipeline/terminal symbols are locally drawn. No CDN requests or npm dependency were added; React Native shares the React glyph.
- Cursor: the crosshair frame keeps the actual pointer position. Only its centre dot follows with a 55ms exponential time constant. The RAF stops at rest and is cancelled on hide, route/motion changes and unmount. A duplicate white mark is clipped to actual primary-button rectangles; only overlapping segments change colour, including when the pointer is just outside a button. The tooltip’s dark surface gets the existing mint cursor treatment.
- Browser proof: at a primary button’s left edge, the clip began 44px into the 80px cursor mark and the screenshot showed orange outside/white inside. A nonzero dot offset after movement settled to exactly 0px/0px. Proof: ignored `previews/cursor-button-contrast.png`.
- Popover checks passed: React detail/icon/glow at desktop; React Native’s personal-project description at 390px; React Testing Library’s long label at 320px (popover x=16…289 within a 305px client viewport; no document overflow). Hovering/clicking inside the tooltip kept it open, outside click and Escape dismissed it, and keyboard Tab from React Native opened Flutter’s detail. Proof: ignored `previews/skill-details.png`.
- With per-site reduced motion: 29 skill buttons remained usable, the tooltip had no animation and the custom cursor was hidden. Motion and normal viewport sizing were restored. Physical touch hardware and OS reduced-motion emulation remain outside the tested matrix.
- Rendered axe-core scan with a skill detail open: zero violations, 40 passing rules; existing gradient contrast remains a manual-review item. Temporary audit HTML/JS were removed before final lint and handoff.
- Production build, TypeScript, lint, 11 unit tests and the PostgreSQL/HTTP integration suite passed. Added focused checks for frame-rate-independent dot easing, button-edge clipping coordinates, viewport placement and icon/context coverage. No admin, database, hosting or deployment changes.

## Skill proficiency labels — 30 November 2026

- The user replaced the generic “IN PRACTICE” heading with explicit, consistent proficiency labels. The four approved labels are Expert, Advanced, Intermediate, and Beginner; practical-context text remains below the label.
- Mapping: all Interfaces tools are Expert; Services & communication and Data & persistence are Advanced; AWS is Beginner, Docker Advanced, Git Expert, and the remaining Build & delivery tools Intermediate; Testing & feedback tools are Intermediate; React Native, Flutter, and Capacitor are Intermediate; Claude Code and Codex are Expert.
- T19 completed. `npm run typecheck`, `npm run lint`, and the focused skill-details test passed. The production build passed on retry after Next.js showed its one-time security-upgrade reminder. Live local-browser verification opened JavaScript’s popover and confirmed “Expert” plus its practical context. The local preview is running at `http://127.0.0.1:3000/#skills`.
- Handoff: all material product decisions are recorded in `PORTFOLIO_PLAN.md` (requirements/specification) and `BUILD_LOG.md` (tasks, decision record, checks, and session notes). Existing open work remains content approval, project visuals/demo confirmation, the broader device/zoom/performance review, and hosting.

## Weloin experience revision

- Updated the shared profile copy with the user's account of their responsibilities. The Experience section leads with team leadership and gives frontend UX, backend API development, and release work separate entries.
- Verified the home page reads the shared profile and reviewed the responsive responsibility styles. Typecheck, lint, and `git diff --check` passed on Node 24.19.0 with Next.js 16.4.3. Browser verification was outside this copy pass. Final personal copy review remains under T05.

## Next.js security upgrade

- The security CLI selected 16.4.6. Updated Next.js and its matching environment and lint packages and enabled `experimental.agentUpgrade: "security"` in commit `d80fb51`, now merged into `master`.
- On Node 24.19.0, dependency installation, exact CLI version, production build, typecheck, lint, 11 unit tests, public Home and Work requests, and the local PostgreSQL admin integration suite passed. The production dependency audit reported zero vulnerabilities. Installation reported seven moderate findings with development dependencies included. The CLI completion report exited successfully.
- After the merge, `npm ci`, production build, typecheck, lint, all 11 unit tests, and the Git whitespace check passed with the skills and experience changes included. The admin integration result above is from the upgrade worktree.

## About copy and layout refinement

- Location now reads Kolkata, West Bengal, India through the shared profile data. About describes team leadership, user experience design, frontend/API development, work allocation, and deadlines using the user's supplied details.
- Grouped GitHub and LinkedIn together opposite a compact location block under a shared divider. Flex wrapping supports narrower layouts.
- Typecheck, lint, and whitespace checks passed. The dev preview on port 3001 served the new copy and grouped links. Browser access was unavailable, so rendered desktop/mobile inspection remains pending with T03/T12.

## Pre-commit application review

- Reviewed the About diff and shared profile consumers, responsive layout rules, public project queries and routes, admin validation/session checks and database writes, metadata/draft filtering, and motion cleanup. No blocking code issue was identified for the single-owner portfolio scope.
- Production build, typecheck, lint, 11 unit tests, whitespace checks, and the PostgreSQL/HTTP admin integration suite passed. Production Home, Work, JobVault, and Login returned 200. Home assertions confirmed Kolkata, updated leadership copy, grouped social links, and absence of Hooghly. Only `.env.example` is tracked.
- Browser access remains unavailable. An existing dev-server log contained a hydration warning, which was not reproduced or diagnosed in this review. Rendered desktop/mobile checks, real-device/zoom/motion checks, and the performance review remain open in T03/T12. Content and hosting decisions remain under T05/T13.

## Vercel deployment preparation — 30 November 2026

- T13 in progress: the user now requests publication on Vercel with canonical domain `sayantanghosh.dev` and pnpm or Yarn instead of npm. Preparing pnpm, deployment instructions, and required environment settings. Production PostgreSQL provider, schema setup/data transfer, and DNS verification remain outstanding.
- Scope: package manager/lockfile, README deployment steps, and plan/tracking updates. Preserve dependency versions and local credentials; do not provision external services.

- Converted `package-lock.json` to `pnpm-lock.yaml`, pinned pnpm 11.25.0, and explicitly allowed esbuild's required install script in `pnpm-workspace.yaml`. Direct dependency versions are unchanged. README now uses pnpm and documents Vercel fields, Corepack, production variables, explicit database setup, and domain configuration. The plan records Vercel/domain selection.
- Checks on Node 24.19.0 / Next.js 16.4.6: frozen-lockfile pnpm installation, typecheck, lint, 11 unit tests, production build, and `git diff --check` passed. Initial installation required esbuild approval; resolved with the explicit allow entry. The test runner's IPC socket and Next.js TypeScript subprocess failed in the sandbox; both tests and build passed when rerun with escalation. The opt-in HTTP/database integration test was skipped; no application logic or schema changed.
- Handoff: changes are local and uncommitted/unpushed. T13 remains in progress. Next: choose/configure hosted PostgreSQL, initialise schema and transfer approved project content, push the pnpm conversion, configure production environment variables in Vercel, deploy, add the domain using Vercel's displayed DNS values, and verify live routes/admin persistence. No hosted database, Vercel deployment, or DNS change was performed in this session.

- Deployment follow-up: the user selected Prisma Postgres Free and reported a successful direct-connection `pnpm db:setup` run (`Database schema ready.`). This is user-reported schema verification, not an agent-run cloud check. Pooled runtime connection, production secrets, Git push, Vercel deployment, DNS, content transfer and production persistence checks remain pending.

## Résumé v2 mockup — 12 December 2026

- Inspected rendered homepages for all six supplied references. The [design study](PORTFOLIO_PLAN.md#résumé-v2-design-study--12-december-2026) records the visual cues and proposal.
- Headless Chromium opened both HTML files directly at 1440, 768, 390, and 320 px. Checked horizontal fit, loaded local fonts, same-page anchors, and the absence of scripts. Verified keyboard skip and visible focus, Work navigation, project and contact deep links, and emulated reduced motion. Inspected desktop and mobile captures. The GitHub profile and JobVault repository resolved publicly.
- Handoff: the [home](mockups/resume-v2.html) and [Work](mockups/resume-v2-work.html) mockups are ready for user review. The copy and toolkit selection are provisional. Application implementation and publication are outside this design pass.

- Follow-up: the user asked to save v2 and supplied a [project-hover image](mockups/references/project-hover-preview.png). The design plan captures the reference and the hover behavior observed on Aman Kumar Jha’s homepage in desktop Chromium. The static mockup is the saved design for future review.

### Résumé v2 hover study

- Chromium checked both mockup pages at 320, 390, 768, 960, and 1440 px. The artwork moves and resets on pointer entry and exit. The project preview appears on hover and keyboard focus, clears the title and stack at checked desktop widths, and leaves project details available on touch. Enter opens the details anchor. Reduced motion keeps the artwork still and shows the preview immediately. Inspected desktop hover and mobile Work captures.
- Handoff: review the effects in the [home](mockups/resume-v2.html) and [Work](mockups/resume-v2-work.html) HTML pages. The hover pass is a local mockup.

### Résumé v2 page-wide hover refinement

- Revisited the reference in desktop Chromium and verified that low-opacity shapes appear in empty space both above and below the fold, then clear. See the [hover study](PORTFOLIO_PLAN.md#hover-study).
- Tested the revised home at 1440, 768, 390, and 320 px. Verified multiple shapes persist briefly and fade after leaving the tiles, the art shapes respond independently, mouse and keyboard navigation still work, and the effect is disabled for touch and reduced motion. Inspected captures from the opening and résumé sections.
- Handoff: reload the [home mockup](mockups/resume-v2.html) to review the CSS-only motion. The earlier Work hover remains available in its own mockup.

### Résumé v2 checkpoint and theme references

- Saved the hover studies for comparison. The user pointed out the reference’s greater variety and randomness and deferred further matching to application implementation after a design is chosen.
- Verified card fanning and Prism → Ember activation on Aman Kumar Jha’s site, and handle hover and downward-pull light → dark activation on Aman Mittal’s site. Enter on the focused desktop pull-cord did not switch the theme in the browser check. Recorded an original shutter concept in the [design plan](PORTFOLIO_PLAN.md#theme-control-references).
- Handoff: the next requested design exploration can use the six supplied references. Preserve this checkpoint for comparison.

### Résumé v2 theme shutter mockup — 13 December 2026

- The [home header](mockups/resume-v2.html) now includes the theme shutter as a visual study. Chromium verified rest, hover, press, keyboard focus, reduced motion, and header fit at 320, 390, 768, and 1440 px. The page background color stayed the same on activation.
- Handoff: review the shutter in context, then compare other concepts as separate HTML files before choosing a direction to build.

- Follow-up: replaced the shutter with a small print proof using the hero’s italic G. Chromium verified the resting and reverse-ink states, pointer press, keyboard focus, reduced motion, and layout at 320, 390, 768, and 1440 px. The [v2 home](mockups/resume-v2.html) is ready for visual review.

### Index mockup — 13 December 2026

- Saved the v2 print-proof button in local commit `e85c6cf` before building a separate design, described in the [portfolio plan](PORTFOLIO_PLAN.md#index-design-study--13-december-2026).
- Chromium opened the Index home and Work files directly at 320, 390, 661, 960, and 1440 px. Verified horizontal fit, anchors, loaded fonts, no scripts, and the project deep link. Keyboard skip and Work navigation passed. Reduced motion disables the cover transition. Inspected desktop and mobile captures.
- Handoff: compare [Index](mockups/index-study.html) and [Résumé v2](mockups/resume-v2.html). The application is still on the existing design.

### Index visual and motion revision

- Revisited Akash Kumar’s and Allen Koch’s pages in Chromium and scrolled through the opening sections. The revised Index uses a framed poster, custom still life, and quieter navigation. The [design plan](PORTFOLIO_PLAN.md#index-design-study--13-december-2026) records the motion and image prompt.
- Chromium checked the revised home and Work at 320, 390, 661, 960, and 1440 px. Verified the still life loads, the title uses the entry animation, and the first résumé section changes position as it enters the viewport. Verified keyboard access, anchors, and the reduced-motion heading fallback. Inspected desktop and mobile captures.
- Handoff: reload the [Index home](mockups/index-study.html) for the entry sequence and scroll into Experience for the section reveal. [Résumé v2](mockups/resume-v2.html) remains available for comparison.

### Kolkata Postcard mockup

- Built separate home and Work pages after the user asked for a new direction. The [design plan](PORTFOLIO_PLAN.md#kolkata-postcard-design-study--13-december-2026) records the visual direction and illustration prompt.
- Chromium opened both pages at 320, 390, 661, 960, and 1440 px. Checked horizontal fit, fonts, the illustration, anchors, keyboard skip and Work navigation, the project deep link, and reduced-motion behavior. Inspected desktop and mobile captures.
- Handoff: review the [Postcard home](mockups/postcard.html) and [Work page](mockups/postcard-work.html). The other studies remain available for comparison.

### Postcard checkpoint and Field Guide study

- Saved Postcard’s HTML, CSS, and art in local commit `c3ec8e0`. The user liked the direction of the hero and will revisit the primary color, Experience, and Toolkit. Index files remain local and uncommitted.
- Built the Field Guide home and Work as separate files. Chromium checked both at 320, 390, 661, 960, 1100, and 1440 px. Verified links and anchors, keyboard navigation, Enter opening a practice panel and closing the previous one, and reduced-motion styling. Inspected desktop and mobile captures.
- The user subsequently discarded Field Guide.

### Layers and motion research

- Removed the discarded Field Guide HTML/CSS and local preview captures. Reviewed all three public references in Chromium on entry, pointer movement, and wheel scrolling. Also opened Aahil’s optional canvas, used Safal’s Next photo button, and verified Oli’s Experience anchor. The observations and planned motion are in the [Layers study](PORTFOLIO_PLAN.md#layers-design-study--13-december-2026).
- Chromium checked the Layers home and Work at 320, 390, 661, 960, and 1440 px. Verified heading fit, keyboard navigation, project deep link, illustration hover and reset, section motion on scroll, and the reduced-motion fallback.
- Handoff: open the [Layers home](mockups/layers.html) and hover the illustration. The [Postcard](mockups/postcard.html) remains available for comparison.

### Monograph mockup — 13 December 2026

- Recorded both supplied references in headless Chromium: entry frames, wheel-scroll frames, and hover states for the name letters, nav, buttons, projects, Expertise rows, tile art, pointer trail, and theme cards. The [Monograph study](PORTFOLIO_PLAN.md#monograph-design-study--13-december-2026) records the observations.
- Built `mockups/monograph.html`, `monograph-work.html`, `monograph.css`, and an optional `monograph.js`. Chromium checked 320, 390, 768, and 1440 px with no horizontal overflow and no console errors. Verified the loader, hero entry, tile and letter hover, pill fill, the Toolkit row hover, the Work roll link, scroll reveals while scrolling at 390 px, tab order and focus outlines, the `#job-vault` deep link, the reduced-motion fallback with no loader or cursor, and no cursor on touch. Fixed a class clash, invisible outline numbers, clipped roll text, and badge overflow found during the check.
- Handoff: open the [Monograph home](mockups/monograph.html) in a desktop browser to review the motion. Copy is drawn from `lib/profile.ts` and is provisional.

### Monograph v2 — 13 December 2026

- Copied Monograph to `mockups/monograph-v2*` and reworked the 12 areas listed in the [v2 study](PORTFOLIO_PLAN.md#monograph-v2--13-december-2026) with ultramarine as the provisional accent. The original Monograph files are unchanged.
- Chromium checked both v2 pages over the local server at 320, 390, 768, and 1440 px with no horizontal overflow; the only failed request was a missing favicon. Verified the tile entry and hover readout, the name wipe, button, card, and layer hover, the shape strip and highlighter sweeps while scrolling, the pointer trail, tab order, the `#job-vault` deep link, and reduced motion without the cursor. Inspected desktop and 390 px captures.
- Handoff: open http://127.0.0.1:8765/mockups/monograph-v2.html through a local server; the Flatpak Chrome sandbox does not load CSS from directly opened files. The accent colour remains open.
- Follow-up: the user reported a shift when hovering the hero grid. Measured it in Chromium: the longer readout text widened the grid column, moving the grid 55 px at 1440 px and 17 px at 1100 px. Fixed the grid width at four tiles, gave the readout a fixed size, and shortened it to coordinate and shape (`D1 · ring`). Re-measured at 1440, 1100, and 390 px with no movement on hover.
- Follow-up: added the original Monograph's letter hover to the v2 name. Fixed the overlapping strokes inside letters such as a, t, and y by drawing the outline beneath a paper-coloured fill (`paint-order: stroke fill`). The name's entry clip no longer stays applied after the wipe, so lifted letters are not cut off. Verified the clean outline on hover in Chromium.
- Strip: the 44 fixed shapes ended at about 2,000 px, so wider screens left the rest of the row empty. Its `overflow: hidden` also made the strip its own scroll container, so the scroll animation never ran. The strip now has 96 shapes and uses `overflow: clip`, and the shapes rotate with page scroll in alternating directions. Chromium showed the rotation changing with scroll and full coverage at 3840 px, with no overflow at 390 or 3840 px.

### Monograph v2 — theme switch, strip, footer — 14 December 2026

- Added a light/dark switch to both v2 pages: four quarter-circle tiles that form a disc in light mode and turn into a four-point star in dark mode. A script in the head applies the saved or system theme before first paint. Switching uses a quarter-circle sweep (a View Transition) from the top-right corner, and is instant with reduced motion. The button is hidden without JS and exposes `aria-pressed`. The dark palette is defined as variables, and hard-coded colours were replaced with them.
- Strip: larger shapes, a horizontal drift of the whole row (18vw over the scroll), and a 540° turn for each shape. Wider rotation is the easiest thing to revert if the user finds it too much.
- Footer: always night-coloured and the height of the viewport on desktop. It has a large stepped closing line ("Bring the idea, / I’ll fit the ■●◣ / pieces together."). The lines wipe in and three tiles slot into place as you scroll. Below it are the email and GitHub/LinkedIn rows, then a copyright, place, and Back to top row. The copy is provisional. The contact form is on hold until the user chooses an email service (Resend, Brevo, or Gmail SMTP).
- Chromium checked both pages at 320, 360, 390, 768, and 1440 px with no horizontal overflow once the entry animation settles; the only failed request was a missing favicon. Verified: the theme persists across a reload and to the Work page; the View Transition clip animation runs; reduced motion switches instantly; the switch sits in the tab order after Contact; the strip transform changes with scroll; and the outline text in "pieces" is clean. Inspected light, dark, and footer captures at 1440 and 390 px.

### Monograph v2 — fixes and name reveal — 16 December 2026

- "Get in touch" hover: `.btn.line` overrode the hover background, so the text turned paper on paper. The hover now fills with the accent.
- Cursor: over buttons, layers, the Work arrow square, accent tiles, and the theme switch it turns paper-coloured so it stays visible against the accent.
- Name entry, first attempt: the lines wipe in as outlines, then ink rises inside each letter in turn (a `::after` copy from `data-l`), ending as plain solid text so the hover still works. Reduced motion shows solid text.
- Chromium (1440 px): captured entry frames from 0.7 s to 3 s; checked the outline-button hover colours and that the cursor turns paper over it; letter hover still outlines cleanly; no page errors.
- Decided: Resend for the contact form. The form belongs in the Next.js app (server-side send); not built yet.
- Follow-up (user feedback): the outline-then-ink entry ended with a visible snap. It is replaced by the hover in reverse: each letter appears lifted, tilted, and outlined, then drops into place while the fill comes in (65 ms stagger, about 2 s in total). The `::after` copies and `data-l` attributes were removed.
- Cursor over accent areas is now amber (`--cur-alt: #ffc23d`), or near-black in dark mode; the paper colour blended into the background.
- Toolkit rebuilt as an exploded stack: four full-width bands (layer number and shape, large title, tools with small accent marks). They start pressed together with 14 px showing, then pull apart as the section scrolls (`view-timeline: --stack`). Hovering a band fills it with the accent and shifts it slightly. Reduced motion, or no scroll-timeline support, shows the bands already spread.
- The header "Say hello" button is now hidden below 900 px (previously 640 px) because the theme switch crowded the bar at 768 px.
- Chromium: captured entry frames from 0.5 to 2.3 s; checked the cursor colour on hover in both themes (`rgb(255,194,61)` / `rgb(12,12,11)`); captured the Toolkit stack collapsed, mid-spread in dark mode, spread, and on hover; no overflow at 390 or 768 px; no page errors.
- Follow-up: the name entry is split into a drop (0.9 s) and an ink change that finishes at 75%, so the outline thins while the letter is still moving rather than after it lands. The total time is unchanged. Frames from 0.7 to 1.9 s were inspected.
- The header nav is centred again: the bar is a three-column grid with brand, nav, and a right-hand group for the theme switch and Say hello. Below 640 px it switches to flex, and below 400 px the brand may wrap. No overflow at 320, 360, or 390 px on either page; the nav is centred at 1440, 1100, and 768 px.
- Cursor colour on accent areas: the user rejected amber because it is not in the palette. It is unchanged until they choose a replacement.
- Cursor: amber removed. Over accent areas (buttons, layer bands, the Work arrow square, accent tiles) the cursor is now a hollow quarter-circle outline in the paper colour, so it matches the text on those elements in both themes. Chromium captures confirmed it on "Get in touch" and a layer band in light and dark themes. Known gap: over the paper-coloured hole of an accent ring tile the outline is invisible.
- Deferred by the user: a mobile/small-screen pass, including a hamburger menu.

### Monograph v2 — grid balance, numbered rows — 16 December 2026

- Restore point: commit `a8e0d6b` holds the design before these changes.
- Hero grid: colours are now a fixed mix (5 ink, 3 accent, 2 halftone, 2 light) in random places, with no two accent tiles touching. Clicking a tile turns it a quarter; a Reshuffle button rebuilds the sheet with the fly-in. The "Sheet 01" caption was dropped because it truncated. Chromium: 40 reloads all had exactly 3 accent tiles with none adjacent; turning, reshuffle, and the readout fit were checked at 1440, 1100, and 390 px.
- Experience, Toolkit, and Education now share a numbered-row style: hairline rows; a large number (or MCA/BSc) that starts as an outline and fills with ink as the row scrolls in, via a registered `--numc` property so hover can still recolour it. Experience lost its nested cards: the role sits at the top with the date and company on the right, then four numbered responsibility rows. The Toolkit keeps the pull-apart stack and the accent hover fill; each layer gained a one-line description (provisional copy). Below 960 px the stack effect is off.
- Chromium checked these sections at 1440, 768, and 390 px with no overflow and no page errors, in both themes, including the Toolkit hover and the numbers mid-fill.
- Added `DESIGN_DECISIONS.md` (decided, deferred, and open items) and pointed `AGENTS.md` at it. Fixed the Work link's "g" being clipped: the roll text line box was 1.12em and is now 1.3em; checked at rest and on hover at 1440 and 768 px.

### Monograph v2 — chosen direction, section identities — 16 December 2026

- The user chose Monograph v2 to replace Signal Bench. `AGENTS.md` and `DESIGN_DECISIONS.md` are updated, along with the HuntLane rename (formerly JobVault; applying it is deferred to the project pass) and the content check before release.
- Section codes (A1–B2) are removed from labels on both pages; labels are now a shape icon plus the section name, in ink.
- Each section has its own signature effect. Experience: a time rail (Jan 2024 → Present, with year ticks) that draws itself on scroll, then the four duties as a 2×2 hairline sheet with large shape tiles that turn blue on hover. Toolkit: four bordered sheets cascading down and to the right that pull apart on scroll, filling blue on hover. Education keeps the outlined MCA/BSc that fill on scroll, now the only section using that effect. Project areas are unchanged, as the user asked.
- Chromium checked 1440, 768, and 390 px with no overflow and no page errors. Captured the rail drawing mid-scroll, the Toolkit collapsed, mid-spread, open, and on hover, and the mobile layouts. Fixed the "Jan 2024" tick being hidden on phones.

### Monograph v3 — started from v2 — 16 December 2026

- Fixed the system cursor showing alongside the custom one over hero tiles: `.tile { cursor: pointer }` outranked the `.has-cursor` rule, which now covers every element. Chromium reported `cursor: none` on tiles, buttons, layers, links, and the body; the user confirmed the fix.
- Compared v2 with the original Monograph at 1440 px and recorded why the original feels fuller (background bands, larger type, used left columns, full-width Toolkit). Checked amanbuilds.me's background hover in Chromium: ~104 px shapes on a page grid, very faint, page-wide. The v3 plan is in `DESIGN_DECISIONS.md`.
- Committed v2 as `482ce27`, then copied it to `monograph-v3.html`, `monograph-v3-work.html`, `monograph-v3.css`, and `monograph-v3.js`, with internal links pointing at the v3 files. v2 stays unchanged for comparison.
- Next: background bands and the Toolkit rows, then the hero, About, headings, Education, and the background hover.
- v3 steps 1–2: the Toolkit now sits on a full-width night band and Education on a light-grey band (both are `.band` sections holding a `.wrap`). The cascading sheets became full-width rows: a large shape, the layer name and line, and the tools. On hover a blue quarter-circle floods out from the row's top-left corner and the shape turns. The fill is a fixed `#2b3fd1` in both themes. The scroll pull-apart was removed with the sheets. Chromium at 1440, 768, and 390 px in light and dark: no overflow, no page errors; captured the rows, the hover mid-flood and settled, and the Education band.
- v3 Toolkit wording (option B): "From screen to ship" with rows 01 Web, 02 Mobile, 03 Services & data, 04 Delivery, so Mobile is no longer called a layer.
- v3 section headings: two lines with the second indented (like the hero name), `clamp(2.9rem, 8vw, 7.4rem)`; the key word starts outlined and fills with ink on scroll (reusing `--numc`/`fillnum`), and a quarter-circle square pops in as the full stop (light blue on the night band). Chromium at 1440 and 390 px in light and dark: no overflow, no page errors; captured each heading mid-fill and settled.
- v3 hero: name `clamp(3.4rem, 10.4vw, 10rem)` (150 px at 1440, was 124) with the second line indented; columns 1.15fr/1fr; grid tile `clamp(3.5rem, 8.2vw, 7.6rem)`. Measured the name inside its column at 1440, 1280, 1100, 960, 768, 390, and 320 px, with no overflow.
- v3 About: the 2×2 cluster became a 3×3 figure (about 300 px) on a hairline grid with a "Fig. 02 / Kolkata" caption, sticky beside the text on desktop. Checked at 1440 (light and dark, including mid-scroll), 768, and 390 px.
- v3 Education: heading on the left, the two degrees on the right; the degree column sizes to the text (`max-content`, `min-width: 2.1em`) after "MCA" overlapped the title. Measured no overlap at 1440, 1100, and 768 px; the 640 px single-column rule still wins.
- v3 background hover: the hero-only 44 px trail is replaced by page-wide shapes the size of a hero tile, on the hero grid, one per cell crossed (so they touch), pale grey or blue, turning into place as they appear and fading over 1.6 s. Blended (multiply/screen) over the page, so text stays readable. None over the dark bands, header, or the sheet. Hovering a hero tile now turns it and changes its shape. Chromium in both themes: tiles remix, about 15 shapes during a sweep, none on the night band, all removed after fading, no overflow, no page errors.
- Fixed the name wrapping ("Sayantan" broke before its last "n" on wide screens): the size was viewport-based while the page caps at 1320 px. It is now sized from its own column (`22cqi`, max 10rem, `min(22cqi, 12vw)` on single-column layouts) and each line is `nowrap`. Line height went from .9 to 1 because the indented "G" touched the "y" descender. Chromium measured one line at 320–3840 px (13 widths). The background shapes now peak at 45% opacity.
- Background shapes reduced to three quarters of a hero tile (89 px at 1440, was 118), still on a grid that starts at the hero sheet. Checked in Chromium: no overflow, no page errors.
- Background shapes near a dark band (Toolkit, footer) are now cut off at the band edge instead of showing half on it, which was visible in dark mode. The fade stays on the shape and the quarter turn moved to its inner layer, so the cut does not rotate. Chromium in dark mode measured every shape ending exactly at the band top (Toolkit, footer) and starting exactly at the Toolkit bottom.
- Headings (17 December 2026): Experience is now "Where I’ve / built" and Education "Where I / studied". The key word fills from an ink outline to blue and stays blue (light blue on the night band); without scroll-timeline support it is plain blue. Chromium captured all three mid-fill and settled in both themes, with no page errors.
- Trial (not yet decided): the heading key word reversed to start filled blue and empty to a blue outline on scroll. The kept outline → blue fill is noted in a CSS comment for an easy revert. Captured mid-scroll and settled in both themes.
- Trial follow-up: the key-word outline thickened from .03em to .05em, matching the name hover. Captured in both themes.
- Reverted the key-word colour trials: blue fill stood out too much and the outline was weak. The key word is back to an ink outline that fills with ink, the same as commit 9e46d2c (the CSS now matches it). The heading wording change (built, studied) stays. Another treatment is still to be chosen.
- Trial (18 December 2026, Weloin-inspired, made our own): heading key words are split into letters (a hidden plain copy keeps the heading readable to screen readers). As the heading scrolls through cover 20–45%, the blue full stop travels from the start of the word (width measured by the script) to its place, and each letter it passes goes from outline to ink and leans into a fake italic (`skewX`), tipping to −15° and settling at −11°. Scroll back and it reverses. Without scroll-timeline support or with reduced motion, the word shows slanted in ink. The rollback is written in a CSS comment. Chromium captured "built" at 8 scroll positions and all three headings settled and mid-sweep in both themes, with no overflow and no page errors.
- v3 contact form (design only, the mockup fakes sending): the footer is two columns, with email, GitHub and LinkedIn on the left and a note form (name, email, message, Send note) on the right, on both pages; it stacks on phones. Fields have underlines that turn light blue on focus, and required fields use native validation. On send: "Sending…", then the form clears and shows "Thanks, I’ll reply soon." with three small pieces slotting together (the closing line’s pieces replay too, but they are usually off-screen by then). The button hover on the footer uses the deep blue with light text. Chromium at 1440 and 390 px: rest, focus, sending and sent states; an empty submit is blocked and focuses Name; no overflow, no page errors. Real sending via a Resend server action comes in the Next.js build.
- Theme icon trial (18 December 2026), icon only, to make the switch read as a theme switch. v2 (temporarily changed for this comparison): a sunset in a tile, an arch sun with three square rays on a horizon; switching to dark, the rays pull in, the sun sinks, and a crescent moon drops in (reversed for light); on hover the sun rises or the moon tilts. v3: an eclipse from the corner, a sun of four quarters with square corner rays; switching to dark, the rays tuck away and a shadow slides in from the top-right, where the page sweep starts, leaving a crescent; on hover the quarters part or the moon tilts. Seams between the quarters are covered by a thin stroke. Option 3 (flipping tiles) comes next, in one of them. Chromium: each icon captured through light, hover, switching, dark, dark hover and back at 4× scale; the button is visible at 1440 and 390 on all four pages; no page errors.
- Theme icon trial, option 3 in v2 (replacing the sunset there): flipping tiles. Four two-sided cards, where the fronts together show a sun (disc plus square corner rays) and the backs a crescent. Switching flips them top to bottom one after another, 80 ms apart, like a split-flap board; on hover they part and turn blue. Faces are CSS masks of one 20×20 picture, so each card shows its quarter. Chromium: 4× frames every 70 ms through the flip, plus light, hover, dark and dark hover; no page errors.
- Theme icon: the flipping tiles are final for now and moved to v3 (both pages). v2 was restored from git to its committed original tiles, so it is again the unchanged comparison point. The sunset and eclipse are recorded in DESIGN_DECISIONS.md; the icon is on the deferred list because the user does not like the flip much more than the original. Chromium: v3 and the v3 Work page flip from sun to moon, v2 shows the original tiles; no page errors.
- Restore point before the folded-corner trial: commit 05479dc (flipping tiles in the header).
- Trial (18 December 2026, the user's idea): the theme switch is a folded-back page corner fixed at the top-right (54 px, 66 px on hover or focus), replacing the header button on both v3 pages. The triangle where the corner was shows the other theme's paper, and the flap is the back of this sheet. A small accent ring slides along the fold every few seconds (faster on hover) as a "pull here" hint, and stays still with reduced motion. Clicking, Enter or Space peels the sheet back along a diagonal fold from the corner: a view transition clips the new theme to the lifted triangle while a named overlay (`.peel`) draws the folded flap crossing the page and leaving at the bottom left, over 0.95 s. With a mouse or pen, pulling the corner toward the page lifts it, and after 22 px it switches; smaller pulls do nothing. Touch is tap only, so it never fights scrolling. Instant with reduced motion or without view transitions. The header's right-hand items keep clear of the corner. Chromium at 1440: click, Enter and pull all switch, a tiny pull does not, the overlay is removed after the animation, and peel frames were captured mid-way. Tap was checked at 320, 390 and 768 px; no header overlap at 320–1100 px, no overflow, no page errors (only the known favicon 404). A slip while editing briefly removed the custom-cursor code; it was restored from the commit and the script diff reviewed.
- Folded corner redrawn as a lifted curl, after the user found the flat crease too pressed: an SVG corner whose curl has curved edges, a rounded tip, shading across the roll (darker inside near the base, a light band where it rolls, slightly darker at the tip), a soft drop shadow, and shade on the paper under it. Hover grows it to 70 px. The ring now runs along the curled edge from the right end round the tip (SVG animateMotion, paused mid-edge for reduced motion). The page turn uses the same curled outline, scaled from the corner across the screen (clip-path `path()`, to 1.3× the diagonal so the end covers everything). Chromium at 2–3× zoom: corner in light and dark at rest and on hover, the ring at 8 points of its run, the curled peel mid-turn, the overlay removed afterwards, and an instant switch with reduced motion; no page errors.
- 18 December 2026: the user found the curled corner not working in v3, so v3 was restored to commit 05479dc (flipping tiles) and the curled corner moved to v2 (both pages; the theme code is replaced, the rest of v2 is unchanged). v1 got the original v2 tile switch as a visual only: a non-interactive, `aria-hidden` span with the hover, and no theme behaviour. Chromium checked all six pages at 1440, 390 and 320 px: no overflow, no page errors, and v2's corner and v3's flip both switch the theme. Wrote the Next.js build brief in PORTFOLIO_PLAN.md and added T36.

## Monograph v3 build in Next.js (T36) — 18 December 2026

- Versions confirmed: Next.js 16.4.6, React 19.3.1, TypeScript 6.0.3, zod 4.6.7, Node 24.19.0. Docs read in `node_modules/next/dist/docs/`: preventing flash before hydration (theme script), forms and server actions, view transitions, and `headers()`. The user chose the v3 flipping-tile switch.
- **Built:**
  - `components/site/`: header, theme switch, footer, contact form, section heading and label, and page effects (cursor, background shapes, heading `--w` via ResizeObserver).
  - `components/home/`: one component per home section, plus the client tile sheet; the deal logic is in `lib/tiles.ts`.
  - `components/work/project-entry.tsx`.
  - `app/actions.ts` plus `lib/contact.ts`: zod validation, honeypot, a 5-per-10-minute per-IP limit, and Resend through `fetch`.
  - `app/globals.css` is ported from `monograph-v3.css`.
  - The admin's styles moved to the scoped `app/admin/admin.css`, and its components to `components/admin/`.
- **Implementation choices:**
  - The theme script in `<head>` also adds `.js`. CSS uses it to hide the switch and Reshuffle without JavaScript, and to hold the tiles until the client deal.
  - The switch's flip follows `data-theme`, so the correct picture shows before hydration.
  - The Work page renders the mockup's layout from the database. Titles link to the stable project URL.
  - The project page and the not-found and error pages reuse the same tokens.
- **Removed (Signal Bench):**
  - Components: approach, skills, skill popover, sticky header, public effects, shell, and motion preference.
  - Library code: `lib/skills.ts`, `skill-details.ts`, `interaction-geometry.ts`, and `motion-preference.ts`.
  - Styles and assets: `app/skills.css`, `app/motion.css`, and `public/icons`.
  - Tests: `tests/interaction-geometry.test.ts` and `tests/motion.test.ts`.
  - Dependency: `lenis`.
- **HuntLane:** `scripts/seed.ts` and `README.md` are renamed, and `scripts/database.ts` has a comment about the kept ID `job-vault`. The local database record is unchanged (the seed never overwrites a record).
- **Docs:** README (structure and the contact form), `.env.example` (`RESEND_API_KEY=`), new `RISKS.md`, and `DESIGN_DECISIONS.md`.
- **Checks that ran on the final production build (`pnpm build`, `pnpm start --port 3001`, local PostgreSQL):**
  - typecheck passed, and lint passed with 0 errors (3 old warnings in the mockup scripts).
  - Unit tests: 13 pass and 1 skipped (the HTTP test, which runs separately). These include the new `tiles.test.ts` and `contact.test.ts`: the colour mix, no touching accents, trimmed sends, invalid input keeping what was typed, the honeypot, a failed send, and the rate limit, all with a stub send.
  - `pnpm test:integration` passed: admin CRUD, authorisation, drafts, ordering, persistence, draft 404s, and the sitemap.
  - **Playwright Chromium (headless), layout and theme:**
    - No horizontal overflow on `/`, `/work`, `/work/job-vault`, a missing project (404), and `/admin/login`, at 320, 390, 768, 1100, 1440 and 3840 px, in light and dark. Measured after the 1.1 s tile fly-in; during it `scrollWidth` is about 220 px wider, but the page cannot scroll sideways (`scrollX` stays 0).
    - The system dark preference is the default. Click and Enter both switch the theme, `aria-pressed` follows it, and the choice survives a reload and carries to Work.
  - **Reduced motion:** no running animations, no custom cursor, and an instant theme switch.
  - **Pointers:** on a fine pointer, the cursor and background shapes appear and clear. On touch and on `/admin`, there is no cursor.
  - **Tiles and headings:** the tiles are dealt on the client, Reshuffle re-deals, there are 3 accent tiles, and hover updates the readout. Heading `--w` widths are measured, and headings read as plain words.
  - **Keyboard:** the first Tab reaches the skip link. Every focusable element shows a focus outline, or the underline and box-shadow on form fields.
  - **Contact with JavaScript:** a blank name is rejected by the server and the text is kept. With no key set, a valid note shows the failure message with the email fallback and keeps the note.
  - **Contact without JavaScript:** the theme switch and Reshuffle are hidden, the tiles show, and server validation renders with the message kept.
  - No page errors. The only console error is the intended 404 status for the missing project.
  - Screenshots compared with the mockup at 1440 px: the hero is identical apart from the random deal, and the page heights match (6762 vs 6769 px).
- **Not run:**
  - A real Resend send, because `RESEND_API_KEY` is not in `.env.local` yet.
  - Physical devices, Safari, Firefox, browser zoom, and an axe scan.
  - Rate-limit behaviour across server instances (in memory; see `RISKS.md`).
- **Favicon (user request, pulled forward from the deferred list):** `app/icon.svg` is now the header brand glyph, an ultramarine quarter-circle tile (`#2b3fd1`), switching to `#8291ff` when the browser is in dark mode. Checks: the dev server serves it as the page icon, and it was rendered at 64 and 16 px on light and dark backgrounds. The share image (`app/opengraph-image.tsx`) still uses the Signal Bench design and stays deferred.
- **Session slip:** a re-run first hit the previous `next start` process, still on port 3001 and serving the old build's file names. Its results were discarded, and every check above was re-run on the final build.

## Mobile pass and Work heading in the v3 mockup (T37) — 18 December 2026

- **Phone menu** (`mockups/monograph-v3*.html`, `.css`, `.js`): below 761 px, once the script has run, the header shows the brand, the theme switch and a menu button. The menu is a full-screen modal `<dialog>` that sweeps in as a quarter-circle from the top right. It lists 01–05 About, Experience, Toolkit, Work and Contact as large rows, each with a shape, and has the email, GitHub and LinkedIn at the foot. Without JavaScript the header keeps its Work and Contact links. The head script now adds a `.js` class. The theme switch's box style is now a shared `.icon-btn` class.
- **Touch:** the tile readout says "Tap a tile" on touch screens.
- **Work page:** the one-word "Work" heading is replaced by a two-line section-style heading, "What I'm / *building*.", which plays on load rather than on scroll. A longer intro and a project index follow (code, name, clients, status, linking down to the entry). The project is renamed HuntLane in the mockup (its anchor is now `#huntlane`). The board caption wraps on phones.
- **Checks (Chromium headless, local mockup server):**
  - No horizontal overflow on both pages at 320, 390, 768, 1100 and 1440 px, in light and dark.
  - Menu at 320 and 390 px: opens with focus on the close button, Esc closes it and returns focus to the menu button, and Tab stays inside it. A section link closes it and scrolls to the section.
  - At 768 px the full header nav shows and the menu button is hidden. With JavaScript off at 390 px, there is no menu button and Work and Contact show.
  - The Work heading's `--w` is measured. There were no page errors.
  - Screenshots were reviewed for the closed header (320, 390, 768), the light and dark menu, and the Work opening (390, 1440).
  - Firefox headless: the menu opens and closes on a link.
- **Not run:** WebKit (missing system libraries), real devices and zoom. Not yet ported to Next.js, pending the user's approval of the mockup.
- **Heading reveal (user feedback: the left-to-right wipe looked bad, especially on phones):** the `wipe` keyframes are replaced by `rise`. Each heading line now rises out of its own slot, bottom first, and the second line follows the first. This applies to the Work heading (on load), the home section headings (on scroll) and the footer's closing line. The leaning word and the sliding mark are unchanged. Check: frames captured at 390 px of the Work heading at 250, 450, 700, 1100 and 2200 ms, and of the Experience heading at five scroll positions. Both lines reveal top to bottom with nothing cut off at the end, and there were no page errors.
- **Heading reveal options (the user found the rise hard to see):** added the comparison page `mockups/heading-reveals.html` (+ `.css`) with four options, each with Replay: A deep rise (a whole line height), B letter drop (the hero name's drop and ink), C split-flap (words flip down on a top hinge), D tile cover (a blue block opens as a quarter-circle, then lifts away). The leaning word and the sliding mark follow in all four. Check: frames at 390 px at 120–2400 ms for all four; each ends fully drawn, and there were no page errors. Awaiting the user's choice; the v3 pages still use the subtle rise.
- **Option B applied (user choice):** the v3 headings use the hero name's letter drop. The Work heading plays on load. The home section headings and the footer's closing line play on scroll, and the last letter lands near mid-screen. In the closing line, the outlined word "pieces" only drops and is not inked. Split letters are `aria-hidden` with a `.sr` copy, so screen readers read whole phrases (checked: "Where I've built", "From screen to ship", "Where I studied", "Bring the idea, I'll fit the pieces together"). The `rise` keyframes are removed. `mockups/heading-reveals.html` is kept for comparison (user request). Checks: frames at 390 px of the Work heading on load, and of the Experience, Toolkit (dark band) and closing headings while scrolling. There was no horizontal overflow on either page at 320–1440 px in light and dark, and no page errors.

### T37 ported to Next.js — 18 December 2026

- **Components:**
  - `components/site/site-menu.tsx` (new, client): the menu button and a modal `<dialog>`. Opening it moves focus to the close button. It closes on a link, on Esc, or when the window grows past 760 px.
  - `components/site/nav-links.ts` (new): one link list shared by the header nav and the menu.
  - `section-heading.tsx`: new `DropText` (letters with a running `--k`, plus a `.sr` copy) and `letterCount`. `SectionHeading` drops its lead and lead-in letters and takes `as="h1"`.
  - The footer's closing line uses `DropText`.
  - The theme switch takes `.icon-btn`. The tile readout says "Tap a tile" without a fine pointer.
- **Pages:**
  - `/work`: the "What I'm / *building*." h1 plays on load, followed by the intro and an index of all published projects (code, name, first three technologies, status, linking to `#id`). The Learning group gets a "What I / *learned*." heading in `.work-more` (provisional copy).
  - `/work/[id]`: the opening is now `.case-open` with the name dropping in on load. The old `.work-open h1` rules are gone.
- **CSS (`app/globals.css`):** menu and `.icon-btn` styles, the `.dl` letter drop for `.h2` and `.closing` on scroll and for the Work and project headings on load, the index, a wrapping board caption, and the 760 px breakpoint. The `wipe` keyframes are removed.
- **Checks (dev server on port 3000, local PostgreSQL, Chromium headless):**
  - typecheck passed, and lint passed with 0 errors (the same 3 old mockup warnings). Unit tests: 13 pass and 1 skipped.
  - No horizontal overflow on `/`, `/work` and `/work/job-vault` at 320, 390, 768, 1100 and 1440 px, in light and dark.
  - **Menu at 320 and 390 px:** it opens with focus on "Close menu", and Esc closes it and returns focus to the button. Toolkit scrolls to the section and closes the menu. Work navigates client-side to `/work` with the menu closed and the page scrollable.
  - At 768 px the full nav shows and there is no menu button. With JavaScript off, there is no menu button and Work and Contact show.
  - Readout "Tap a tile" on touch. Heading screen-reader names are whole phrases on all three pages. No page or console errors.
  - Screenshots at 390 px (menu, Work, project) and 1440 px (Work) match the mockup.
- **Not run:** `pnpm build` and the integration tests, real devices, Safari, and zoom. Not committed.
- **19 December 2026, menu close (user: it vanished abruptly):** closing now plays the opening sweep backwards. The sheet shrinks into the top-right corner over 450 ms, then the dialog closes. This applies to the close button, Esc (via the dialog's `cancel` event) and the menu links. A section link scrolls the page while it closes. With reduced motion it closes instantly, and the sheet ignores clicks while closing. Changed in `site-menu.tsx`, `app/globals.css` and the v3 mockup. Checks at 390 px (app and mockup, Chromium headless): still open at +100, +250 and +380 ms and closed afterwards, with focus back on the menu button. Esc behaves the same. Reopening starts from a clean frame. Toolkit lands at the section. In the app, Work navigates with the page scrollable. Reduced motion closes at once. typecheck and lint pass, with no page errors. Not committed.
- **20 December 2026, two fixes (user report):**
  - **Headings still appearing from the left in the Next.js site only.** The Next.js CSS build expands the two-animation shorthand `animation: drop linear backwards, ink linear backwards` into long-hand with `animation-duration: 0s, 0s`. A plain shorthand leaves it on `auto`, which a scroll timeline stretches over the range. At 0 s each letter jumped from hidden to inked when its turn came, which read as a left-to-right wipe. Fixed by stating `animation-duration: auto` on `.h2 .dl` and `.closing .dl` (also in the mockup, where it changes nothing). Check: each Experience heading letter's live animation now spans 18% of the range, as in the mockup (it was 0%). Scroll frames of Experience and the closing line at 1440 px match the mockup. No other rule in the served CSS expands to a 0 s duration. The Work heading was already correct (it is time-based).
  - **Hydration warning on reload.** The ColorZilla extension adds `cz-shortcut-listen` to `<body>` before React hydrates. `suppressHydrationWarning` is now on `<body>` (that element's attributes only). Check: with the attribute injected before hydration, the old layout logged the warning twice and the new one logs nothing.
  - typecheck and lint pass. Not committed.

### T38 resume-backed copy (20 December 2026)

- Changed in `lib/profile.ts`:
  - The role line is "Full-stack software engineer — web & mobile".
  - The intro, the Focus fact, the experience summary and the four duties are general. They say "a small team", and the frontend duty describes refining screens in code.
  - Redux and Tailwind CSS are added to Web.
  - The public email is `hello@sayantanghosh.dev`, which forwards through Cloudflare.
- The hero's "Since 2024" is replaced by "Experience: N+ years", computed by `yearsSince` from `experience.start`. The home page revalidates daily so the figure moves on its own.
- Contact notes go to `CONTACT_TO` from `.env.local`, falling back to the profile email. Resend's test sender cannot deliver to the forwarding address.
- A Résumé link in the header and phone menu appears once `profile.resume` names a file in `public/`. It is empty for now: the user will add a résumé with personal projects only.
- The v3 mockups use the new email.
- Left out by the user's decision:
  - Employer projects and production figures.
  - WebSockets and JWT/RBAC (they are resume keywords).
  - AI-tool names.
  - The phone number.
- Checks: typecheck; lint (0 errors, 3 old mockup warnings); unit tests 14 pass, 1 skipped, including the new `yearsSince` test. A curl of `/` shows the new role line, "2+ years", the new email (the old one is gone), Tailwind CSS and "small team", and no Résumé link. `/work` returns 200.
- Not run: browser layout check, build, integration tests.
- Open:
  - How to show tools at a beginner level (AWS, Kubernetes, React Native).
  - The experience rail's year ticks are fixed at 2026.
- Follow-up from the user:
  - Role reads "Software Engineer, Weloin Global" (the title is not team lead), and the Team fact reads "Leading a small team at Weloin".
  - The leadership duty says the user guides juniors on approach and decisions.
  - The frontend duty drops the SSR, sign-in and SEO line, and the backend duty adds performance work and load testing.
  - No colons in the copy.
  - Checks: typecheck, and a curl of `/` shows the new text.
- 21 December 2026:
  - Role is "Software Engineer, Weloin".
  - The About statement and "How I work" are rewritten: full-stack, a small team, first screen to release, and the flow worked out in code.
  - The toolkit drops React Native and adds Kubernetes. "Testing Library" now reads "React Testing Library".
  - AWS stays off.
  - Checks: typecheck; unit tests pass; a curl of `/` shows the new text and no React Native.
- 21 December 2026, email:
  - The user verified `sayantanghosh.dev` in Resend, using Auto configure through Cloudflare.
  - The form now sends from `notes@sayantanghosh.dev` to `profile.email` (hello@). `CONTACT_TO` is removed.
  - README and RISKS are updated, and `EMAIL_SETUP.md` explains the setup.
  - Checks: typecheck; unit tests (14 pass).
  - Open: `RESEND_API_KEY` is not in `.env.local` yet, so a live send has not run.
- 21 December 2026, later:
  - The sender is renamed to `portfolio@sayantanghosh.dev`.
  - The user added `RESEND_API_KEY` and a DMARC record (`p=none`), and `EMAIL_SETUP.md` explains both.
  - The Experience intro now reads "Day to day, the job is turning ideas into releases people can rely on." (option C).
- 21 December 2026, release blockers:
  - The user confirmed a live note arrived. T36 is done.
  - The public lookup (1.1.1.1 and 8.8.8.8) returns `_dmarc` "v=DMARC1; p=none". The Resend insight predates the record.
  - The security review is recorded in RISKS.md as blockers, tracked as T39: the admin sign-in limit and the contact form are critical, and Work page flooding is medium.
  - The out-of-date "no hamburger menu" risk is replaced by the Experience rail ticks.
- 22 December 2026, page-change scroll fix:
  - Since Next.js 16 no longer turns off CSS smooth scrolling during navigation, a page change left the window scrolled down (scrollY about 1,800–2,100 px at 1440 and 390 px wide). `data-scroll-behavior="smooth"` on `<html>` restores the jump to the top.
  - Checks: home to Work and Work to home both land at scrollY 0 at 1440 and 390 px. Section links still scroll smoothly. Typecheck passes.
  - Known, not caused by this change: going back to home from Work restores about 1,346 px instead of the earlier position (dev server, Chromium).
- 23 December 2026, T40 admin restyle:
  - The admin uses the site's header, fonts, buttons and underlined fields, with ink as the accent. It has an "Admin" tag by the logo, follows the light/dark theme switch, and uses red only for delete and errors.
  - The project list reads like the Work index, and the editor groups fields into sections. The editor's save bar stays at the bottom of the window. Behaviour is unchanged.
  - The shared header is `components/admin/admin-header.tsx`.
  - Checks:
    - Screenshots at 1440 light, 390 light and 1440 dark, with no horizontal overflow.
    - A wrong password shows the error. Sign in works. Save & publish returns "Project saved". Delete asks for confirmation, and cancel keeps the row.
    - No console errors without the screenshot tool. Playwright's caret hiding causes a hydration warning on the password field only while screenshotting.
    - Typecheck, lint (3 old warnings), unit tests 14 pass.
- 23 December 2026, T42 search and sharing metadata:
  - `lib/seo.ts` builds the metadata for home, Work and project pages. Project pages had lost the share image, and Work was shared with the home page's title.
  - `public/og.png` replaces the Signal Bench image from `app/opengraph-image.tsx`. Its source is `mockups/og-image.html`.
  - Checks: production build of a scratch copy without the admin and API (T40/T41 were mid-edit), with `SITE_URL=https://sayantanghosh.dev`. Home, Work, a project page, a 404, the sitemap and robots all return the expected tags and addresses. Unit tests 15 pass, 1 skipped.
  - Not run: a build of the full repository, page speed, and external share or structured-data validators (they need a live site).
  - At launch: set `SITE_URL` before building, redirect `www`, and submit the sitemap in Google Search Console.
- 23 December 2026, T40/T41 (the user asked for a real dashboard with no server rendering, the private API, rate limits, Turnstile, and a faster Work page):
  - **Admin:** rebuilt as a dashboard with a sidebar (Content: Projects; Site: View site; theme toggle; Log out), a top bar with breadcrumbs, a projects table with Total/Published/Drafts stats, and an editor with section cards and a Publishing side panel. It has its own neutral black/white design, separate from the site, and a phone drawer.
    - Admin pages are static shells. Sign-in state and data come from `/api/admin` in the browser. The server actions (`app/admin/actions.ts`) are removed.
  - **API:**
    - Routes: `/api/admin/session` (sign in, sign out, check) and `/api/admin/projects[/id]` (GET, POST, PUT, PATCH publish/unpublish/up/down, DELETE). They accept the session cookie (same origin only for changes) or `Authorization: Bearer $ADMIN_API_TOKEN`.
    - A random token was added to `.env.local`; it was never printed.
  - **Limits:**
    - A `rate_limits` table replaces `admin_login_limit` (dropped by `pnpm db:setup`).
    - Sign-in allows 10 tries per address per 15 minutes, cleared on success. The contact form allows 5 per address per 10 minutes; if the database is down, notes still go out.
  - **Turnstile:**
    - The contact form shows an explicit widget, interaction-only, re-rendered after page changes and reset after each answer. `lib/turnstile.ts` checks the token, and production refuses notes without `TURNSTILE_SECRET_KEY`.
    - Cloudflare's always-pass test keys were added to `.env.local` for development.
  - **Speed:** `/work`, `/work/[id]` and `/sitemap.xml` are static and refreshed with `revalidatePath` on every admin change.
    - Measured on the local production server: about 1 ms to first byte, served from cache.
    - Production was slow because each Work visit queried Prisma Postgres.
  - **Checks:**
    - Typecheck, lint (0 errors, 3 old warnings), unit tests 15 pass (new Turnstile and limit tests), and `pnpm build`. All admin routes are static; only `/api/admin/*` is dynamic.
    - `pnpm test:integration` against `next start -p 3001` passes. It covers API auth (none, tampered, wrong token), validation, drafts returning 404, the publish/rename/unpublish refresh on static pages, the sitemap, a stale-revision 409, an invalid action, move up, a cross-site cookie request refused, the bearer token list and unpublish, delete, logout, and per-address sign-in limits (11th try 429, another address still 401).
    - Screenshots of sign-in, list and editor at 1440 light/dark and 390, plus the phone drawer, with no overflow and no page errors.
    - Turnstile fills a token on the home page and again after moving to Work.
  - **Deploy steps:** run `pnpm db:setup` against production (new table), and set `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and, optionally, `ADMIN_API_TOKEN` on Vercel.
  - **Not run:** a real contact send through Turnstile (it would email the user), a real device, Firefox.
- 26 December 2026, T43 Experience options (mockup only):
  - `mockups/experience-compare.html` shows the current section and four options: a release path, a connected line through the duties, an assembled figure, and rising steps. The dates in rising steps are placeholders.
  - Checks: Chromium at 1360 and 390 px, no horizontal overflow or page errors in the four options; synced scrolling and the dark theme work on the comparison page.
  - Not run: Firefox, Safari, a real phone, reduced motion.
- 26 December 2026, T43 built:
  - `components/home/experience.tsx` has the new labels. All four show on phones, where the middle two used to be hidden. The year-tick risk is removed from RISKS.md.
  - Checks: Chromium at 1360, 390 and 320 px (dark, reduced motion), with no overflow, overlapping labels or page errors. Typecheck; lint (0 errors); unit tests 15 pass, 1 skipped.
  - Not run: production build, Firefox, Safari, a real phone.
- 26 December 2026, live release of T39–T43:
  - Ran `db:setup --seed` against production (adds `rate_limits`, drops `admin_login_limit`, adds HuntLane as a draft), pushed `master`, and published HuntLane through the admin API. Production secrets for terminal use are in the ignored `.env.deploy`.
  - Checks on the live site: the public pages return 200, the API returns 401 without a token, project content matches the local record, `/work` and `/work/job-vault` show HuntLane, `www` redirects, and the real Turnstile site key loads.
  - Found: `/sitemap.xml` did not refresh after publishing, although it does under a local `next start`. It now also refreshes hourly.
  - Not run: a real note through the live form. Headless Chromium got no Turnstile token, so this needs a normal browser.
- 27 December 2026, T44 project web addresses:
  - `slug` is a project field, stored with the content; records without one still use their ID. A unique index (`projects_slug`) rejects duplicates. Work links, the Work page anchors, metadata and the sitemap use the slug.
  - There is no redirect from old addresses. One from the ID was tried, but Next.js 16.4.6 sent the `Location` header twice on the first, uncached visit, which broke the integration test's client.
  - Checks: typecheck, lint (0 errors), unit tests 16 pass, build, and the integration test (now covering addresses). In Chromium, the editor shows an error for a bad address and saves `hunt-lane` locally.
  - Deploy steps: run `pnpm db:setup` against production, push, then set HuntLane's web address to `hunt-lane`.
- 28 December 2026, T44 released: the unique index is on the production database, `master` is deployed, and HuntLane's live address is `/work/hunt-lane` (200; `/work/job-vault` is 404). The Work link and canonical URL match. `revalidatePath` still does not refresh the sitemap on Vercel at once, so it follows on its hourly refresh.
- 28 December 2026, live contact form: two real notes passed Turnstile and the rate limit but failed at sending. `RESEND_API_KEY` had been left off the Vercel setup list; the user has now added it. Still to confirm: a real note arriving after the redeploy.
- 28 December 2026, contact form after sending: the thank-you leaves after three seconds, and Turnstile is asked again only when the visitor starts another note, not right after the first. Checks: Chromium at 1360 and 390 px (reduced motion) with Cloudflare's always-visible test key, two notes in a row; errors stay on screen. Typecheck, lint (0 errors), unit tests 16 pass.
- 28 December 2026, lost note: a live note showed the thank-you but never arrived, and the live rate-limit counter had not moved, so it stopped at the honeypot. Browser autofill can fill a hidden "Company" field (inferred; not reproduced). The honeypot is removed, since Turnstile covers bots and every refusal is now visible to the sender. Still to confirm after the deploy: a live note reaching the inbox.

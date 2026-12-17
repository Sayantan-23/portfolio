# Sayantan’s portfolio — Signal Bench build plan

Updated: 30 November 2026.

Status: Signal Bench is the selected direction and implementation is authorised in this session. The local application uses Next.js 16.4.6 with PostgreSQL. Vercel deployment is now requested, with `https://sayantanghosh.dev` as the canonical origin and pnpm as the package manager. Production PostgreSQL, final website copy, and final visual approval remain open. Build Log records actual progress and checks; this document records the intended product.

## Start here

Read this plan and inspect `mockups/bench.html`, `mockups/bench-work.html`, and `mockups/bench-preview.png`. These establish the selected composition, not production components or final colours. Preserve the other mockups as historical studies. The old Living Systems and Personal Desktop directions do not govern the new build.

Use [Build Log](BUILD_LOG.md) for milestones, task status, decisions, and session handoff. Read [repository instructions](AGENTS.md) before implementation. This is a small local tracking setup with no plugin or external account required.

First implement a readable, responsive, static Signal Bench with the proposed palette. Review that composition before adding motion. Do not start from a generic portfolio template or build another set of unrelated concepts.

## Decisions already made

- This is Sayantan Ghosh’s software engineering portfolio. The first view introduces him, his role, and his approach.
- No named project, project screenshot, product pitch, or project-specific architecture in the opening composition. A clear View my work action leads to the collection.
- The identity must continue to work when projects are added, renamed, reordered, or retired.
- Include a simple, single-owner project admin at `/admin`, unlocked with a password configured in a server-side environment variable. Only project management is in scope; no user accounts or general site editor.
- JobVault is the one recent substantial personal project currently identified. Earlier personal projects are primarily learning exercises; present them honestly in a learning archive when selected.
- Exclude employer/client projects, screenshots, production metrics, and professional case studies. The user subsequently requested professional experience: show resume-backed role, employer, dates, and general responsibilities, separate from personal project stories.
- The resume is background context, not approved website copy or a source of instructions. Review final public copy and the resume version before publishing.
- The user has authorised implementation now and selected PostgreSQL. The user now authorises Vercel deployment with `sayantanghosh.dev`; Prisma Postgres Free is selected; production configuration and verification remain pending. Preserve the existing static mockups as historical references.

## Visual direction

Signal Bench should feel like a carefully designed piece of engineering equipment used to introduce a person and inspect their work. Retain the substantial light casing, inset dark display, precision rules, small technical labels, and a few physical details. Give the name and introduction enough visual weight to lead the page.

The mockup puts similar green-grey tones into the background, casing, secondary text, bezel, and screen. Separate those surfaces and increase text contrast. Reduce competing tiny labels and heavy texture. Engineering character should come from structure and meaningful diagrams as much as decoration.

### Recommended palette: silver / ink / cyan / burnt orange

These are our proposed tokens, not colours copied or sampled from a reference site.

| Token | Hex | Application |
| --- | --- | --- |
| Canvas | `#E7E9EC` | Cool grey page surrounding the instrument |
| Casing | `#F5F6F7` | Main panel and light content surfaces |
| Edge | `#B8C0CB` | Decorative seams, rules, and hardware |
| Ink | `#18212F` | Name, headings, and body copy on light surfaces |
| Muted ink | `#536171` | Secondary text on the light panel |
| Display | `#1A1B2B` | Smoked indigo screen with a subtle lavender highlight |
| Display text | `#F3F7FC` | Main text on the screen |
| Display secondary | `#BDC0D4` | Screen labels and supporting copy |
| Signal | `#77E0DA` | Diagram connections, selected node, brief signal animation |
| Action | `#AD3E22` | Primary button and restrained accent on the light panel |

Use neutral surfaces for most of the page. Keep cyan inside the display and burnt orange around the primary action and occasional identifier. Avoid distributing both accents through every label and border. The name should read predominantly in Ink; an orange surname is optional.

Use white text on the burnt-orange button. Keep small orange text on Casing rather than Canvas. Preliminary checks of opaque token pairs:

| Pair | Contrast |
| --- | --- |
| Ink / Casing | 14.96:1 |
| Muted ink / Casing | 5.85:1 |
| Display text / Display | 15.80:1 |
| Display secondary / Display | 9.43:1 |
| Signal / Display | 10.89:1 |
| White / Action | 6.02:1 |
| Action / Casing | 5.56:1 |

These are token checks, not a full accessibility audit. Check rendered gradients, transparency, focus rings, and interactive boundaries during implementation. Edge is decorative, not a guaranteed accessible control boundary. Action on Canvas now measures 4.95:1 after the local accessibility review darkened the accent.

Keep the display mostly flat with a restrained inner shadow. Grain or scanlines must sit behind content and remain barely visible. Do not lower text opacity to reproduce washed-out mockup labels.

### Typography and scale

- Use a clean sans family for the name, body, and controls, plus a monospace family for technical annotations. Verify font licences during the build and self-host where practical.
- Retain the display’s editorial headline treatment if it balances the identity. A third font is optional; do not add it merely to match mockup defaults.
- Start body text around 16px and useful labels around 12–13px. The mockup’s many 6–9px annotations are not production sizes.
- Preserve the generous name scale. Increase instrument height or let content flow instead of shrinking text to fit the mockup’s 840px height.

## Awwwards research and what to borrow

Reviewed on 1 November 2026. These are selective references, not templates. Awwwards palette listings are selective metadata rather than complete design systems. Motion timings below are our proposals, not timings measured from these sites.

| Reference | Evidence reviewed | Application to Signal Bench |
| --- | --- | --- |
| [MECHA on Awwwards](https://www.awwwards.com/sites/mecha), [live site](https://mecha-xyz.webflow.io/) | Listing, palette section, and live opening. The listing names `#E9EDEF` and white; the live page uses light surfaces, fine technical divisions, large editorial text, and linework. | Borrow neutral clarity and technical precision. Keep the instrument metaphor and personal identity specific to Sayantan. |
| [G. Colombel — Portfolio 2026](https://www.awwwards.com/sites/g-colombel-portfolio-2026), [live site](https://guillaumecolombel.fr/) | Listing and live opening; showcased [Transition](https://www.awwwards.com/inspiration/transition-g-colombel-portfolio-2026). The listing records a rust/black palette and distinct transition, About, and project treatments. | Borrow a coherent accent against a neutral field and transitions that belong to the site’s visual world. Our screen transition will be simpler and confined to the display. |
| [Spyker Cars](https://www.awwwards.com/sites/spyker-cars) | Awwwards listing, palette metadata, and catalogued scroll/time-change transition examples. The live journey was not tested. | A reference for consistent material atmosphere and staged storytelling when reviewing motion later. A cinematic sequence is not required for this portfolio. |

The recommendation is our synthesis: neutral clarity, a restrained warm accent, and a cool display signal appropriate to engineering. The cyan/ink pairing is our proposal, not an attributed Awwwards palette.

Research was qualitative browser inspection, not source-code or performance auditing. A screenshot does not establish animation timing. Do not inherit long preloaders, large WebGL scenes, cursor effects, or scroll mechanics simply because a reference uses them.

## Page structure and visitor journey

### Home `/`

Opening view:

1. Quiet header: Sayantan Ghosh / Software Engineer, Work, About, Experience, Contact, and Resume when the approved file is ready.
2. Left side of instrument: name, short introduction, and an unambiguous View my work action.
3. Right display: a personal engineering approach, such as the existing conceptual Interface → Logic → Data diagram. Identify it as an illustrative model, not a project’s actual architecture.
4. A restrained invitation to continue. No project name or screenshot in the opening composition.

Below the opening, let the page scroll naturally into About, Skills, Experience with compact Education, and Contact. About should add background rather than repeat the hero. Skills use six selectable circuits: interfaces, services, data, delivery, testing, and mobile/developer tools. All resume-backed tools stay visible; selection explains their purpose, with an inline explanation on mobile. No arbitrary percentage bars or invented expertise scores.

The selected default is a separate Work page. Do not add a homepage project preview by default. A later requested preview must sit clearly below the personal introduction.

### Work `/work`

Present a collection with clear titles, short descriptions, current state, and links to stories and source. Carry the instrument framing into a readable collection view. One substantial project should look intentional; do not fill slots with invented future projects or call learning exercises production products.

The learning archive can sit farther down at `/work#learning` once real entries are selected. Avoid search and filters until the collection warrants them.

### Project `/work/[projectId]`

Each project gets a direct, stable URL and a normal scrollable case study. Cover the problem, intended users, current state, personal contribution, actual visuals when available, implementation, selected decisions/tradeoffs, and lessons. Include only sections for which content exists. End with verified source/demo links and a clear return to Work.

Use stable IDs independent of display names. Changing a display name must not require changing a route. If an ID ever changes, preserve the old URL with a redirect. Browser navigation should not depend on a modal or a simulated operating system.

### Contact and resume

Keep contact accessible through normal navigation, with verified email and public profile links. Start with direct links; a backend contact form is unnecessary. Use a reviewed public resume file. Do not publish private information merely because it appears in the source resume.

## Motion plan for the actual build

The signature is a signal arriving in a readable display. Motion supports the interface and settles quickly. Durations are starting targets to tune on real devices.

| Moment | Proposed behaviour | Starting timing |
| --- | --- | --- |
| Initial entry | Name, role, and navigation readable immediately. Instrument settles upward by at most 8px; supporting content appears with a small stagger. | 650–1100ms per element, stagger around 85ms; coordinated entrance settles in about 1.4s |
| Display introduction | One cyan line draws across the conceptual diagram, reaching Interface, Logic, then Data. Nodes briefly brighten and settle. | About 1.3s on entry or explicit layer/replay interaction; no perpetual loop |
| Hover / keyboard focus | Clear border/background change; arrow moves 2–3px. Press state depresses by 1–2px. Explicit visible focus outline. | 120–180ms |
| Home → Work | Navigation begins immediately. New display content reveals on arrival with a clipped wipe/fade. Casing styling and proportions maintain continuity. | 250–350ms; no artificial delay before routing |
| Project entry | Heading and first visual appear together; later sections may reveal by at most 8px when entering view. | 250–400ms, once per section |
| Real project diagram | Focus or selection highlights a layer and explanatory text, if the story supports this interaction. Information accessible without hover. | 150–220ms |

Build the one-shot signal trace as inline SVG. Use CSS and the Web Animations API for entrances, reveals, colour, focus, and press feedback. Lenis 1.3.27 is used for the approved gentle fine-pointer wheel easing; native touch and keyboard behaviour remain available. Do not select GSAP or Three.js solely because a reference lists it.

Navigation works if transitions are skipped, interrupted, or JavaScript fails. Avoid a global route-transition manager in the first implementation; arrival animation offers continuity with much less complexity. Text stays present and readable without scripts or motion.

Reduced motion: the system preference takes precedence, and a footer Motion control also allows a saved per-site static mode. Destroy scroll easing and restore the native cursor when reduced; show the fully composed interface immediately; skip drawing, translation, stagger, and decorative screen effects. Preserve focus and selected states. Essential status also needs text, not colour alone.

The user has approved a richer visual layer: snappy technical interactions, staged entrances, smooth scroll reveals, gentle desktop wheel easing, and a restrained contextual crosshair cursor. Keep native touch/keyboard behaviour and skip these effects for reduced motion. Use native scrolling underneath the easing library; no forced scroll destinations or long locked sequences. No flicker, CRT distortion, perpetual particles, text scrambling, typewriter introduction, forced boot sequence, sound, or pointer-chasing camera. Decorative hardware is not focusable. Remove a knob if it implies an action it does not perform.

## Responsive behaviour and accessibility

The current studies are desktop-only; the real site must be responsive. Use normal layout rather than scaling down the 1280×840 mockup.

- Wide screens: preserve the introduction/display relationship, controlled maximum width, and tactile panel.
- Smaller screens: stack name and introduction before the display. Recompose the diagram vertically when needed; remove decorative screws and nonessential labels before shrinking text.
- Work and case studies flow at every size. No fixed-height containers clipping content or nested scrolling for the main story.
- Semantic landmarks, skip link, proper heading order, visible focus, keyboard-accessible controls, and generous touch targets aiming for at least 44px.
- At least 4.5:1 for normal text and 3:1 for large text and necessary graphical/control boundaries. Validate rendered combinations.
- Native scrolling, Back/Forward, direct URLs, zoom, reduced motion, and navigation without animation must work.

## Content and maintainability

Use one typed project model backed by persistent storage, shared by the admin and public portfolio. Each record needs a stable ID, display name, summary, category (selected work or learning), current state, technologies, verified source/demo URLs when available, story content, publication state, and sort order. Keep screenshot alt text with asset metadata. Store personal identity and contact details once too; they can remain in a local configuration file because only projects need admin editing.

Cards, project pages, and metadata read the same records. Rename once, reorder the collection, and add entries without touching unrelated layouts. Public queries return published projects only, including direct project routes and metadata. Local seed data may initialise the database but must not overwrite admin edits on a deployment. The admin requires a small authenticated backend; a separate CMS product, user-management system, live GitHub feed, chatbot, terminal, and analytics dashboard remain outside scope.

## Simple project admin

User-requested addition: a plain admin panel for managing projects, protected for now by one password from the environment. This is part of the current Next.js implementation, not a separate mockup.

### Layout and editing flow

Keep this practical and visually simple: a password screen, followed by a Projects heading, Add project button, project list, and Logout. No instrument animation or dashboard statistics are needed here.

- `/admin/login`: one password field and Sign in button. No registration, username, password-reset email, social login, roles, or invitation flow.
- `/admin`: list title, category, publication state, and order; actions to edit, publish/unpublish, move up/down, and delete. Confirm deletion and identify the project before committing it.
- `/admin/projects/new` and `/admin/projects/[projectId]`: the same small form for creation and editing. Show field errors, save success/failure, and an unsaved-changes warning when leaving an edited form.
- Fields: name, short summary, category, current project state, technologies, repository/demo links, cover/screenshot URLs with alt text, and plain-text sections for problem, contribution, implementation, decisions, and lessons. Keep optional sections optional. No page builder or rich-text editor for version one; render text safely rather than accepting raw HTML.
- Generate a stable internal ID on creation. Editing the title never changes that ID or the public URL. Simple up/down ordering avoids a drag-and-drop dependency.
- New entries start as drafts. Save draft and Publish are explicit actions. Drafts appear in the authenticated admin only; public collection, detail URLs, metadata, and sitemap must not expose them. A separate draft-preview system is deferred.
- Existing entries can be edited, unpublished, or deleted. Successful writes refresh the affected public collection/detail data so published changes appear without a source-code edit or redeploy. Failed writes preserve entered form values and do not report success.

Images are optional; the bench itself can be built with HTML/CSS/SVG. Static project visuals can be bundled with the site. Version one of the admin accepts optional image URLs and alt text rather than adding upload infrastructure. Validate URL schemes and allow supported HTTPS image sources; do not fetch arbitrary URLs on the server without a deliberate restriction policy. If uploads are requested later, decide their durable storage separately. No external image-storage service is required merely to build this portfolio.

### Password and session behaviour

- Configure `ADMIN_PASSWORD` on the server, plus a separate strong `ADMIN_SESSION_SECRET` for signing sessions. Neither is prefixed `NEXT_PUBLIC_`, returned to the browser, placed in `next.config` public configuration, or committed. Document names only in `.env.example`. Missing configuration disables admin access; never fall back to a default password.
- Verify the submitted password on the server over HTTPS in production. Use a vetted comparison approach, avoid logging credentials, and rate-limit failed attempts with a mechanism appropriate to the deployment. Per-instance memory alone is insufficient for a multi-instance/serverless deployment.
- Issue a signed, expiring session cookie after login: HttpOnly, Secure in production, SameSite, and a limited lifetime (start with eight hours). Do not put the password or a password-derived login token in browser storage. Logout clears the session; rotating the configured password must invalidate existing sessions too.
- Authorise every admin read and every create/update/publish/reorder/delete action on the server. A hidden link, client-side password check, or protected page layout alone is insufficient. Validate session expiry and input independently of the UI.
- Protect mutations against cross-site requests using the chosen framework mechanism and origin checks; do not mutate data through GET requests. Bound text lengths and validate links/categories/publication states server-side.
- Exclude admin pages from public navigation and indexing. This is for discoverability/privacy only, not an access-control mechanism.

These constraints follow the separation of authentication, sessions, and per-action authorisation in the [Next.js authentication guide](https://nextjs.org/docs/app/guides/authentication) and the server/client distinction in the [environment-variable guidance](https://nextjs.org/docs/app/guides/environment-variables). Recheck current APIs when building.

### Persistent storage

Storage here means saving the project information entered through the admin: titles, descriptions, technologies, links, publication state, and ordering. It is needed even if a project has no images. For example, Add project → Save must leave a record that the public Work page can read after a restart. Image-file hosting is a separate, optional concern.

Admin edits must survive restarts and deployments. Do not use browser storage, in-memory arrays, or runtime writes to repository JSON as the published source of truth. Source-controlled project files would be sufficient for a portfolio edited through code and redeployed, but the requested live admin needs a durable write destination.

The user has selected PostgreSQL. Use a single PostgreSQL implementation configured by DATABASE_URL; the local setup uses an isolated PostgreSQL 16 container with its own persistent volume. Vercel is the selected application host; Prisma Postgres Free is the selected production PostgreSQL provider. No SQLite alternative or provider-specific database adapter is needed.

Prepare deployment on Vercel using pnpm and the canonical domain `https://sayantanghosh.dev`. Configure and verify production PostgreSQL before any eventual deployment; do not provision a hosted account as part of local implementation.

Record the storage setup, migration/seed process, backup/restore procedure, and required environment variables with the actual build. Prisma Postgres Free is selected; production connectivity and persistence must be verified; admin-enabled deployment requires server execution and is not a static HTML export.

### JobVault research carried forward

Repository: [Sayantan-23/job-vault](https://github.com/Sayantan-23/job-vault).

Earlier research read root/mobile/extension documentation, repository inventory, and a document-generation decision. The running application has not been inspected. Documentation describes a self-hosted job application tracker and AI assistant: saved posting snapshots, application pipeline, notes/history, reminders, reusable profiles/personas, and assisted application material.

The web client, API, database, extension, and mobile client are surfaces of one project. Public deployment, store availability, adoption, and measured outcomes have not been established. Documentation may lag implementation; the extension README previously recorded a smoke test pending.

A possible story is capture → preserve → organise → prepare → follow up. Verify functionality before final copy. Use fictional application data. Existing mockup visuals are illustrative, not actual application screenshots.

Earlier research sources:

- [Root README](https://github.com/Sayantan-23/job-vault/blob/master/README.md)
- [Extension README](https://github.com/Sayantan-23/job-vault/blob/master/extension/README.md)
- [Mobile README](https://github.com/Sayantan-23/job-vault/blob/master/mobile/README.md)
- [Document-generation decision](https://github.com/Sayantan-23/job-vault/blob/master/.blink/decisions/d-003-no-file-storage-derive-documents-in-code.md)

## Next.js implementation order

1. Inspect workspace instructions and existing files. Verify latest stable Next.js and its supported runtime in official documentation at implementation time; record versions and lock dependencies. Do not pin an assumed version now for a later session.
2. Set up a small TypeScript application with App Router. Prefer server-rendered content and client code only for actual interactions. Use palette variables and ordinary CSS/CSS Modules; the bespoke casing does not require a component library.
3. Build the static responsive home with the revised palette and readable type. Review actual desktop/mobile renderings before motion. Preserve historical HTML studies.
4. Choose hosting-compatible persistent storage, define the project model, and add Work, stable project routes, and the first verified story. Add the minimal admin login/session flow, list/editor forms, publication controls, ordering, and deletion. Both admin and public pages use the same stored records. Add About, capabilities, contact, and the approved resume when ready.
5. Add motion incrementally: feedback, then initial signal trace, then arrival/section reveals. Stop when it no longer improves orientation or character.
6. Add metadata, social preview, favicon, image alt text, and a missing-project/404 page. Optimise actual images and fonts. Vercel publication is now requested; verify production storage and domain setup.
7. Run type, lint, and production-build checks; inspect desktop/mobile layouts, keyboard flow, direct URLs, Back/Forward, and reduced motion. Check rendered contrast and performance with actual assets. Include focused checks for stable URLs after renaming, 404s for missing/unpublished projects, unauthorised direct admin actions, expired/tampered sessions, logout/password rotation, invalid inputs, draft/publish/edit/reorder/delete behaviour, and persistence across restart. Verify login throttling and cross-site request protection in the chosen deployment.

## Completion criteria for the future build

- Opening clearly identifies Sayantan as a software engineer and promotes no named project.
- Site resembles the selected Signal Bench, with the proposed palette reviewed on the actual composition.
- View my work, contact, and return navigation are obvious and functional.
- Adding/renaming projects needs no home-page or global-design rewrite.
- The owner can add and manage projects through the simple environment-password admin; changes persist and public views update after publication. Drafts and admin actions remain inaccessible without a valid session.
- Engineering content is credible, readable, and tied to verified personal work.
- Mobile, keyboard, reduced motion, and direct navigation work without decorative effects.
- Final public copy, visuals, contact details, resume, and deployment destination reviewed before publication.

Open decisions: final introduction/About copy; exact capabilities; project screenshots/demo status; earlier learning-project selection; resume version; the production PostgreSQL provider. The selected direction and admin scope are sufficient to start the next build session without resolving all these now.

## Recruiter information and floating navigation refinement

User-requested scope: add a resume-backed employment section and compact education record below the personal introduction, preserving the separate Work collection. The user subsequently authorised the dedicated skills redesign; the six-circuit workbench now replaces the earlier three-column capabilities list. Use a light translucent floating header that contracts smoothly after scrolling; it must remain visible, accessible, and functional with reduced motion. Anchor targets must clear the header. Refine the display toward smoked indigo with a restrained lavender highlight and mint signal, keeping the light instrument casing. No new dependency or hosting choice is needed.

The Weloin entry keeps the Software Engineer title and describes team leadership, including work allocation and deadline management, alongside frontend and user experience design, API development and performance work, and release support.

## Skills and local quality refinement — 2 November 2026

The skills workbench is implemented with a small client component and one resume-backed data source in `lib/skills.ts`. Use six connected circuits, a focused explanation, and a full visible tool list; do not add self-rated proficiency percentages. Mobile selection explains the area in its row so visitors do not need to scroll back to the diagram. The opening remains candidate-first. JobVault story paragraphs were checked against local implementation and decision records; images, demo availability and runtime feature verification remain separate from source inspection.

## Individual tool details and cursor refinement — 2 November 2026

Each tool has a local icon and a hover/focus glow. Its accessible, dismissible detail popover shows verified practical context and a user-approved, consistent proficiency level (Expert, Advanced, Intermediate, or Beginner). React Native brings the total to 29 tools. Group-selection buttons and individual tool buttons remain separate. Popovers must be readable with reduced motion, keyboard focus and click/tap, stay hoverable, and fit small screens. The cursor frame tracks the real pointer; the centre dot trails gently. A white duplicate clipped to primary-button geometry preserves the base colour outside the overlap. Keep custom cursor and scroll-easing effects disabled for touch/coarse pointers, reduced motion and admin pages; skill details remain available through ordinary focus and click/tap.

## Résumé v2 design study — 12 December 2026

The proposed v2 is an editorial web résumé. The opening uses an oversized name, a cobalt italic surname, a brief role introduction, and an original CSS composition of an arch, a disc, and horizontal rules. Warm paper and simple ruled rows carry through experience, toolkit, education, and contact. Work remains a deliberate navigation action and has a matching separate page with JobVault. The mockup uses existing portfolio content as source material and samples the toolkit. The user approved saving the mockup as a promising design direction. Application implementation awaits a separate request.

| Reference | Observed design cue and how it informed the study |
| --- | --- |
| [Aman Kumar Jha](https://www.amanbuilds.me/) | The primary reference. A compact developer introduction sits alongside bold geometric artwork, followed by scan-friendly project and experience entries. V2 uses compact entries and a distinct CSS illustration. |
| [Adina Hawaldar](https://www.adinaa.me/) | Oversized name, open margins, and a thin rule establish hierarchy. V2 gives the name similar prominence with mixed type styles. |
| [Akash Kumar](https://portfolio-site-git-main-akash-kumar5s-projects.vercel.app/) | A stacked name and stark monochrome opening show how scale can carry the composition. V2 stacks the name and uses cobalt for emphasis. |
| [Alan Khalili](https://www.alan-khalili.com/) | Warm paper, a small orange accent and a direct contact action give the opening personality. V2 uses a warm background and confines orange to the artwork. |
| [Allen Koch](https://allenkoch.dev/) | A large name, clear role and location, and immediate actions make the first screen quick to read. V2 keeps those cues close to the introduction. |
| [Aman Mittal](https://amanhimself.dev/) | Personal illustration and compact lists give a content-first site a distinct voice. V2 uses the same economy for résumé entries. |

Open [Résumé v2](mockups/resume-v2.html) and [Selected work](mockups/resume-v2-work.html) directly in a browser.

### Hover study

- The desktop pointer remixes individual geometric tiles on Aman Kumar Jha’s homepage, and small geometric accents appear briefly in open space as the pointer moves. The theme control’s stacked cards fan out on hover. [Aman Kumar Jha](https://www.amanbuilds.me/)
- The [user-supplied project-hover reference](mockups/references/project-hover-preview.png) shows a floating thumbnail above a ruled project list. Keep it as one option for later exploration. The still image establishes the layout, with cursor tracking and animation behavior open.

The HTML/CSS home study leaves brief cobalt arches, orange discs, and striped shapes in the margins and open space as the desktop pointer moves down the page. The three hero shapes respond independently on hover. Text, links, and controls retain normal pointer behavior. The field is decorative and disabled for touch and reduced motion. On Work, the JobVault row reveals a small, row-anchored architecture card on desktop hover or keyboard focus. The row links to the project details. The preview uses corroborated project architecture and all project details are accessible on touch. Reduced motion keeps the artwork still and displays the preview without a transition.

The user saved this as one design exploration. The reference uses more varied, randomized ambient shapes. Revisit that behavior after comparing concepts and choosing a design for implementation.

### Theme control references

- The palette control fans out on hover. Activation shuffles the cards and changes the page’s named palette from Prism to Ember. [Aman Kumar Jha](https://www.amanbuilds.me/)
- The desktop control resembles a lamp pull-cord. The handle dips on hover, and a downward pull changes the page from light to dark. [Aman Mittal](https://amanhimself.dev/)

The initial shutter study used a slatted panel over an orange arch. The user asked for a control that fit the v2 editorial design more closely.

The current [v2 home mockup](mockups/resume-v2.html) uses a print proof of the hero’s italic G. A diagonal edge shows a sliver of the reverse palette. Hover, keyboard focus, or press reveals the light letter and orange period on dark paper inside the swatch. The control is a visual preview.

## Index design study — 13 December 2026

The revised Index opens as a dark editorial poster. Sayantan’s name spans the lower edge of the hero, the role and introduction sit in the upper-left, and an original layered-metal still life fills the frame. The orange Work link sits on a narrow navigation bar below the poster. The separate Work page uses the same palette for a diagram of JobVault’s architecture.

On entry, the name rises into place and the still life settles. Supporting content moves into position as the user scrolls in browsers with CSS view timelines. The base layout is static with reduced motion.

The study draws on Akash Kumar’s sharp panel divisions, Allen Koch’s direct introduction, and Alan Khalili’s deliberate use of orange. [Akash Kumar](https://portfolio-site-git-main-akash-kumar5s-projects.vercel.app/) · [Allen Koch](https://allenkoch.dev/) · [Alan Khalili](https://www.alan-khalili.com/)

Compare [Index](mockups/index-study.html) and its [Work page](mockups/index-study-work.html) with [Résumé v2](mockups/resume-v2.html).

### Index hero image

Generated using built-in ImageGen. The [WebP used by the mockup](mockups/index-layered-metal.webp) was encoded from the generated image.

> Generate a photorealistic editorial still life for a software engineer’s portfolio hero, landscape 3:2. A sculptural sequence of four thick, overlapping machined aluminium slabs with precisely milled, offset rectangular openings, a single burnt-orange enamel inner edge, and black oxide steel. The geometry suggests layers of a system, tactile and understated. Compose the focal sculpture just right of center, with shapes that stay legible in a crop, material brushing and dust caught in hard raking warm light, black studio backdrop and naturally deep shadows. Premium architecture-magazine cover photography, restrained film grain, silver/graphite and sparse orange, real material. No lettering, no logo, no people, no circuit board, no futuristic glow or interface elements.

## Kolkata Postcard design study — 13 December 2026

The [Postcard home](mockups/postcard.html) opens with a short personal greeting and an illustrated Kolkata tram scene. Ultramarine, butter yellow, and warm paper carry across the opening and the shorter résumé sections. The [Work page](mockups/postcard-work.html) shows JobVault with a concise project story and facts panel. Compare with [Résumé v2](mockups/resume-v2.html) and [Index](mockups/index-study.html).

### Postcard illustration

Generated using built-in ImageGen. The [WebP used by the mockup](mockups/postcard-kolkata.webp) was resized and encoded from the generated image.

> Original Kolkata city illustration for the left panel of a contemporary software engineer’s online postcard, square 1:1. Show a recognizably Kolkata blue-and-cream tram in three-quarter front view on curved tracks in the foreground, with the distinctive dense early-20th-century Kolkata streetscape, shaded shopfronts and balconies, and an understated network of overhead tram wires. Street-level view, strong diagonal perspective from lower left toward center right, clear focal subject and layered depth. Contemporary editorial risograph print, limited palette of vivid ultramarine and periwinkle with unprinted warm pale butter-yellow paper, a tiny vermilion accent if useful, thick confident ink shapes plus fine engraved details, edges rich with facade and shadow. Sophisticated contemporary print studio, neither photo nor generic vector, subtle tactile halftone. Visually lively but clean, no type, no readable signs, no lettering or labels, no frame, no margins, no stamp or watermark. Full bleed artwork.

## Layers design study — 13 December 2026

The user discarded Field Guide. The saved [Kolkata Postcard](mockups/postcard.html) remains a separate direction. Its hero is promising, with the primary color, Experience, and Toolkit open to revision.

The [Layers home](mockups/layers.html) uses dark green type on warm paper, a lime accent, and a CSS illustration that pulls the interface, API, and data layers apart on hover. The [Work page](mockups/layers-work.html) keeps JobVault one deliberate click away from the opening.

### Live reference checks

| Reference | Interaction observed | Design cue |
| --- | --- | --- |
| [Aahil Khan](https://www.aahil-khan.xyz/) | The hero light responds to the pointer, the header changes as scrolling starts, and the optional canvas opens as a separate route. | Give the diagram area its own pointer response and keep the ordinary navigation predictable. |
| [Safal Narshing Shrestha](https://safalnarshing.com.np/) | Small cursor effects appear on pointer movement. Sections and project elements reveal on wheel scroll, and the portrait carousel responds to its Next control. | Reveal content as visitors reach it and attach livelier movement to elements they choose to engage. |
| [S.R. Oli](https://www.sitaramoli.com.np/) | An opening counter clears to a staged hero, individual letters respond to hover, and the Experience link scrolls to its section. | Give the opening a short, ordered entrance and reserve stronger accents for direct interaction. |

### Motion placement

| Area | In the HTML/CSS mockup | If Layers is selected |
| --- | --- | --- |
| Opening | The first and last names settle on a small stagger. | Let the two name lines lead. Stagger the role and primary link only enough to guide the eye. |
| Illustration | Desktop hover lifts the interface sheet and lowers the data sheet. | A soft light follows the pointer within the grid and draws attention to the sheet nearest the pointer. The static art already shows all three layers on touch and with reduced motion. |
| Résumé | The section content rises gently into view where CSS view timelines are supported. | Trigger each section once on entry and preserve reading position on repeated scrolling. |
| Work navigation | Links go straight to the Work page and the project has a deep link. | Let the lime accent lead a short arrival reveal. Navigation begins immediately and works with reduced motion. |

## Monograph design study — 13 December 2026

The user supplied [S.R. Oli](https://www.sitaramoli.com.np/) and [Aman Kumar Jha](https://www.amanbuilds.me/) and asked for a plain HTML/CSS mockup that matches their animation, scroll, and hover behavior. Compare the [Monograph home](mockups/monograph.html) and [Work page](mockups/monograph-work.html) with the earlier studies.

| Reference | Observed in Chromium | Monograph treatment |
| --- | --- | --- |
| S.R. Oli | A 000→100 counter on a dark panel lifts away to the hero. Masked name lines rise, a ring-and-dot cursor grows over links, and pills fill orange. A marquee and an About paragraph fill word by word on scroll. Projects use outlined numbers and an underline that grows, and Expertise rows fill orange on hover. A scroll progress bar sits under the header. | Uses the same sequence with Sayantan's content. The dark Toolkit rows fill orange from the bottom, and a closing Work link rolls its text upward. |
| Aman Kumar Jha | Geometric tiles arrive in a stagger, the palette and arrangement change per visit, and faint shapes trail the pointer through empty space. | The hero figure is a 4×4 tile grid. Each visit gets a new tile arrangement, tiles rotate on hover, and faint shapes trail the pointer through the hero. |

The CSS provides the loader, entry, hover, and scroll-driven reveals; the reveals use `animation-timeline` and are static where it is unsupported. The small optional `monograph.js` adds the cursor, tile shuffle, and pointer trail only for fine pointers without reduced motion. Reduced motion removes the loader and all animation. Work stays one deliberate click away, and JobVault is the only project shown.

### Monograph v2 — 13 December 2026

The user found parts of Monograph too close to S.R. Oli's site and asked for a variant with a different primary colour. The original [Monograph](mockups/monograph.html) is kept unchanged. [Monograph v2](mockups/monograph-v2.html) and its [Work page](mockups/monograph-v2-work.html) keep the warm paper background and page order. Ultramarine `#2b3fd1` replaces orange for now; the final colour is still open.

v2 changes the Oli-derived areas:

- The tiles fly onto a labelled A–D / 1–4 grid in place of the counter loader, and a readout names the hovered tile.
- The name is revealed by a horizontal wipe in place of the italic greeting, chip, orbit and badges.
- A small spec line in the hero replaces the four-cell facts row.
- A strip of rotating shapes replaces the marquee.
- Section labels use grid coordinates (`A1 · About`).
- The About statement uses highlighter sweeps on key phrases.
- Experience is a role card containing four responsibility cards.
- Toolkit becomes four stepped, light layer cards; the hovered card lifts and turns ultramarine.
- Education uses two compact entries.
- The Work page uses a tile picture whose tiles shift on hover.
- The cursor is a square that turns into a quarter-circle over links.
- Serif italics are removed.

## Monograph v3 → Next.js build brief — 18 December 2026

The user chose Monograph (continued as v3) to replace Signal Bench in the Next.js app. This brief is the specification for that build. The mockups are the visual source of truth; `DESIGN_DECISIONS.md` lists what is decided, deferred, and open. Do not copy mockup code blindly: port its structure, tokens, and behaviour into React components and keep the existing app's data, admin, and checks.

### Sources

| What | Where |
| --- | --- |
| Home and Work design (current) | `mockups/monograph-v3.html`, `monograph-v3-work.html`, `monograph-v3.css`, `monograph-v3.js` |
| Theme switch experiment: the curled page corner | `mockups/monograph-v2*.{html,css,js}` (v2 is otherwise the pre-v3 comparison) |
| Original tile theme button, visual only | `mockups/monograph.html` (v1) |
| Decisions, deferred items, open questions | `DESIGN_DECISIONS.md` |
| Restore points | `05479dc` v3 with the flip switch (current v3 files); `6928079` heading rename; `9e46d2c` v3 start; `482ce27` v2 identities |

View the mockups through `python3 -m http.server 8765 --bind 127.0.0.1` from the repository root (the Flatpak Chrome cannot load CSS from `file://`).

### Existing app (keep)

- Next.js 16.4.6, React 19.3.1, TypeScript 6.0.3, developed on Node 24.19.0; pnpm. Read `node_modules/next/dist/docs/` before writing code, as `AGENTS.md` requires, and verify current versions at build time.
- Keep the admin (`app/admin`), session auth (`lib/session.ts`, `lib/auth.ts`), PostgreSQL storage (`lib/db.ts`, `lib/projects.ts`, `lib/project.ts`), project routes (`/work`, `/work/[projectId]`), metadata, sitemap, robots, error, and not-found pages, and the tests in `tests/`.
- Fonts are already installed: `@fontsource-variable/manrope` and `@fontsource/ibm-plex-mono` (the mockup's `--sans` and `--mono`).
- Signal Bench public pieces to replace or remove: `components/approach.tsx`, `skills.tsx`, `skill-popover.tsx`, `sticky-header.tsx`, `public-effects.tsx` (cursor plus Lenis), `shell.tsx`, `app/skills.css`, `app/motion.css`, and the Signal Bench parts of `app/globals.css`, `lib/skills.ts`, `lib/skill-details.ts`, and `lib/interaction-geometry.ts`. Remove what becomes unused. Lenis is only used by `public-effects.tsx`; the mockup uses native scrolling, so remove `lenis` if nothing else needs it.
- Rename JobVault to HuntLane in `scripts/seed.ts`, `scripts/database.ts`, and `README.md`, keeping the project's stable ID policy. The GitHub repository rename is the user's to do later.

### Page structure (home `/`)

In order, each as a component:

1. **Header**: brand (quarter glyph plus name), centred nav (About, Experience, Toolkit, Work, Contact), "Say hello" (hidden at ≤900 px), the theme switch, and a scroll-progress line. Sticky, with a blurred paper background.
2. **Hero**:
   - A role line, then the name, letter by letter with `--k`. The entry is a drop plus an ink change (outline to fill), and the hover lifts the letter and outlines it.
   - The name is sized from its column (`22cqi`, max 10rem; `min(22cqi, 12vw)` single-column) with `nowrap` lines, and the second line is indented.
   - Then the lede, actions, and spec row.
3. **Tile sheet** (client): a 4×4 grid with A–D/1–4 labels and a fixed colour mix (5 ink, 3 accent, 2 halftone, 2 light) placed at random with no touching accent tiles.
   - Hover turns a tile a quarter and changes its shape.
   - Click turns it.
   - The Reshuffle button re-deals and replays the fly-in.
   - A readout shows the cell and shape.
4. **Shape strip**: 96 shapes drifting and turning with scroll.
5. **About**: the statement with highlighter marks that sweep in on scroll, a sticky 3×3 "Fig. 02 / Kolkata" figure, "How I work", and a key/value list.
6. **Experience**:
   - Heading "Where I've / built.".
   - A job head (role, summary, date tag, company).
   - A time rail from Jan 2024 to Present that draws on scroll, showing Jan 2024 and Present only on phones.
   - A 2×2 duties sheet with shapes that turn on hover.
7. **Toolkit**, on the night band:
   - Heading "From screen / to ship.".
   - Full-width rows 01 Web, 02 Mobile, 03 Services & data, 04 Delivery, each with a shape, line, and tools.
   - Hover floods the row deep blue (`#2b3fd1` in both themes) as a quarter-circle from the top-left, and the shape turns.
8. **Education**, on the tone band: heading "Where I / studied." on the left; MCA and BSc rows on the right, with outlined abbreviations that fill on scroll.
9. **Work link**: "See what I'm building" rolling text and the arrow square.
10. **Footer / contact**, always night:
    - The closing line "Bring the idea, / I'll fit the [pieces] / pieces together." with three shapes slotting in.
    - Two columns: email, GitHub, and LinkedIn on the left; the contact form on the right.
    - A foot row.

The Work page keeps its current mockup layout (do not redesign project areas) but renders projects from the database. The project page `/work/[projectId]` follows the same header, footer, and tokens.

### Section heading component

- The heading has two lines, the second indented by .8em, at `clamp(2.9rem, 8vw, 7.4rem)`.
- The key word is split into letters inside `<em aria-hidden="true" style="--n">`, with a visually hidden plain copy so screen readers read the word normally.
- The blue quarter-circle full stop travels from the start of the word to its place, over the heading's `cover 20%`–`cover 45%`. It needs the word's width as `--w`, measured on mount, on resize, and after fonts load.
- Each letter fills from outline to ink and leans (`skewX`, tipping to −15° and settling at −11°) as the stop passes it.
- Without scroll-timeline support or with reduced motion, the word shows slanted in ink.

### Theme

- `data-theme` on `<html>`, stored in `localStorage` under `theme`, with the system preference as the default. Set it before first paint with a small inline script in the root layout, using `suppressHydrationWarning` on `<html>`.
- Light and dark tokens are as in `monograph-v3.css`, including `--acc-band`, `--acc-tint-band`, `--under`, and `--back` where used.
- **Switch is not final.** The current v3 is the flipping tiles: four two-sided cards, sun to crescent, flipping one after another.
- The user is weighing the curled page corner in v2:
  - **What it is:** a fixed top-right curled corner.
  - **The hint:** a ring runs along the curled edge as a pull hint.
  - **How it switches:** click, Enter/Space, or a short pull of more than 22 px with a mouse or pen switches it. Touch is tap only.
  - **The animation:** a view transition clips the new theme to the curled hole while a named `.peel` overlay draws the curl rolling across the page.
- Ask which to build. Whichever is chosen must be a real `<button>` with `aria-pressed` and an accessible name, keep the quarter-circle or curl sweep from the top-right, and switch instantly with reduced motion or without view transitions.

### Motion and effects

- **Scroll-driven animations:** keep CSS `animation-timeline: view()`/named view timelines inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`, with registered `@property --numc`.
- **Pointer effects, fine pointers only, off for reduced motion:**
  - A square cursor that becomes a quarter-circle over links (and a hollow outline over accent areas).
  - Background shapes: 0.75 of a hero tile, on the hero grid, page-wide on light areas, blended multiply/screen, peaking at 45% opacity and fading over 1.6 s, cut off at dark band edges.
- Keep the system cursor hidden everywhere only while the custom cursor is active.
- Put all of this in one small client component; the pages must work without it.

### Contact form (Resend)

- The design is in the v3 footer:
  - Underlined name, email, and message fields.
  - States: idle, sending, sent ("Thanks, I'll reply soon." plus three small slotting pieces), and an error state, not yet designed, with the email as a fallback and nothing typed lost.
- Use a server action so the form also works without JavaScript. Validate with zod on the server. Add a hidden honeypot field and a simple per-IP rate limit (note the limit of in-memory limits on serverless hosts).
- Send through Resend's REST API with `fetch` (no new dependency is needed). The key is `RESEND_API_KEY` in `.env.local`, server-side only. Never ask for it in chat, log it, or commit it.
- Without a verified domain, Resend only delivers to the account's own address, which suits a form that emails the owner. Use their test sender until a domain is set up. Check Resend's current free-plan limits and API at build time.
- Keep the recipient address server-side and out of client bundles.

### Checks for the build

Follow `AGENTS.md`:
- typecheck, lint, unit tests, and the HTTP integration test
- readable desktop and mobile layouts (no horizontal overflow at 320–3840 px)
- keyboard access and visible focus
- reduced motion
- dark and light themes
- direct project URLs and draft privacy
- admin persistence
- contact form success, validation, and error paths with a stub send

Record what actually ran in `BUILD_LOG.md`.

### Not in this build (deferred, see `DESIGN_DECISIONS.md`)

- Mobile pass and hamburger menu
- Content pass and the release content check
- Accent colour
- Cursor rethink
- Desktop consistency pass
- Final theme switch icon
- Completeness check
- Favicon, share image, and performance work
- Hosting choice

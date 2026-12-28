# Design decisions

This file records what has been decided and what has been deferred, so decisions survive a change of session. The full specification is in [PORTFOLIO_PLAN.md](PORTFOLIO_PLAN.md), and work done and the checks that ran are in [BUILD_LOG.md](BUILD_LOG.md). Update this file whenever a decision is made, changed, or dropped.

Last updated: 18 December 2026 (the Next.js build uses the v3 flipping-tile theme switch; HuntLane rename done in seed and README).

## Current direction

- **Monograph v3** is the design under active work: `mockups/monograph-v3.html`, `monograph-v3-work.html`, `monograph-v3.css`, `monograph-v3.js`. It started as an exact copy of v2 (commit `482ce27`). v2 stays unchanged as the side-by-side comparison point. View it through a local server (`python3 -m http.server 8765 --bind 127.0.0.1` from the repo root), because the Flatpak Chrome sandbox does not load CSS from directly opened files.
- **Monograph (v2, now continued as v3) is the chosen direction** and will replace the current site design (Signal Bench), as decided on 16 December 2026. `AGENTS.md` is updated.
- Earlier studies are kept for comparison and must not be deleted: Monograph (v1), Postcard, Layers, Index, Résumé v2, Form, Bench.
- Restore points: commit `482ce27` is v2 with section identities (v3's starting point). Commit `a8e0d6b` is Monograph v2 before the grid-balance and numbered-row changes. Return to it if the user asks for the earlier design.

## Decided

### Look

- Keep the warm paper background (`#f4f2ed`) and near-black ink.
- No orange accent, because it was too close to sitaramoli.com.np. Ultramarine `#2b3fd1` is provisional (see Open).
- Visual language: square tiles cut into quarter-circles, arches, rings, dots, and halftone. Labels in IBM Plex Mono; everything else in Manrope. No serif.
- Original Monograph (v1) is kept unchanged as a reference.

### Hero

- The opening introduces Sayantan as a software engineer, with no named project in the first view (plan rule).
- Name entry is the hover in reverse: each letter appears lifted, tilted, and outlined, then drops into place while it fills (about 2 s, staggered by 65 ms). The user accepted this "for now".
- Name hover (from v1): the letter lifts, tilts, and turns into an outline. Overlapping strokes are fixed with `paint-order: stroke fill`.
- Right-hand tile grid stays, as artwork the visitor can play with:
  - Fixed colour mix (5 ink, 3 accent, 2 halftone, 2 light) in random places, with no two accent tiles touching.
  - Clicking a tile turns it a quarter. A Reshuffle button rebuilds the grid. The readout shows the coordinate and shape name.
  - The "grid as a page map" idea is dropped (12 tiles do not map onto 6 sections).

### Interaction

- Custom square cursor that becomes a quarter-circle over clickable things. Over accent-coloured areas it is a hollow outline in the paper colour. Amber was rejected because it is off-palette. **The user is still not satisfied with the cursor**; revisit later.
- Light/dark theme switch, icon only, no visible text. v3 (18 December 2026, final for now): flipping tiles, four two-sided cards that show a sun (disc with square corner rays) and flip one after another, like a split-flap board, to show a crescent moon. Chosen because the original tiles (a disc that turns into a four-point star, still in v2) did not read as a theme switch. Also tried: a sunset in a tile and an eclipse from the corner. The user does not like the flip much more than the original, so revisit it later (see Deferred). **The Next.js build uses the flipping tiles** (chosen by the user on 18 December 2026, when asked at the start of T36). Also tried (18 December 2026, the user's idea): a curled page corner fixed at the top-right that peels the page back to the other theme by click, keyboard, or a short pull, with a small ring running along the curled edge as a pull hint. It did not work for the user in v3, so v3 keeps the flip and the corner lives in v2 for a later decision. v1 shows the original tile button as a visual only. The theme sweeps in as a quarter-circle from the top right. The choice is saved, and the default follows the system. Light and dark only; no extra colour themes.
- Header: brand on the left, nav centred, theme switch and "Say hello" on the right.

### Sections

- Shape strip under the hero: kept. It drifts sideways and the shapes turn as you scroll. The user may ask to tone this down.
- Each section gets one signature effect, used only there (decided 16 December 2026, after the shared row style made the sections look alike):
  - About: highlighter sweep on key phrases.
  - Experience: a rail labelled Idea, Screen, API, Release that grows on scroll (26 December 2026; it replaced a line of years, which only showed time passing), with the responsibilities as a 2×2 grid of shape tiles.
  - Toolkit: an exploded stack of sheets with a diagonal offset that pull apart on scroll, filling blue on hover.
  - Education: large outlined MCA / BSc that fill with ink on scroll. Only this section uses the outlined numbers.
  - Work link: rolling text. Contact: the large closing line.
- Section codes (A1–A4, B1–B2) are removed. Labels are now a shape icon plus the section name.
- Footer: full height, always dark, with a large stepped closing line ("Bring the idea, / I'll fit the ◣●◤ / pieces together."), the email, and GitHub/LinkedIn rows. The wording is provisional.

### Contact form

- Email service: **Resend**. The user has an API key.
- The form is built in the Next.js app, not in the mockups, because sending must happen on the server.
- The key goes in `.env.local` as `RESEND_API_KEY`, never in chat or committed files.
- Until a domain is verified, Resend sends only from its test address to the account's own email, which is enough for a contact form.
- Add spam protection and server-side input validation.

### Projects

- The personal project formerly called JobVault is now **HuntLane**. The GitHub repository was renamed to `hunt-lane` on 28 December 2026, and the source link was updated locally and live. Renamed in `scripts/seed.ts` and `README.md` on 18 December 2026 (T36); the internal ID stays `job-vault`, and since 27 December 2026 the public address is a separate, editable slug (`hunt-lane`). The local database record still says JobVault, because the seed never overwrites a record; rename it in the admin. `mockups/monograph-v2-work.html` keeps the old name with the other historical studies. Older studies keep the old name because they are historical.
- Projects stay on the Work page. Project areas are not being changed right now: no home-page project teaser and no Work-page changes until the user asks.

### Process

- Commits must look like the user's own: no Claude or AI co-author or attribution lines, and proper imperative git messages. Commit only when asked.
- Before risky redesigns, commit a restore point.

## Deferred (to do later)

1. **Mobile and small-screen pass**, including a hamburger menu, Reshuffle on touch, and the Toolkit stack on mobile.
2. **Content pass** after the design is final, plus a **content check before the final release**. All mockup copy is provisional, including the Toolkit one-liners and the footer line. The Toolkit was reframed (option B, 16 December 2026) as "From screen to ship": 01 Web, 02 Mobile, 03 Services & data, 04 Delivery; wording is still provisional.
8. **Completeness check before the final release**: every section should feel full, with no empty side, compared against the original Monograph.
3. **Accent colour**: ultramarine is a placeholder.
4. **Cursor**: find a better treatment over accent areas.
9. **Theme switch icon**: the flipping tiles are provisional; find something the user likes as much as the original tiles that still reads as light/dark.
5. **Consistency pass**: spacing rhythm, type scale, hover consistency, and dark mode for every section.
6. **Build into the Next.js app**: the Resend contact form, favicon (currently a 404 in the mockups), share preview image, and performance.
10. **Experience connected line**: one line running through the four duties (option 2 in `mockups/experience-compare.html`). The user likes it but is not trying it now.
7. Other hero ideas proposed but not chosen: Kolkata in tiles, a type-led hero, an "SG" monogram.

## Planned for v3 (agreed 16 December 2026, in order)

Borrow the original Monograph's fuller structure while keeping v2's look:
1. **Done.** Background bands: Toolkit on the dark band, Education on light grey (the footer is already dark).
2. **Done.** Toolkit: full-width rows on the dark band instead of cascading sheets; hover fills blue as a quarter-circle from the row's shape (not Oli's bottom fill). The fill is the light-theme ultramarine in both themes, so the light text reads on it. v2's cascading sheets stay in v2.
3. **Done.** Hero: name up to 10rem (about 150 px at 1440) with "Ghosh." indented like the headings; grid tiles up to 7.6rem.
4. **Done.** About: the shape cluster grows into a figure (about 3×3 tiles, ~300 px) that fills the left column. Built as a 3×3 sheet on the hero's hairline grid with a "Fig. 02 / Kolkata" caption; it stays in place beside the text while it scrolls (desktop).
5. **Done (replaced).** Section headings: two lines like the hero name, second line indented, about 1.6× larger; one key word starts as an ink outline and fills with ink on scroll (blue fill and blue outline were tried on 17 December 2026 and rejected: too loud, too weak). A quieter key-word treatment is still open. A blue quarter-circle square is the full stop. Headings (chosen 17 December 2026): Experience "Where I've / built" (no "now", because the section covers past jobs too, and no emphasis on leading), Toolkit "From screen / to ship", Education "Where I / studied". If the outline effect feels overused, Education's MCA/BSc may switch to filled.
6. **Done.** Education: large heading and outlined MCA on the left, rows on the right.
7. **Done.** Background hover (checked on amanbuilds.me: ~104 px shapes on a page grid, every cell crossed gets one so they touch, very faint, page-wide, behind text). Ours: hero-tile-sized shapes on a page grid with no gaps, our palette and dot pattern, each turning a quarter as it fades, light sections only to start. Hovered hero tiles turn and change shape; click still turns. Built: shapes turn into place as they appear (rather than while fading, which showed tilted squares), and are blended (multiply in light, screen in dark) so text is never covered. Skipped over the dark bands, header and the hero sheet.

## Open questions

- A home-page project mention ("Currently building: HuntLane →") was suggested, then postponed by the user.

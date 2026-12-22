# Risks and known limits

Known limits of the current build, and when each needs attention. Each `shortcut:` comment in the code has an entry here. Add new risks as they are found, and remove an entry once it is fixed.

Last updated: 23 December 2026 (T39 fixes: sign-in and contact limits in PostgreSQL, Turnstile, static Work pages).

## Must fix before release

These were raised in the 21 December 2026 review and marked by the user as blocking publication. Severity is for a live site; locally nobody else can reach the app.

| Severity | Risk | Why it matters | Plan |
| --- | --- | --- | --- |
| Fixed 23 Dec | ~~Admin sign-in had one shared attempt counter.~~ Now 10 tries per address per 15 minutes (`rate_limits` table), cleared on success, so a stranger can only lock themselves out. | | Escalating waits for repeat offenders were skipped; add them if logs show persistent guessing. |
| Fixed 23 Dec | ~~Contact form abuse.~~ Cloudflare Turnstile checks each note, and the 5-per-10-minutes limit is now in PostgreSQL. | Turnstile needs real keys in production; without `TURNSTILE_SECRET_KEY` production refuses every note. | Create the widget in Cloudflare and set both keys on Vercel before deploying. |
| Fixed 23 Dec | ~~Work pages read PostgreSQL on every request.~~ They are static and rebuilt when a project is saved. | The production build now reads the database, so `DATABASE_URL` must be set for builds. | None. |
| High | The admin API accepts `ADMIN_API_TOKEN` as a bearer token. | Anyone holding it can create, change, publish and delete projects (nothing else). | Keep it only in `.env.local` and Vercel's secrets; change it to revoke access; leave it unset in production if terminal access isn't needed. |

Account security: two-factor sign-in is on for GitHub, Cloudflare, Resend (user, 21 December 2026); add it on the host once chosen.

## Contact form

| Risk | Why it matters | When to act |
| --- | --- | --- |
| Limits key on the first `X-Forwarded-For` value (`lib/rate-limit.ts`). | Vercel sets this header itself, so it is trustworthy there; on a host that passes a client's header through, it could be faked to skip the limits. | Recheck if the site moves off Vercel. |
| If the database is down, the contact limit lets notes through (Turnstile still applies). | A database outage plus a bot that passes Turnstile could send more notes. | Acceptable: the alternative blocks real notes during an outage. |
| Resend Free allows 100 emails a day and 3,000 a month, and 10 API requests a second per team (checked 18 December 2026). | A burst of spam can use up the day's quota, so real notes fail. Visitors then see the error state with the email address. | Check the Resend dashboard if notes stop arriving. |
| Notes reach the inbox through Cloudflare forwarding (hello@ to Gmail). | If Email Routing or its DNS records change, notes are accepted by Resend but never arrive. | Keep the root MX records on Cloudflare; see EMAIL_SETUP.md. |
| If `RESEND_API_KEY` is missing or wrong, every valid note shows the error state. | Notes fail quietly from the owner's side. The server logs only `Contact form: …` lines, never the key. | After deployment, send one test note and check the server logs. |
| A note that fails or is rate-limited is not stored anywhere. | Its content exists only in the visitor's browser (the form keeps it) and the fallback is to email directly. | Acceptable for now. Store notes in PostgreSQL if losing them becomes a problem. |

## Front end

| Risk | Why it matters | When to act |
| --- | --- | --- |
| Scroll effects (heading sweep, highlighter, rail, strip) need CSS scroll-driven animations. | Firefox (behind a flag) and older Safari show the static end state. This is intended and readable, but without motion. | No action; it is progressive enhancement. |
| Hero tiles wait for hydration before flying in (`.js .art:not([data-ready])`). | On a very slow device or a failed JavaScript bundle the sheet stays empty until hydration, or indefinitely if the script never runs while `.js` is set. The page still reads normally. | If it shows up in real-device testing, add a CSS fallback timer such as an `animation-delay` cap. |
| While the tiles fly in from off-screen, the page is about 220 px wider for about a second. | The page does not scroll sideways because `body` clips horizontal overflow, as in the mockup, but tools that measure `scrollWidth` will report overflow. | No action unless a real horizontal scroll appears. |
| The Work page board uses the same mosaic artwork for every project. | Once there are several projects, the boards will look the same. | Add per-project artwork when a second project is published (this is part of the deferred Work page changes). |
| The theme script is inline in `<head>`. | A strict Content Security Policy would need a nonce or hash for it. | When adding a CSP. |
| The Experience rail's year ticks (`components/home/experience.tsx`) are fixed for a rail ending in late 2026. | From January 2027 the ticks sit in the wrong places while the hero's years count moves on. | Compute the ticks from the start date, or adjust them at the start of each year. |

## Data and content

| Risk | Why it matters | When to act |
| --- | --- | --- |
| The local database record is still named JobVault. The seed only inserts when the record is absent. | The Work page shows the old name until the record is edited. | Rename it in `/admin`, and update the repository URL after the GitHub rename. |
| All public copy is provisional. | Wording on the live site is not yet approved. | The content pass before release. |

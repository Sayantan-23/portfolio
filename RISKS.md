# Risks and known limits

Known limits of the current build, and when each needs attention. Each `shortcut:` comment in the code has an entry here. Add new risks as they are found, and remove an entry once it is fixed.

Last updated: 21 December 2026 (security review with the user, T39).

## Must fix before release

These were raised in the 21 December 2026 review and marked by the user as blocking publication. Severity is for a live site; locally nobody else can reach the app.

| Severity | Risk | Why it matters | Plan |
| --- | --- | --- | --- |
| Critical | Admin sign-in has one shared attempt counter for everyone (`admin_login_limit`, id 1, in `app/admin/actions.ts`). | Anyone who sends 10 wrong passwords every 15 minutes locks the owner out of `/admin`. They still can't get in, but the owner can't either. | Redesign the sign-in limit, for example per-address counters plus a higher overall cap. To be designed with the user. |
| Critical | The contact form can be abused (see the Contact form rows below). The per-address limit lives in memory and trusts a forgeable `X-Forwarded-For`, and the only bot check is a honeypot. | Bots can use up Resend's 100 emails a day, so real notes fail. Notes come from the site's own domain, so phishing text in a note looks trustworthy. The form can only ever email the owner. | Read the host's trusted client-IP header, keep the counter in PostgreSQL, and add a CAPTCHA (for example Cloudflare Turnstile). |
| Medium | Work and project pages read PostgreSQL on every request (`dynamic`). | A flood of requests reaches the database and can slow or stop those pages. | Cache the pages (static generation with revalidation when a project is saved) and rely on the host or Cloudflare for rate limiting. To be decided with hosting. |

Account security: two-factor sign-in is on for GitHub, Cloudflare, Resend (user, 21 December 2026); add it on the host once chosen.

## Contact form

| Risk | Why it matters | When to act |
| --- | --- | --- |
| The rate limit (5 notes per address per 10 minutes) is held in memory (`lib/contact.ts`). | It resets when the server restarts. On serverless hosts each instance keeps its own count, so a sender can get more through. | If spam arrives after deployment: move the counter to PostgreSQL or a KV store, or add a CAPTCHA such as Cloudflare Turnstile. |
| The sender's address is read from the first `X-Forwarded-For` value (`app/actions.ts`). | Without a proxy that overwrites this header, a client can fake it and skip the limit. | When hosting is chosen, read the host's trusted client-IP header instead. |
| Spam protection is a honeypot field plus the rate limit only. | Targeted bots can get past both. | If spam gets through. Resend's free daily cap also limits the damage (see the next row). |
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

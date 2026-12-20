# Email setup for sayantanghosh.dev

These notes explain how email works for the domain, what was set up, and why. They were written on 21 December 2026, after the domain was verified in Resend.

## The short version

| Job | Service | Address |
| --- | --- | --- |
| **Receive** email sent to the public address | Cloudflare Email Routing | `hello@sayantanghosh.dev`, forwarded to a private Gmail |
| **Send** the contact form's notes | Resend | from `portfolio@sayantanghosh.dev`, to `hello@sayantanghosh.dev` |

Two services, one domain. Each one has its own DNS records, and they must not overlap.

## What a contact-form note goes through

1. A visitor fills in the form on the site.
2. The site's server, not the visitor's browser, calls Resend's API with the secret `RESEND_API_KEY`. The key stays on the server.
3. Resend sends the email **from** `portfolio@sayantanghosh.dev` **to** `hello@sayantanghosh.dev`. Its reply-to is set to the visitor's address.
4. The receiving mail server looks up where mail for `sayantanghosh.dev` goes, and finds Cloudflare.
5. Cloudflare Email Routing forwards it to the private Gmail.
6. In Gmail, pressing Reply writes to the visitor, because of the reply-to.

## DNS terms in one line each

- **DNS record**: a public signpost for the domain. Anyone can look these up.
- **MX record**: "mail for this name should be delivered to this server". It controls **receiving**.
- **SPF** (a TXT record): "these servers are allowed to send mail using this domain". It helps keep spoofed mail out.
- **DKIM** (a TXT record): a public key. The sender signs each email, and receivers check the signature against this key. It proves the mail really came from someone the domain trusts, unchanged.
- **DMARC** (a TXT record at `_dmarc`): tells receivers what to do when SPF or DKIM checks fail, and where to send reports.

## 1. Cloudflare Email Routing (receiving)

**What was done:** Email Routing was turned on in Cloudflare, and a rule was added: `hello@` forwards to the private Gmail.

**What it put in DNS (for the root `sayantanghosh.dev`):**
- MX records pointing to Cloudflare's mail servers (`route1/2/3.mx.cloudflare.net`).
- An SPF TXT record for Cloudflare.

**Why:**
- You get a professional address without paying for a mailbox, and the real Gmail address stays private.
- The root MX records are what make `hello@` work. **Never replace them**, or mail to hello@ stops arriving. That includes the contact form's notes.

## 2. Resend (sending)

**What was done:** `sayantanghosh.dev` was added in Resend (region: Tokyo) and set up with **Auto configure**, which signed in to Cloudflare and added the records. The domain now shows as verified.

**What it put in DNS (normally; compare with the Records tab in Resend):**
- A **DKIM** TXT record at `resend._domainkey`. Resend signs every email with the matching private key.
- An **MX** record and an **SPF** TXT record on the `send` subdomain (`send.sayantanghosh.dev`).
  - This is where bounce reports return to Resend.
  - The SPF record allows Resend's servers to send.

**Why:**
- **Without a verified domain**, Resend only lets you send from its shared test address (`onboarding@resend.dev`), and only to your own Resend sign-up email. That couldn't reach `hello@`, and test-sender mail often lands in spam.
- **With the domain verified**, the site can send as any `@sayantanghosh.dev` address. Gmail checks the DKIM and SPF records, sees the mail is genuine, and is much less likely to mark it as spam.
- **Why the `send` subdomain:** Resend puts its MX record on `send.`, not on the root. That way it can't clash with Cloudflare's root MX records. Receiving stays with Cloudflare and sending goes through Resend, side by side.
- **Why the region doesn't matter much:** it only decides which Resend data centre sends the mail. It can't be changed later without re-adding the domain.

## How can the site send from @sayantanghosh.dev when the domain only forwards?

Receiving and sending are two separate systems.

- **Receiving** is decided by the domain's **MX** records. They point to Cloudflare, which only forwards incoming mail. Cloudflare doesn't give you a mailbox or a way to send.
- **Sending** needs no mailbox at all.
  - Any mail server can put any address in "From". That's why email spoofing exists.
  - Receivers decide whether to trust a From address by checking the domain's **SPF** and **DKIM** records.
  - When Resend added its DKIM key to your DNS, you proved you control the domain. From then on, mail Resend signs for `@sayantanghosh.dev` passes those checks.
- **So nothing is wrong.** Resend sends for the domain, and Cloudflare receives for it.
- `portfolio@sayantanghosh.dev` doesn't exist as an inbox, and it doesn't need to.
  - A reply sent straight to it would bounce, unless a Cloudflare routing rule (or a catch-all) forwards it.
  - Replies go to the visitor anyway, through reply-to.
- **The same power is a risk.** Anyone with the `RESEND_API_KEY` can send mail as your domain.
  - That's why the key is limited to sending access on this one domain.
  - That's also why it lives only in `.env.local` and the host's secrets.

## 3. The site

- `lib/contact.ts` sends from `portfolio@sayantanghosh.dev`.
  - That address doesn't need to exist as a mailbox. It is only a sender name.
  - Replies go to the visitor, through reply-to.
- `lib/profile.ts` holds the public address, `hello@sayantanghosh.dev`. It is also where notes are delivered.
- `RESEND_API_KEY` lives only in `.env.local` on your machine, and later in the host's secret settings. It is never committed.

## Things to remember

- **Check the inbox after DNS changes.** If you ever change DNS for the domain, send a test note through the form afterwards and check that it arrives.
- **If notes stop arriving**, look in two places:
  - The Resend dashboard, under Emails. It shows whether the email was sent or bounced.
  - Cloudflare, under Email Routing. It shows whether the mail was forwarded.
- **DMARC record** (added 21 December 2026 in Cloudflare DNS)
  - **The record:** a TXT record named `_dmarc` with content `v=DMARC1; p=none`.
  - **What it means:** it tells receivers that the domain has a DMARC policy. `p=none` means "if a message fails SPF and DKIM, still deliver it; just watch".
  - **Why it is needed:** since 2024, Gmail and Yahoo expect domains that send mail to publish a DMARC record. Without one, mail from the domain is more likely to be sent to spam or rejected.
  - **Why `none` for now:** it can't block your own mail by mistake while the setup is new.
    - Once a few weeks of notes have arrived fine, it can be tightened to `p=quarantine` (failures go to spam), so others can't easily send spoofed mail as `@sayantanghosh.dev`.
    - Adding `rua=mailto:...` would also send daily XML reports; that is skipped for now.
  - **Keep only one DMARC record:** the domain must have exactly one `_dmarc` TXT record. Two make DMARC invalid.
- **Replying from Gmail does not show `hello@`.** When you reply to a visitor from Gmail, the reply comes from your Gmail address, not `hello@`.
  - To reply as `hello@`, set up Gmail's "Send mail as" with an SMTP server (Resend offers SMTP).
  - This isn't set up yet.

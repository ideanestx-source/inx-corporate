# Production launch checklist: INX corporate website

Verified 2026-12-10 (read-only). **Nothing in sections B to E has been executed. Each Production
change needs the owner's explicit, individual approval.**

## 0. Current state (verified)

| Item | State |
|---|---|
| Release branch | `feat/homepage-redesign` @ `60b0b5c`, in sync with GitHub |
| `main` | `e7379af` (old V2 site). **No common history** with the release branch |
| Vercel project | `inx-corporate`, Hobby plan, root `apps/web`, Node 24, Production Branch **`main`** |
| Live deployment | `dpl_6w1uTCw5GCKvStRP7ULSFkFTzWRi` (`e7379af`, 2026-09-29), serving `www.ideanestx.com` |
| Production history | 3 deployments: `dpl_6w1u…` and `dpl_5qwg…` (`e7379af`), `dpl_CYVJ…` (`aa712f5`) |
| Retention policy | 30 days for every deployment type, but the 10 most recent production deployments are always kept, and the current Production deployment is never removed |
| Domains | `www.ideanestx.com` on the project. `ideanestx.com` answers **307** to `https://www.ideanestx.com/` from Vercel, but it is not in the project's domain list. DNS is on Cloudflare (proxied) |
| Function region | `vercel.json` sets `sin1` (verified on Preview). The project default is `iad1` |
| Preview QA | Passed 8/8 on `60b0b5c` (records `INX-20261209-J7FZKS`, `INX-20261209-DZHJ9Q` kept) |

## A. Owner decisions (before any Production change)

- [ ] **A1 Release method** (no shared history, so a normal merge is not possible):
  - **Recommended:** change Vercel's Production Branch from `main` to `feat/homepage-redesign`, then
    deploy that branch to Production. `main` stays untouched as the V2 record. Optionally tag
    `e7379af` as `v2-final`; a tag push does not trigger a deployment.
  - Alternative: replace `main` with this branch's history. Needs a force update of `main`, which is
    destructive; tag `e7379af` first.
- [ ] **A2 Production database**: a separate Neon database (recommended, see B1) or the same Neon project.
- [ ] **A3 Live register**: the `Website Enquiries` tab goes in the existing live workbook (the one
      holding `INX Lead Tracker`) or in a new Production workbook. Owner to provide the workbook ID.
- [ ] **A4 Apex redirect**: keep today's 307, or make it permanent (308/301) by adding `ideanestx.com`
      to the project as a redirect to `www`. This is a domain change that needs approval; no DNS change.
- [ ] **A5 Newsletter**: it stays off at launch (it says "not available") unless `ZOHO_CAMPAIGNS_LIST_KEY`
      and a Campaigns-scoped client are configured.
- [ ] **A6 Content sign-off**: privacy text (`2760af3`), founding date checked against the
      certificate, case-study dates (or leave them unpublished), and an owner visual review of the Preview.
- [ ] **A7 Launch authorization** with a date and time.

## B. Production services (prepared; each one approved individually)

Adding Production variables does **not** affect the live site. A deployment keeps the variables it was
built with, so `dpl_6w1u…` is unaffected until a new Production deployment is made.

- [ ] **B1 Neon (Singapore)**: Vercel → Storage → Create Database → Neon, name `inx-enquiries-production`,
      region `aws-ap-southeast-1`, environment **Production only**, **no** Preview branching, no
      variable prefix.
  - Why separate: Preview deployment branches are copied from their parent database. If Production
    used the same Neon project, every Preview branch could contain real enquiries.
  - If the Neon plan does not allow a second database, stop and decide.
  - Expect `DATABASE_URL` and companion variables on Production, Sensitive. The table is created on
    first use.
- [ ] **B2 Resend**:
  - New key `inx-production`, permission **Sending access**, domain **ideanestx.com**.
  - Stored as `RESEND_API_KEY`: Production only, Sensitive, entered by the owner or by a no-echo script.
  - The domain already sends (the Preview emails from `forms@ideanestx.com` arrived). Confirm in Resend
    that ideanestx.com shows Verified (SPF/DKIM) and that DMARC is in place.
  - Never reuse `inx-preview`.
- [ ] **B3 Cron**: a new random `CRON_SECRET`, generated and stored without being displayed.
      Production only, Sensitive.
- [ ] **B4 Zoho**:
  - [ ] Add a `Website Enquiries` tab (decision A3) with the 16 headers in order: Enquiry ID,
        Submitted at, Name, Company, Email, Phone, Enquiry type, Service / role, Budget, Timeline,
        Message, Source page, Lead status, Assigned to, Follow-up date, Internal notes.
        Leave `INX Lead Tracker` untouched.
  - [ ] A new Server-based client **INX Corporate Website – Production Sheet**: homepage
        `https://www.ideanestx.com`, redirect `http://localhost:8765/zoho/callback`, scopes
        `ZohoSheet.dataAPI.UPDATE,ZohoSheet.dataAPI.READ`. Do not touch the existing clients.
  - [ ] Run `scripts\zoho-sheet-auth.ps1 -Production -Workbook <LIVE workbook ID>`. It:
    - refuses the test workbook and requires you to type PRODUCTION;
    - checks it can read the live tab;
    - stores the three `ZOHO_SHEET_*` values on Production only, as Sensitive.
  - [ ] Set `ZOHO_ENQUIRY_SPREADSHEET_ID` (live workbook) and `ZOHO_ENQUIRY_WORKSHEET=Website Enquiries`
        on Production (not secret; Encrypted).
- [ ] **B5 Turnstile**:
  - Production, Preview and the live old site share one production widget key (`0x…`); it works today
    on `www.ideanestx.com/contact`.
  - `TURNSTILE_SECRET_KEY` exists on Production and is Sensitive.
  - Owner to confirm in Cloudflare → Turnstile → widget → Hostnames that `ideanestx.com` is listed.
    That covers `www`. The apex only redirects, so no form runs there.

## C. Production environment variables (complete list)

| Variable | Needed for | Production now | Type | Action |
|---|---|---|---|---|
| `DATABASE_URL` | Enquiry record | **missing** | Sensitive | B1 (Neon integration) |
| `RESEND_API_KEY` | Team email, confirmation | **missing** | Sensitive | B2 |
| `CRON_SECRET` | Daily retry job | **missing** | Sensitive | B3 |
| `ZOHO_SHEET_CLIENT_ID` | Register | **missing** | Sensitive | B4 script |
| `ZOHO_SHEET_CLIENT_SECRET` | Register | **missing** | Sensitive | B4 script |
| `ZOHO_SHEET_REFRESH_TOKEN` | Register | **missing** | Sensitive | B4 script |
| `ZOHO_ENQUIRY_SPREADSHEET_ID` | Register | **missing** | Encrypted | B4 |
| `ZOHO_ENQUIRY_WORKSHEET` | Register (default "Website Enquiries") | missing (optional) | Encrypted | B4 |
| `ZOHO_ACCOUNTS_URL` | Register | present (`accounts.zoho.in`) | Encrypted | none |
| `ZOHO_SHEET_URL` | Register | present (`sheet.zoho.in`) | Encrypted | none |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Spam check | present | Encrypted (public) | none |
| `TURNSTILE_SECRET_KEY` | Spam check | present | Sensitive | none |
| `ANTHROPIC_API_KEY` | Ask INX | present | Sensitive | none |
| `NEXT_PUBLIC_GA_ID` | Analytics (after consent) | present | Encrypted (public) | none |
| `FORMS_FROM_EMAIL`, `FORMS_TO_EMAIL`, `ANTHROPIC_MODEL` | Optional overrides | not set (defaults apply) | n/a | none |
| `ZOHO_CAMPAIGNS_LIST_KEY`, `ZOHO_DATA_CENTER` | Newsletter | not set | n/a | A5 |
| `ZOHO_CLIENT_ID/SECRET`, `ZOHO_REFRESH_TOKEN`, `ZOHO_SPREADSHEET_ID` | Old V2 site only | present | mixed | Keep until after launch and the rollback window |

## D. Launch (after A and B)

- [ ] Re-check the section 0 facts and the variables in section C (names, types and targets only).
- [ ] Release using A1. The build uses Production variables, `ALLOW_INDEXING` turns on for Production
      only, functions run in `sin1`, and the daily cron registers.
- [ ] Confirm `www.ideanestx.com` serves the new deployment and the apex redirects as decided in A4.
      No DNS change.

## E. After launch

- [ ] Smoke test: home, services, contact, careers, legal pages and the 301 redirects; check that
      `robots.txt` and `sitemap.xml` allow indexing.
- [ ] `GET /api/cron/enquiries?selftest=1` and `?inspect=1` return 404 on Production.
- [ ] Project → Cron Jobs lists `/api/cron/enquiries`, daily at 02:30 UTC.
- [ ] With approval, **one** labelled live enquiry: database row, live register row, team email and
      confirmation (delivery confirmed in the inboxes), clean logs. Delete it afterwards with approval.
- [ ] Submit the sitemap in Search Console. Watch the logs on day 1 (Hobby keeps them about an hour).

## F. Rollback

- **Instant Rollback** (Vercel → Deployments → `dpl_6w1u…` → Instant Rollback, or
  `vercel rollback dpl_6w1uTCw5GCKvStRP7ULSFkFTzWRi`). It re-points `www` to the existing V2
  deployment with its original built-in variables. Nothing is rebuilt and DNS is not touched.
- On Hobby, Instant Rollback reaches only the **immediately previous** Production deployment. Until
  the new site is accepted, make no further Production deployments; otherwise `dpl_6w1u…` stops
  being the rollback target.
- If A1 changed the Production Branch, set it back to `main` after a rollback so a later push to the
  release branch does not redeploy the new site.
- `dpl_6w1u…` stays retained as one of the 10 most recent production deployments. Do not delete
  deployments.

## G. Clean-up and follow-ups (each with approval)

- [ ] Delete the Preview QA records `INX-20261209-J7FZKS` and `INX-20261209-DZHJ9Q` (database branch
      and test workbook).
- [ ] After the rollback window: remove the old V2 Zoho variables. From Preview this can be done sooner.
- [ ] Remove the unused Neon-added Preview variables (`AWS_*`, `NEON_AI_GATEWAY_*`, `VITE_NEON_AUTH_URL`, …).
- [ ] 24-month retention deletion job, after the legal check.
- [ ] Optional: Vercel Pro for retries more often than daily and a wider rollback choice.

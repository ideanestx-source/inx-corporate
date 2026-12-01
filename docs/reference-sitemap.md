# Reference site inventory: www.bcg.com

> **Purpose:** the information architecture of the design reference, recorded read-only on 2026-12-01 so INX can borrow its *patterns* (page templates, navigation model, feature set). We copy no brand, colour, copy, imagery, people or code (see `docs/reference-notes.md`).
>
> **Sources:** `robots.txt`, the sitemap index `google_sitemap.xml` → `google_sitemap-content.xml` (10,485 URLs), plus the header, mega menus and footer. `video-sitemap.xml` was noted but not needed.
>
> **robots.txt:** `Disallow: */search, */userprofile, */subscription, */api/*, */404`. These were not crawled. The search overlay is described from its interface only, and no queries were run.

## Size by section (sitemap URLs)

| Section | URLs | Notes |
|---|---:|---|
| `/publications/{year}/…` | 5,378 | Articles from 1989 to 2026, plus 26 `/publications/collections/…` |
| `/about/people/experts/…` | 2,439 | Individual expert profiles |
| `/about/…` (other) | ~180 | Overview, client impact (94), partner ecosystem (41), legal and corporate pages |
| `/press/…` | 512 | Press releases, many languages |
| `/news/…` | 296 | Short news items |
| `/capabilities/…` | 294 | ~25 capability hubs with sub-topics (depth 3–5) |
| `/ja-jp`, `/fr`, … | ~250 | Localised mirrors |
| `/offices/…` | 187 | One page per office plus the index |
| `/industries/…` | 172 | ~16 industry hubs with sub-industries |
| `/x/…` | 118 | BCG X (tech build unit) sub-site |
| Country and region landings (`/india`, `/united-kingdom`, …) | ~250 | Local hubs with local insights and events |
| `/featured-insights/…` | 25 | Curated hubs, podcasts |
| `/executives/…` | 10 | C-suite agenda landings |
| `/alumni/…` | 12 | Alumni landing, interviews, awards |
| `/videos`, `/podcasts` | 8 | Media hubs |
| Root-level one-off landing pages | ~25 | Campaign and report microsites |

## Sections and subpages

### Home
- `/`

### Industries (index plus about 16 hubs, each with 4–22 sub-pages)
- `/industries` (index)
- Hubs: aerospace and defense, automotive, consumer products, education, energy, financial institutions, health care, industrial goods, insurance, principal investors and private equity, public sector, retail, technology/media/telecom, transportation and logistics, travel and tourism, urban planning.
- Sub-industry pages, e.g. `/industries/health-care/{sub-topic}`, `/industries/financial-institutions/{sub-topic}`.

### Capabilities (index plus about 25 hubs, each with sub-topics up to 3 levels deep)
- `/capabilities` (index)
- Hubs include: digital, technology and data (43 pages), artificial intelligence (24), climate and sustainability (21), marketing and sales (20), social impact (19), corporate finance and strategy (19), operations (17), people strategy (14), M&A/transactions/PMI (13), cost management (10), risk and compliance (9), pricing (9), international business (9), business transformation (9), organization (8+5), customer insights (8), innovation strategy (7), manufacturing (4), business resilience (3).
- Sub-topic pages, e.g. `/capabilities/artificial-intelligence/{sub-topic}`, `/capabilities/operations/{sub-topic}/{sub-sub-topic}`.

### Insights, publications and articles
- `/publications` (index, with facets) and `/featured-insights` (curated hub)
- Articles: `/publications/{year}/{slug}` (5,378)
- Collections (multi-chapter series): `/publications/collections/{series}/{chapter}`
- Media: `/featured-insights/podcasts/…`, `/videos`, `/podcasts`
- Executive agendas: `/executives/ceo-agenda`, `/cfo-agenda`, `/cmo-agenda`, …

### About, leadership and history
- `/about/overview`, `/about/purpose-people`, `/about/people-culture`, `/about/commitments`, `/about/net-zero`, `/about/expertise`
- People: `/about/people/experts` (directory) and `/about/people/experts/{person}` (2,439 profiles)
- Client impact (case studies): `/about/client-impact` and `/about/client-impact/{story}` (94)
- Partner ecosystem: `/about/partner-ecosystem/{partner}` (41)
- Corporate: `/about/supplier-information-guide`, `/about/third-party-sub-processors`, `/about/scam-alert-…`, `/about/weekly-briefs`

### Careers
- Not in the main sitemap. Careers run on a separate careers subdomain (a hosted recruiting platform) linked from the header and footer. Its robots.txt disallows `*/apply`, `*/jobcart`, `*/chatbot` and `*/applythankyou`; we respected that, and the offsite application flow (which starts with a sign-in screen) was not entered.
- `/global/en/` careers landing: header job search, 4 mega dropdowns (Why us, Explore, Teams, How we hire), job-card carousel, teams, locations, culture, "Ready to apply?", talent-community sign-up.
- `/global/en/search-results`: job listing with a left facet rail (country, city, category, company, job type, employment type, each with counts), sort, and numbered pagination (`?from=N`, 10 per page).
- `/global/en/job/{id}/{slug}`: job detail with a label/value meta block, Apply above the fold, description, a second Apply, similar jobs and alerts. JobPosting + BreadcrumbList JSON-LD.
- Programmes: `/global/en/on-campus` (country anchor tiles, per-country school lists) and `/global/en/early-careers` (FAQ accordion, recommended roles).
- Full anatomy: `docs/reference-notes.md`, section 3.9.

### Offices and locations
- `/offices` (index) and `/offices/{city}` (186, including specialist centres)
- Country and region hubs: `/{country-or-region}` with local sub-pages (local insights, events, culture stories)

### Contact, search, alumni, press and newsroom, events
- Contact and media: `/about/news/media-contact`, plus contact entry points in the header and footer (see notes)
- Search: `/search` (**disallowed by robots.txt**, not crawled)
- Alumni: `/alumni` and its sub-pages (awards, spotlights, interviews)
- Press and newsroom: `/about/corporate-newsroom`, `/press/{date-slug}` (512), `/news/{date-slug}` (296)
- Events: no dedicated events section in the sitemap. Events appear inside country hubs and as one-off landing pages.

### Legal, privacy, cookie and accessibility
- `/about/privacy-policy`, `/about/terms-of-use`, `/about/accessibility-statement`, `/about/impressum`, `/about/solutions-privacy-statement`, `/about/privacy-policy-facebook`, `/about/consumer-disclosure-adobe`
- Cookie preferences: a consent banner and preference centre (site-wide), opened again from a footer link

### Other sections
- BCG X sub-site: `/x` with product library, case stories, campaigns
- Institute: `/bcg-institute`
- Root-level report microsites: about 25 one-off long-form landing pages
- Localised mirrors: `/ja-jp/…`, `/fr/…` and others

## URL → template classification

| Template | URL pattern | Count (approx.) | Relevant to INX? |
|---|---|---:|---|
| Home | `/` | 1 | Yes |
| Section index (hub of hubs) | `/capabilities`, `/industries`, `/offices`, `/about/client-impact` | ~6 | Yes |
| Topic hub | `/capabilities/{topic}`, `/industries/{topic}` | ~40 | Yes: services and industries |
| Sub-topic page | `/capabilities/{topic}/{sub}` | ~400 | No (INX has no sub-practices) |
| Insights index with facets | `/publications` | 1 | Yes |
| Curated hub | `/featured-insights`, `/executives/…` | ~35 | Partly (insights featured band) |
| Article | `/publications/{year}/{slug}` | 5,378 | Yes |
| Collection or series | `/publications/collections/…` | 26 | No (not enough content) |
| Podcast or video | `/featured-insights/podcasts/…` | ~20 | No: no content |
| Case study (client impact) | `/about/client-impact/{story}` | 94 | Yes |
| Person directory | `/about/people/experts` | 1 | Partly (two leaders) |
| Person profile | `/about/people/experts/{person}` | 2,439 | Partly (leadership cards; no profiles until bios exist) |
| About landing and content page | `/about/overview`, `/about/purpose-people` | ~15 | Yes |
| Office index | `/offices` | 1 | Yes (2 offices) |
| Office page | `/offices/{city}` | 186 | Yes, as one combined offices page |
| Country or region hub | `/{country}` | ~40 | No |
| Press release and newsroom | `/press/…`, `/about/corporate-newsroom` | ~800 | No: no content |
| Alumni | `/alumni/…` | 12 | No: no content |
| Partner ecosystem | `/about/partner-ecosystem/…` | 41 | No: no partners (D16) |
| Careers landing, job search, job detail, programmes | careers site | — | Yes (placeholder roles) |
| Contact | header/footer entry and media contact | — | Yes |
| Search results | `/search` | — | Yes (our own search) |
| Legal long-form | `/about/privacy-policy` etc. | ~8 | Yes |
| Campaign microsite | root one-offs, `/x/…` | ~140 | No |

# INX Corporate Website — Build Brief

> Source: "INX Corporate Website — Claude Code Build Brief.pdf" (12 pages), converted to Markdown on 2026-11-26.
> **Section 0 (Decisions log) holds Sai's answers and overrides the original brief where they differ.** Read it first every session.

---

## 0. Decisions log (answers from Sai, 2026-11-26)

| # | Topic | Decision |
|---|---|---|
| D1 | Logo | Sai supplied a raster logo (INX wordmark, gradient cyan → blue → violet → magenta). Rebuild it as a clean SVG for the web. |
| D2 | Brand colours and fonts | None exist yet. Claude proposes a palette and font; **Sai approves before they are final**. |
| D3 | Repo structure | **Monorepo from day one** (pnpm workspaces + Turborepo). `apps/web` is the IT site, `apps/games` comes in phase 10. |
| D4 | GitHub | Create the repo under the company GitHub org. **Sai connects Vercel. Never touch the domain or DNS.** Everything stays on a Vercel preview link until Sai says go live. |
| D5 | Live site | Claude may read ideanestx.com **read-only** for copy, styles, case studies and old URLs. |
| D6 | Proof bar numbers | **8+ projects delivered · 5 games on Google Play · 4+ industries served.** |
| D7 | Legal entity | IDEANEST X PRIVATE LIMITED · **CIN U62011TN2026PTC191093** |
| D8 | Addresses | **Registered / Chennai office:** S101, 769, Suite No. 429, Spencer Plaza, 2nd Floor, Anna Road, Chennai, Tamil Nadu 600002, India. **Second office:** 60A, 1st Floor, CTH Road, Thirumullaivoyal, Ambattur, Avadi, Tamil Nadu 600062, India. |
| D9 | Phone | **No phone number on either site.** (The current site shows one; remove it.) |
| D10 | Social accounts (active) | LinkedIn https://www.linkedin.com/company/ideanestx · Instagram https://www.instagram.com/ideanestx/ · YouTube https://youtube.com/@ideanestx-inx . Show only these. No X or Facebook until Sai adds them. |
| D11 | Case studies | Migrate the 4 existing case studies. **Also add use cases for every industry, at least 3 per industry.** Keep everything. Sai supplies details for new ones; until then they are clearly marked placeholders. |
| D12 | Reply promise | Final CTA reads **"Tell us what you're building. We reply within one business day."** Never say "a senior engineer replies". |
| D13 | Tech stack logos | Tool icons with names are fine. **Never present them as partner badges.** |
| D14 | Hero separator | The eyebrow separator is "·": `IT SERVICES & CONSULTING · CHENNAI · GLOBAL DELIVERY` |
| D15 | Services | Analytics: **GA4**. Form email: **Resend**. CRM: **Zoho CRM**. Newsletter: Zoho Campaigns (from the brief). |
| D16 | Credentials | **No partner programs at launch. Every credential flag stays OFF.** |
| D17 | Insights authorship | Sai writes the Insights posts, using Claude. |
| D18 | Section 6 mapping | Sai will check the practice → positioning → offerings mapping in section 6 below. The PDF table was scrambled in extraction, so it was rebuilt by list order. |

### Design decisions (2026-11-27, after Sai rejected the phase 1 look as generic)

| # | Topic | Decision |
|---|---|---|
| D19 | Design system | The **taste skill kit** (`design-taste-frontend` 2.5.1), vendored in `apps/web/public/assets` and never edited. Dealt for INX as a service page: hero **split**, palette **stone-blueprint** (ground #dfdedb, ink #26251e, accent #2456d6), type **Host Grotesk** (self-hosted by next/font), radius soft, nav-centre, footer-dark, close-type, rhythm dark-band, buttons block. Moments: **pinned-chapters** (the 5 phases) and **word-highlight** (commitments). Replaces the phase 1 navy/Geist proposal. |
| D20 | Precedence | **Brief facts and legal details win on content and structure** (multi-page site, CIN, emails, Chennai address, the "Make It Perform." h1). **The skill wins on design, layout, copy craft and motion.** Skill rules that conflict with the brief are waived in `.taste-skill/waivers.json` with the reason. |
| D21 | Motion (deviation from section 13, pending Sai) | Hero entrance plus the two dealt moments only. No per-card scroll fades and no Lenis (the skill bans both as template tells). The hero shows a still architecture diagram instead of a 3D/GSAP scene (service pages carry no shader effects). |
| D22 | Labels | Sentence-case labels instead of tracked-caps monospace eyebrows (skill rule). Phase numbers stay as "01 Discovery". |
| D23 | Skills in the repo | `.claude/skills/`: design-taste-frontend, web-design-guidelines, editorial, playwright-cli. 21st.dev is a component registry (`npx shadcn@latest add <url>`), used per component when needed, not installed as a skill. |
| D25 | Page kind, re-dealt 2026-11-27 (supersedes the look in D19 and the motion in D21) | Sai found the service-kind page not premium enough. INX's subject is software and AI engineering, and brief section 13 asks for an animated system visual, so the site is dealt as a **software/tech page**: hero **collage** (INX's delivery workspace window with the Architecture Sprint card looping), palette **card-pastels** (off-white #f7f7f5, black ink, accent #d0106f, picking up the logo's magenta), type **Schibsted Grotesk + JetBrains Mono**, lit ground sage, nav-mega, footer-columns, close-type, rhythm surface-pairs, buttons pill. The page's one effect is the big scene **letter-bar-floods-the-ground**: "Make It Perform." with the I of "It" flooding the screen to black. Moments: **pinned-chapters** (the 5 phases, brief section 13) and **marquee-row** (technologies). The hero h1 now names the category ("Software and AI engineering, architecture first"); the tagline gets the scene. |
| D26 | Stand-in photographs (Sai approved 2026-11-27) | Licensed Wikimedia Commons photographs (CC0 / CC BY / CC BY-SA) show each industry's setting, never INX's team or clients. Credited at `/credits` and in the footer line. Replace with INX's own photographs when available. Rejected: any frame with third-party branding (a USAID-marked warehouse, a Walmart aisle). |
| D27 | Design direction, 2026-11-27 (supersedes the look in D19 and D25) | Sai wants a Freshworks-class layout, not a copy. The site uses its own design system (`apps/web/src/app/globals.css`): **Newsreader** serif display with one bold-italic emphasis per heading, **Manrope** text, **JetBrains Mono** labels; warm off-white ground, black bands, black pill buttons; colour comes only from the logo gradient (a generative particle network in the hero and the close, and the case-study cards). Homepage: hero with proof numbers, a black capability band with tab pills and product-window illustrations, 12 practice cards, colourful documented-outcome cards, 5 phases, industry photo cards, technology app tiles, engagement models and commitments, a dark closing card. The taste skill's kit no longer runs on the site; the skills stay installed for reviews. |
| D28 | Homepage refinements, 2026-11-27 (Sai approved the direction: "roll it out") | Hero is INX's own, not Freshworks-like: bold Manrope headline "Make It Perform." with "Perform." in the logo gradient, beside a live architecture map (channels, one API layer, systems of record, gradient data pulses). No eyebrow line in the hero. "Fixed price" appears once (the Architecture Sprint tab). Every technology has its real mark: ServiceNow, Dynamics 365 and Infor from Wikimedia Commons; .NET MAUI and Kotlin Multiplatform under the .NET and Kotlin marks; vector databases as a database glyph. |
| D29 | Hero v3 and technology orbit, 2026-11-29 | Hero is a dark stage with a slow aurora in the logo colours, a centred bold headline (Perform. in a shimmering gradient), the architecture map rising in 3D perspective, and two floating proof cards (1.8 s to 240 ms; 78% to 94%) that drift with the pointer. Technologies orbit the INX mark on three rings at different speeds and directions, logos upright, paused on hover, listed for screen readers, still under reduced motion. |
| D24 | Tailwind | Loaded without preflight and with the `tw:` prefix, so it never collides with kit classes (its `start-7` shifted the kit grid by 28px). |

### Full-site build decisions (2026-11-30, Claude; for Sai to review)

| # | Topic | Decision |
|---|---|---|
| D30 | Content model | **Typed TypeScript modules in `apps/web/src/content/`** (`services`, `industries`, `caseStudies`, `insights`, `legal`, `roles`, with shapes in `types.ts`), joined to `src/config` by slug. Replaces the brief's MDX + Zod plan (section 2): the compiler checks every field and nothing is parsed at runtime. Headings mark their one emphasis with `*asterisks*`. |
| D31 | Interior page system | Every non-home page is built from shared parts in `src/components/page/` (PageHero on the homepage's dark aurora stage, Breadcrumbs with BreadcrumbList JSON-LD, SectionHead, PointGrid, Steps, Faq, CtaBand, StoryCard, RelatedCaseStudies, TechTiles, Placeholder, Share, CaseFilter, LegalPage). New CSS sits in one labelled block per page group in `globals.css`. Interactions are hover, scroll and click only. |
| D32 | Placeholders | Anything not yet supplied shows a visible dashed tag, **"Placeholder: to be supplied by INX"**, and carries a code comment. Migrated articles show **"Draft: pending review by INX"**, and legal pages show **"Draft: pending legal review"**. |
| D33 | Forms | Server actions (`src/lib/actions.ts`) validate on the server (`lib/validate.ts`, shared specs in `lib/formSpecs.ts`). Email goes through Resend's HTTP API **only if `RESEND_API_KEY` is set**. Turnstile runs **only if both keys are set**. A honeypot is always on. Without Resend the form shows **"Not yet connected: nothing was sent"** and the email address to use instead. Success is never faked. CVs are shared as links: there are no file uploads. Variables are listed in `apps/web/.env.example`. |
| D34 | Architecture Sprint location | The Sprint is featured at **`/services/technology-consulting#architecture-sprint`**. The announcement bar, mega-menu card and the homepage hero and close links now point there instead of `/#sprint`. Sprint booking buttons go to `/contact?service=Architecture%20Sprint`, which preselects the service. |
| D35 | Service template | All twelve practices share `/services/[slug]`. Technology consulting swaps "What we deliver" for the Sprint feature (its five deliverables). Staff augmentation adds the section 7 blocks (roles grid, four-step process, three models, commitments, "Hire engineers" form) instead of using a separate route. |
| D36 | Internal links | Literal internal links use `next/link` (lint rule `no-html-link-for-pages`). Homepage anchors were converted mechanically, with no visual change. |
| D37 | Redirect judgement calls (Sai to confirm) | 301s live in `next.config.ts`. `/products` → `/services`, `/labs` → `/insights`, `/technologies` → `/#technology`, `/partnerships` and `/why-inx` → `/about`. `/games`, `/services/game-development` and `/industries/gaming-software-development` → games.ideanestx.com, and `/store` → store.ideanestx.com (**both subdomains are not live yet**). The 11 articles not yet migrated → `/insights`. |
| D38 | Indexing switch | `ALLOW_INDEXING` in `config/site.ts` drives both the layout's robots meta and `robots.txt`. It stays `false` (noindex, disallow all) until Sai says go live. Organization JSON-LD is emitted once, from the root layout. |
| D39 | Case-study figures | Only section 8a outcomes are shown. Extra figures on the live pages were left out pending Sai's confirmation: dispatch driver location updates "sub-5-second" and a "30% increase in daily volume"; multi-location "three POS systems" (written as "several"). |
| D40 | Leadership | Superseded by D50. Names only. Titles, biographies, photos and LinkedIn URLs are placeholders, and the site does not call them founders until confirmed. |
| D41 | Insight dates | The live articles show only a month, so the 1st of that month is used (`published` in `content/insights.ts`). |
| D42 | Not in this pass | Newsletter sign-up (Zoho Campaigns), LinkedIn and YouTube embeds, the cookie consent banner and GA4, and Open Graph images. The cookie notice states that analytics stays off until a consent mechanism exists. Superseded: the newsletter, cookie consent and GA4 are built (D45); embeds and Open Graph images are not. |
| D43 | Reference is layout only | The reference site (bcg.com, studied read-only on 2026-12-01; see `docs/reference-sitemap.md` and `docs/reference-notes.md`) supplies page templates, the navigation model and the feature set. INX keeps its own palette (logo gradient only), type (Newsreader, Manrope, JetBrains Mono), surfaces and radii. Sai's instruction: "just layout not theme or font or style". |
| D44 | Ask INX and consent | The chat is treated as strictly necessary once the visitor opens it: it never opens on its own, stores nothing in cookies or browser storage, and so needs no Functional consent. The disclaimer says messages are processed by Anthropic. Handoff to `/contact` happens only after the visitor confirms in the chat, and the visitor still submits the form. |
| D45 | Cookie consent | One first-party cookie `inx_consent` (versioned, 180 days). Accept all, Reject non-essential and Manage preferences are equally weighted. Optional categories default to off. Escape means reject non-essential. Consent Mode v2 defaults are all denied. GA4 loads only after Analytics consent; the area map only after Functional consent. |
| D46 | Open roles empty by design (superseded by D54) | `OPEN_ROLES` in `content/roles.ts` is empty until INX supplies real openings. The role list, filters, detail pages and JobPosting JSON-LD all key off it, so nothing is invented. Cache Components needs one static param, so the empty case uses a reserved slug that returns 404. |
| D47 | Map is area-level (superseded by D53) | The offices map shows the Chennai area, not pins: exact coordinates and office photos are placeholders for INX. Offices have no phone numbers (D9). |
| D48 | Security baseline | Security headers (CSP, HSTS, nosniff, frame denial, referrer and permissions policies), server-only secrets, per-client rate limits on forms, newsletter and chat, same-origin check on `/api/chat`, CV upload checks by file signature, control-character stripping, and the `cross-spawn` override. There is no database, no accounts and no admin area, so no passwords or admin routes exist to protect. |
| D49 | Skipped for lack of content | Alumni, press and newsroom, events, podcasts and video, collections, partner ecosystem, country hubs, person profiles and pull quotes are not built: INX has no real content for them (listed in `docs/reference-notes.md` section 9).
| D50 | Leadership | One leader on the site: Sai Vignesh Purushothaman, Founder & Director, with the photo, biography and LinkedIn URL Sai supplied (photo cropped 4:5, WebP, metadata stripped). Sai asked that everything about the second co-founder be removed; nothing about him remains in the site code. |
| D51 | Industry experience | Industry pages show Sai's "Industry Case Studies & Project Experience" entries, each labelled with its evidence status (client engineering, client workstream, internal product, internal R&D, discovery/proposal, requirements workstream, solution concept). The document's eight sectors differ from the site's eight industries, so entries are mapped where they fit; Retail & eCommerce and Manufacturing have none and hide the section. Real estate and education concepts, and the two immersive demos (publish only with a build), are not used. The prospect name in the voice-inventory entry is withheld. |
| D52 | Internal case studies | Five internal case studies from "Additional Case Studies" (corporate website, AI lead intelligence, INX Growth OS, OPPORA, Unity games) carry `kind`, a dark card tone, a Type filter and the document's evidence qualification; figures are exactly as documented. The homepage and industries index show client engagements only (`CLIENT_CASES`). The index carries the portfolio disclaimer. |
| D53 | Offices and booking | Spencer Plaza is the registered office (as the privacy notice states) and Avadi the operational office. Each gets a pinned OpenStreetMap map behind Functional consent; Avadi's pin is at locality level because the building is not in OpenStreetMap. Address links open Google Maps. The discovery call links to Zoho Bookings in a new tab instead of loading the Bookings embed script, so there is no third-party script, no CSP change and no clash with the Ask INX launcher. |
| D54 | Careers | Four openings from Sai's role profiles (Business Development, Sales, Presales, HR & Talent Acquisition), all full-time, on-site in Chennai, 0-2 years, posted 2026-12-09, with JobPosting JSON-LD. The eight-step "How we hire" process and Sai's recruitment statement are on /careers; the application form gains matching areas of interest. |
| D55 | Insights | Ten corporate articles added as supplied, alongside the four migrated ones; Sai approved all 14, so the Draft markers are removed. New categories: AI & Automation, Strategy, Security. |
| D56 | Approvals and keys | Sai approved the legal pages, About story and culture text, and the D39 figures. Legal pages show "Last updated 9 December 2026" (`LEGAL_UPDATED`). The placeholder component and its styles are deleted. Keys for Anthropic, Resend (send-only; sender forms@ideanestx.com, tested) and GA4 live only in the gitignored `apps/web/.env.local`. |
| D57 | Homepage hero | "Make It Perform." stays fixed; DESIGN, ARCHITECT, ENGINEER, INTELLIGENCE, INNOVATE, DELIVER cycle beneath it with one SVG scene each; the descriptive paragraph is replaced by "Ideas into products. Complexity into technology. Possibilities into reality." Entrance animations leave no filter behind; reduced motion shows the six words as one static line. |
| D58 | Practice Atlas | The twelve practice cards are replaced by the INX Practice Atlas: three bands of four on a connecting spine, oversized outline numbers, one line diagram per practice, outcome and link revealed on hover or keyboard focus (always shown on touch screens), expandable rows on mobile. Numbering follows the three content-model groups, so Managed Services is 08 and Staff Augmentation, Dedicated Teams are 09, 10. |
| D59 | Consent banner and share image | The cookie banner is server-rendered so it paints with the page (first-visit LCP); a head script hides it before paint for visitors who already chose. Every page now carries the site Open Graph image (a page-level `openGraph` replaces the root one, so `pageMeta` restates it). |
| D60 | Practice Atlas numbering | Owner-set order: 08 Staff Augmentation, 09 Dedicated Teams, 10 Managed Services & Support, 11 Recruitment & Talent Solutions, 12 Training & Technical Enablement. The atlas keeps three bands of four in that order, so band 2 holds Staff Augmentation and band 3 holds Managed Services; the nav and content-model groups are unchanged. |
| D61 | Go-live indexing | `ALLOW_INDEXING` is true only when `VERCEL_ENV === "production"`; preview and local builds stay noindex with robots.txt closed. |
| D62 | Launch preparation | Canonical host is `https://www.ideanestx.com` (the apex redirects to www). games.ideanestx.com is not live, so `/games`, `/services/game-development` and `/industries/gaming-software-development` go to the game-development case study until it is. Header icon buttons carry accessible names on mobile; visitor messages no longer mention "preview". |
| D63 | Games link while games.ideanestx.com is not live | The footer "INX Games" link is hidden by `SITE.sister.games.live: false` (configuration kept); the three game URLs keep redirecting to the game-development case study. Restore steps and the redirect plan: `docs/games-launch-handoff.md`. The corporate launch does not depend on the games launch. |

### Email addresses (both sites)

| Address | Purpose | Where it appears |
|---|---|---|
| contact@ideanestx.com | General and new-business enquiries | Footer, Contact page, Start a Project form, Hire Engineers form, Architecture Sprint enquiries |
| reach_us@ideanestx.com | Partnerships, media and press, publishing and investor enquiries | About page, games site Press kit and Publishing and partnerships pages |
| support@ideanestx.com | Existing clients, managed services and warranty support; game player and INX Store support | Managed Services page, games site footer and game pages |
| privacy@ideanestx.com | Privacy, cookie and data requests under India's DPDP Act, and newsletter data requests | Privacy, Cookie, Security and Confidentiality pages, newsletter consent text |

### Implementation notes (Claude)

- **Design tokens** live in `apps/web/src/app/globals.css` (`@theme` and `:root`), per D27. The taste kit's `system.css` no longer runs on the site (superseded note from D19).
- Verify pages against the running production build (`next start -p 3100`) at 1440 and 375 widths: no sideways scroll, one h1, no console errors, and reduced motion leaves no content hidden.
- **Live-site facts found on read (2026-11-26):** 4 case studies (below in section 8a), old URL list for redirects (section 11a). The current site uses "Senior-only" and "staffed exclusively with senior engineers" in many places, and "Build Systems That Perform" in the title and footer. Neither may carry over.

---

## How to work (Sai's process rules)

1. Build in the phase order of section 12. **One phase at a time.**
2. After each phase: stop, show what was built, how to preview it, and what's next. **Wait for approval** before moving on.
3. Use the frontend-design skill (or its principles) for all design and UI work.
4. **Content rule:** no invented clients, numbers, certifications or partner logos. Ask Sai for real content and use **clearly marked placeholders** until it arrives.
5. **Never touch the live site or the domain's DNS.** Vercel preview only until Sai says go live.

---

## 1. Project goal

Rebuild ideanestx.com as a corporate-grade IT services and consulting website. It should:

- look like an established services firm, structured the way buyers expect after comparing 50 to 100 competitor sites
- keep the INX voice: confident, precise, architectural, documented outcomes and no marketing fluff
- turn visitors into enquiries through clear service pages, case studies and contact paths
- move Games to a separate subdomain (games.ideanestx.com), built as a second app later
- keep BPO off the site for now

**The hard rule on content: every claim must be true and verifiable. No invented clients, metrics, certifications or partner logos.**

## 2. Tech stack

- **Framework:** Next.js (App Router) with TypeScript
- **Styling:** Tailwind CSS with design tokens (see implementation note on Tailwind v4)
- **Content:** MDX files in the repo for case studies, services and insights, with typed frontmatter validated by Zod
- **Forms:** server action or API route, spam protection with Cloudflare Turnstile, email delivery through Resend
- **Analytics:** GA4 (decided), plus event tracking on every call to action
- **Hosting:** Vercel, with ideanestx.com as the main domain
- **SEO:** the Next.js metadata API, sitemap.xml, robots.txt, JSON-LD (Organization, Service, Article and BreadcrumbList)
- **Quality gates:** ESLint, Prettier, Lighthouse scores of 90+ on every page, WCAG 2.2 AA accessibility

## 3. Site map

Main navigation: **Services, Industries, Case Studies, Insights, About, Careers**, plus a highlighted **Contact** button.

- `/` (Home)
- `/services` (overview of all practices)
  - `/services/technology-consulting` (includes the Architecture Sprint)
  - `/services/custom-software-development` (web, mobile, SaaS)
  - `/services/ai-intelligent-automation`
  - `/services/enterprise-applications` (CRM, ERP and system integration)
  - `/services/data-analytics`
  - `/services/quality-engineering`
  - `/services/ui-ux-design`
  - `/services/staff-augmentation`
  - `/services/dedicated-teams`
  - `/services/managed-services`
  - `/services/recruitment-talent-solutions`
  - `/services/training-technical-enablement`
- `/industries`
  - `/industries/saas`, `/industries/logistics`, `/industries/retail-ecommerce`, `/industries/hospitality`, `/industries/healthcare-technology`, `/industries/fintech`, `/industries/professional-services`, `/industries/manufacturing` (ERP, supply chain and maintenance operations)
- `/case-studies` and `/case-studies/[slug]`
- `/how-we-work` (the five-phase process and engagement models)
- `/insights` and `/insights/[slug]`
- `/about` (company, leadership, principles, credentials)
- `/careers`
- `/contact`
- Legal: `/privacy`, `/terms`, `/cookies`, `/security`, `/confidentiality`, `/accessibility`
- A redirect from `/work` to `/case-studies`, which fixes the current 404

**Footer:** practices, industries, company links, legal links, registered entity name, email, Chennai address, LinkedIn, and links to games.ideanestx.com labelled "INX Games" and to store.ideanestx.com labelled "INX Store."

### Social media integration (both sites)

- Social icons in the footer and on the Contact page: LinkedIn, Instagram, YouTube (the active accounts, D10). Only show accounts that are active.
- Embedded latest LinkedIn posts or YouTube videos on the About and Insights pages.
- Share buttons on every case study and Insights article.
- Open Graph and Twitter card tags, so links look good when shared.
- The games site links to the games' own channels where they exist, such as a YouTube channel for trailers, Instagram and Discord.
- Store all social URLs in one config file, so they can be changed in one place.

### Newsletter (both sites)

- A sign-up form in the footer of every page, on the Insights page and at the end of each article. Fields: email, plus an optional name and company.
- IT site newsletter: engineering and architecture insights, case studies and company updates. Games site newsletter: game launches, updates and new INX Store assets. **Keep them as two separate lists.**
- Use Zoho Campaigns (free plan: about 500 contacts and 1,000 emails a month, shared across both lists), connected through its API. Upgrade when contacts approach the limit.
- Double opt-in with a confirmation email, a clear consent line, and an unsubscribe link in every email, in line with India's DPDP Act.
- Track sign-ups as an analytics conversion event.

## 4. Design system

- **Feel:** corporate and premium. Lots of white space, a strict grid, and polished premium motion that supports the content (section 13).
- **Colours:** a deep navy or near-black primary, one accent colour for calls to action, and neutral greys. Keep strong contrast throughout.
- **Type:** one sans-serif family, such as Inter or Geist, with a clear scale from display down to caption. Keep the monospace eyebrow labels, like "01 / DISCOVERY."
- **Components to build first:** Header with a mega-menu for Services, Footer, Hero, SectionHeader, PracticeCard, CaseStudyCard, MetricStat, ProcessSteps, EngagementModelCard, CTABanner, LogoStrip (empty until real logos exist), Testimonial, FAQAccordion and ContactForm.
- **Imagery:** abstract system diagrams and real product screenshots. No generic stock photos of people shaking hands.
- **Motion:** premium motion graphics and animation, following section 13. All motion must respect `prefers-reduced-motion`.

## 5. Homepage content

Build the homepage as these sections, in this order.

1. **Hero.** Eyebrow: `IT SERVICES & CONSULTING · CHENNAI · GLOBAL DELIVERY`. Headline: **"Make It Perform."** (the company tagline; use it in the hero, the footer and the site title, and replace every instance of the old "Build Systems That Perform"). Subline: "INX is a technology consulting and engineering firm. We design the architecture first, then deliver software, AI and enterprise systems, led by senior engineers accountable for the result." Calls to action: **"Start a Project"** (primary) and **"Book an Architecture Sprint"** (secondary).
2. **Proof bar.** Real numbers only (D6: 8+ projects delivered, 5 games on Google Play, 4+ industries served). Leave a slot for client logos and partner badges, hidden until they exist.
3. **Practices grid.** Twelve cards, each with a one-line outcome and a link to its service page (section 6).
4. **Architecture Sprint feature.** "Fixed scope. Fixed price. Two to three weeks." List the deliverables: architecture document, risk register, stack decision record, delivery estimate and a proof of concept of the riskiest component.
5. **Selected case studies.** Three cards: industry, problem, documented outcome and a link.
6. **How we work.** The five phases: Discovery, Architecture, Engineering, Deployment and Optimization.
7. **Engagement models.** Fixed-scope project, dedicated team, staff augmentation and managed services, each with "best for" in one line.
8. **Industries strip.** Eight industries, each linking to its page.
   - **Tech stack section** sits here, between Industries and Commitments (see below).
9. **Commitments.** Full IP transfer, NDA on request before discovery, peer-reviewed and tested code, documented architecture and a post-deployment warranty.
10. **Final call to action.** "Tell us what you're building. We reply within one business day." (D12)

### Tech stack section

Homepage (between Industries and Commitments), plus a filtered version on each service page. A tabbed or filterable grid of technology logos with names, grouped by category. Animate the logos on scroll. This is a section, not a separate page. Title: **"Technologies and Platforms We Deliver."**

| Category | Technologies and platforms |
|---|---|
| Frontend | React, Next.js, Angular, Vue, TypeScript |
| Backend | Node.js, Python, Java, .NET, PHP |
| Mobile | Android (Kotlin, Java, Jetpack Compose), iOS (Swift, SwiftUI, Objective-C), React Native, Flutter, Ionic, .NET MAUI, Kotlin Multiplatform, Firebase |
| Databases | PostgreSQL, MySQL, MongoDB, Redis |
| AI and data | OpenAI, Anthropic Claude, LangChain, vector databases, Power BI |
| Cloud and hosting | AWS, Azure, Google Cloud, Vercel |
| Enterprise platforms | SAP, Salesforce, ServiceNow, Microsoft Dynamics 365, Infor MP2 (maintenance management), Zoho, Odoo, HubSpot |
| Commerce and payments | Shopify, WooCommerce, Stripe, Razorpay |
| Game and 3D (**games site only**) | Unity, Unreal Engine, Godot, Autodesk Maya, Autodesk 3ds Max, Autodesk MotionBuilder, Blender, ZBrush, Substance 3D Painter, Houdini, Three.js, ARCore, ARKit, Meta Quest SDK |

**Rule:** the list follows market demand, covering the technologies and platforms buyers most often ask for. INX delivers them through its own team and its sourcing network. **Do not use the words "expertise," "certified" or "partner" for any item unless INX is actually enrolled or certified.**

## 6. Services: the practice list and copy

Every service page uses the same template: hero (name plus outcome), the problems we solve, what we deliver, how the engagement runs, technologies, related case studies, FAQs (four to six) and a call to action.

> ⚠️ **For Sai to check (D18):** the PDF's table was scrambled when extracted. The mapping below was rebuilt by matching each list in order. Please confirm or correct each row.

| # | Practice (page) | One-line positioning | Core offerings |
|---|---|---|---|
| 1 | Technology Consulting | Architecture and technical strategy before a line of code is written. | Architecture Sprint, technical due diligence, modernization roadmaps, build-versus-buy advice |
| 2 | Custom Software Development | Web, mobile and SaaS products engineered for production. | Web platforms, React Native and native iOS and Android apps, multi-tenant SaaS, APIs |
| 3 | AI & Intelligent Automation | AI systems built for production, with human review and audit trails. | LLM integration, RAG pipelines, document intelligence, workflow automation, AI agents |
| 4 | Enterprise Applications | CRM, ERP and business systems that fit how you operate. | CRM and ERP implementation and customization, system integration, data migration, and business process operations run on enterprise platforms: Procure to Pay (P2P), Order to Cash (O2C) and Record to Report (R2R) on SAP, Microsoft Dynamics 365 and Salesforce; maintenance operations and work orders on Infor MP2; and IT service desk and ticketing operations on ServiceNow |
| 5 | Data & Analytics | Turn operational data into decisions. | Data pipelines, warehousing, dashboards and reporting |
| 6 | Quality Engineering | Release with evidence, not hope. | Test strategy, automation, performance and security testing |
| 7 | UI/UX & Product Design | Interfaces designed for real users and built for handoff. | Product discovery, UX research, design systems, accessibility |
| 8 | Staff Augmentation | Vetted engineers added to your team, fast. | Individual specialists, team extension, contract-to-hire |
| 9 | Dedicated Teams | A full delivery team that works as your own. | Cross-functional pods, offshore development centre setup |
| 10 | Managed Services & Support | Keep production systems healthy after launch. | Application support, maintenance, monitoring, SLA-based retainers |
| 11 | Recruitment & Talent Solutions | The right technical hires, sourced and screened. | Permanent hiring, technical screening, leadership and niche-skill search |
| 12 | Training & Technical Enablement | Upskill teams on the technologies they run. | Corporate technical training, platform training (SAP, ServiceNow, Salesforce and others), internships, hackathons |

Service names use the terms buyers search for. The INX voice goes in the descriptions, not the names.

## 7. Staff augmentation page: specific requirements

This page has its own conversion path, because staff augmentation buyers act differently from project buyers.

- **Roles available:** a grid of roles such as React, Node.js, Java, Python, .NET, React Native, iOS, Android, DevOps, QA automation, data engineer, AI/ML engineer, UI/UX designer, SAP consultants (functional and technical), Salesforce developers and admins, ServiceNow developers and admins, Microsoft Dynamics 365 consultants, and 3D artists and game developers.
- **Process in four steps:** share the requirement, receive shortlisted profiles, interview, onboard. State realistic timelines only.
- **Models:** hourly, monthly and contract-to-hire.
- **Commitments:** replacement if a placement doesn't work out, NDA and IP assignment, and timezone overlap.
- **Form:** "Hire engineers" with fields for role, seniority, number of people, start date, duration and timezone.

**Decision:** the site says **"senior-led," not "senior-only."** Replace every instance of "senior-only" and "staffed exclusively with senior engineers" across all pages, including About and How We Work.

## 8. Other pages

- **Case studies:** keep the current format: challenge, approach, implementation details, outcomes and technologies. Add filters for industry and practice. Use real projects only, five to six at launch (D11: migrate the 4 existing + at least 3 use cases per industry). Every outcome must be one the client would confirm.
- **Industries:** one page per industry with typical challenges, what INX builds for that industry, and related case studies. Only claim industries where at least one real project exists, or where the team has direct experience.
- **How we work:** the five phases in detail, engagement models compared in a table, and what the client receives at each phase.
- **About:** company story, leadership (Sai Vignesh Purushothaman, Founder & Director, with photo, biography and LinkedIn link; D50), principles, delivery model, credentials and the legal entity. Aim the copy at growth-stage companies and funded startups as well as enterprises.
- **Insights:** technical articles and architecture write-ups. Launch with three posts minimum, then publish at least two a month.
- **Careers:** culture, open roles and a general application form.
- **Contact:** a qualifying form (name, company, email, service needed, budget range, timeline, message), office address, email, and a booking link for a 30-minute discovery call. **Do not show any phone number on either site for now.** An AI agent phone line may be added later.

### 8a. Existing case studies on the live site (read 2026-11-26)

All four withhold the client name ("withheld by agreement"). No quotes or testimonials exist.

1. **Platform Consolidation for a Multi-Location F&B Group** — `/case-studies/multi-location-platform-consolidation`. Hospitality / F&B, 40+ locations. Outcomes: onboarding 3 weeks → 4 days; inventory reporting overhead about −60%; 8 more locations opened without engineering work. Stack: Next.js, Node.js, PostgreSQL, Redis, Stripe Connect, WebSocket, React.
2. **Performance and Architecture Remediation for a Compliance SaaS Platform** — `/case-studies/compliance-saas-performance-remediation`. SaaS / FinTech. Outcomes: p95 1.8 s → 240 ms; release cycle 6 → 2 weeks; passed a later security audit with no data-isolation findings. Stack: React, Node.js, PostgreSQL, Redis, CQRS, RLS.
3. **Document Intelligence Pipeline for a Professional Services Firm** — `/case-studies/document-intelligence-pipeline`. Professional services, 2,000+ docs/week. Outcomes: classification 8 min → under 45 s; reviewer throughput about 40 → 110 per day; regulatory audit at 6 months with no findings. Stack: Python, OpenAI API, Next.js, PostgreSQL, Docker.
4. **Dispatch and Tracking Platform for a Last-Mile Logistics Operator** — `/case-studies/dispatch-tracking-platform`. Logistics, 200+ drivers. Outcomes: vehicle utilisation +23% in 60 days; SLA 78% → 94% in 90 days; dispatch coordination time about −40%; legacy system decommissioned on schedule. Stack: React Native, Next.js, Node.js, PostgreSQL, WebSocket.

Full text was captured during the phase 1 site read. Re-fetch from the live pages when building phase 6.

## 9. Credibility section rules

Build a Credentials block on the About page and a smaller strip on the homepage. Show only what is real.

- Company registration: IDEANEST X PRIVATE LIMITED, with CIN (D7).
- DPIIT Startup India recognition and Udyam MSME registration, once received.
- Partner programs actually joined, shown at the real tier, for example "Microsoft AI Cloud Partner Program member." No vendor logo unless enrolled.
- Clutch or GoodFirms rating widget, once reviews exist.
- Google Play: links to the five published INX games, on the games subdomain.

Leave each item as a component with an on/off flag, so new credentials go live with one change. **At launch, all partner/credential flags are OFF (D16)**; only the company registration (a fact) shows.

## 10. Games subdomain (phase 10, after the IT site is live)

Build games.ideanestx.com later, as a separate Next.js app in the same repo (monorepo). It must NOT look like the corporate IT site: it gets its own design system, built for players and studios.

- Home with the five published titles, each with Google Play links, screenshots and real download counts.
- Game development services: backend engineering for multiplayer, economy and live operations.
- Immersive technology: AR, VR and interactive 3D, clearly labelled as internal demos until a client project exists.
- An INX Store section linking to store.ideanestx.com: a featured strip of 3D assets and UI kits for game developers, a "Visit the Store" button in the main navigation, and store links on game pages wherever the assets were used.

**Games site design (separate from the IT site):**

- Feel: bold, energetic and playful, like a game studio, not a consulting firm.
- Colours: dark backgrounds with vivid neon or saturated accent colours, taken from the games' own art.
- Type: a display font with character for headings, plus a clean sans-serif for body text.
- Visuals: full-screen gameplay trailers and GIFs, character and environment art, and screenshots as the main imagery.
- Motion: animated title cards, parallax art layers, glitch or particle effects, hover sounds that are off by default, and a 3D showcase of game assets.
- Layout: each game gets a hero banner with a trailer, a "Get it on Google Play" button, features, screenshots and ratings.
- Shared with the IT site: only the INX logo in the footer, a link back to ideanestx.com, and the legal pages.
- Accessibility and performance: same standards as the IT site, with videos lazy-loaded and reduced-motion respected.

**Additional games site pages:**

- Game services for studios: full-cycle game development, co-development, 3D art and animation, porting, LiveOps, game QA and testing, game backend engineering, and AR and VR development. Each service gets a section with deliverables and a "Start a project" form.
- Studio: the INX Games story, team, tools and pipeline, and how the studio works with clients.
- Press kit: logos, key art, screenshots, trailers and a fact sheet for each game, all downloadable.
- Publishing and partnerships: a page for publishers, brands and investors, with a contact form.

**Games credentials:**

- Live at launch: the official "Get it on Google Play" badge on every game page, following Google's badge guidelines.
- Planned, shown only once joined: Unity Asset Store publisher, Fab (Epic) seller, NVIDIA Inception, Microsoft for Startups, AWS Activate, Meta Quest developer program, Google Play Indie Games Accelerator, Game Developers Association of India membership, and Unity and Autodesk individual certifications.
- Build each as a component with an on/off flag, the same as the IT site's credentials.

## 11. SEO and performance

- One target keyword per page, such as "staff augmentation company in Chennai" or "RAG development services."
- Unique title and meta description per page, Open Graph images and canonical URLs.
- 301 redirects from every old URL to its new page.
- Google Search Console and Bing Webmaster set up at launch.
- Images in AVIF or WebP, fonts self-hosted and the main content loading in under 2.5 seconds.

### 11a. Old URLs on the live site (for 301 redirects, read 2026-11-26)

`/work` (404 today) · `/services` · `/case-studies` (+ 4 slugs above) · `/products` · `/games` · `/labs` · `/store` · `/insights` (+ 15 article slugs) · `/about` · `/industries` · `/technologies` · `/partnerships` · `/careers` · `/contact` · `/expertise` · `/our-process` · `/engagement-models` · `/why-inx` · legal pages (same paths).
Old service slugs: `/services/web-development`, `/services/mobile-app-development`, `/services/saas-custom-software`, `/services/ai-automation`, `/services/game-development`, `/services/ui-ux-product-design`, `/services/system-integrations`, `/services/dedicated-development-teams`, `/services/recruitment-talent-solutions`, `/services/training-technical-enablement`.
Old industry slugs: `/industries/saas-development`, `/industries/healthcare-software-development`, `/industries/fintech-software-development`, `/industries/ecommerce-development`, `/industries/gaming-software-development`.
Old insight slugs: `why-operational-context-matters`, `engineering-discipline-at-scale`, `deployment-systems-not-release-events`, `why-internal-tools-fail-adoption`, `technical-debt-compounds-faster-than-growth`, `what-to-look-for-custom-software-development-company`, `when-to-build-custom-software`, `staff-augmentation-vs-outsourcing`, `mvp-development-what-it-actually-means`, `product-engineering-what-it-means`, `saas-multi-tenancy-architecture-decisions`, `staff-augmentation-when-it-works`, `how-to-choose-saas-development-partner`, `software-development-outsourcing-what-goes-wrong`, `mvp-to-production-the-transition-no-one-plans-for`.
The redirect map is finalised in phase 7.

## 12. Build phases

1. Set up the repo, stack, linting and design tokens. Build the component library.
2. Define the content model: MDX schemas for services, case studies, industries and insights.
3. Build the layout, header with mega-menu, footer and all routes as empty templates.
4. Build the homepage.
5. Build the service page template, then the twelve service pages.
6. Build case studies, industries, how we work, about, careers and contact.
7. Add forms, analytics, SEO, redirects and the legal pages.
8. Test accessibility, performance and mobile layouts, then deploy to a Vercel preview for review.
9. Go live on ideanestx.com (**only when Sai says go**).

After the IT site is live, build games.ideanestx.com as **phase 10**, following section 10, with its own design system and the same review-after-each-phase process.

## 13. Motion and animation

The site should feel premium and alive, without slowing it down or distracting from the content.

- **Claude Code skill:** install Anthropic's frontend-design skill before starting phase 1, and use it for every page.
- **Libraries:** Motion (formerly Framer Motion) for reveals, hover states and page transitions. GSAP with ScrollTrigger for scroll-driven sequences. Lenis for smooth scrolling. React Three Fiber for 3D elements.
- **Hero:** an animated 3D or generative system visual, such as connected nodes forming an architecture, that reacts to cursor and scroll.
- **Five-phase process:** a scroll-driven sequence that animates through Discovery, Architecture, Engineering, Deployment and Optimization.
- **Proof numbers:** count up when they scroll into view.
- **Case study cards and practice cards:** hover lift, image or diagram reveal, and smooth transitions into the detail page.
- **Section entries:** staggered fade and rise on text and cards.
- **Performance budget:** load 3D and GSAP only on the pages that use them. Keep Lighthouse at 90+ and the main content loading in under 2.5 seconds. Provide a static fallback for the 3D hero on low-power and mobile devices.
- **Accessibility:** with reduced motion turned on, show final states with no animation.

## 14. Launch checklist: what Sai provides

- [x] Logo file (raster; rebuilt as SVG by Claude)
- [ ] Brand colours and fonts (Claude proposes, Sai approves)
- [ ] Domain and hosting access for the switch-over at launch
- [x] Email addresses that receive form enquiries (see decisions log). [x] CRM: Zoho CRM
- [x] Headshot, title, biography and LinkedIn URL of Sai Vignesh Purushothaman (D50)
- [ ] Privacy policy aligned with India's DPDP Act, plus a cookie consent notice for analytics
- [x] Booking link for discovery calls (Zoho Bookings, 30-minute Project Discovery; D53)
- [x] Portfolio and additional case studies supplied (D51, D52)
- [x] Registration and partner credentials at launch: CIN only, no partner programs
- [ ] Google Play links and download counts for the five published games

## 15. Open questions

- ~~Case studies~~: migrate the 4 existing ones; Sai provides the rest during the build (D11).
- ~~Senior-led~~: decided, "senior-led" throughout.
- ~~Partner programs at launch~~: none (D16).
- ~~Insights authorship~~: Sai, using Claude (D17).
- Industries: which of the 8 industries does INX have a real project or direct experience in? (Brief: only claim those.) Sai asked for at least 3 use cases each; confirm all 8 stay.
- ~~Discovery booking link~~: supplied (D53).

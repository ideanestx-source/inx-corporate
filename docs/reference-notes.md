# Reference notes: layout and feature spec for the INX rebuild

> **What this is.** The design and feature spec for rebuilding ideanestx.com on the *layout language* of the reference site (www.bcg.com). It was studied read-only on 2026-12-01 at 1440, 1920 and 375 px. The inventory is in `docs/reference-sitemap.md`.
>
> **What we take:** grid, spacing rhythm, page templates, module anatomy, navigation model, interaction patterns and feature set.
> **What we never take:** the logo, name, colours (no green of any shade), photographs, illustrations, icons, copy, people, trademarks or code. The reference's typefaces, light 300 heading weight, frosted-glass styling and radii are **style**, so they stay out too (Sai, 2026-12-01: "the reference website is just layout not theme or font or style"). INX keeps:
> - its own palette: warm ground `#f6f5f1`, ink `#0c0c10`, night bands `#09090c`, and the logo gradient `#00a6ff → #0a33ff → #5a1fff → #c200f2` as the only colour;
> - its own type: Newsreader display with italic emphasis, Manrope text, JetBrains Mono labels;
> - its black pill buttons and current radii.
>
> Nothing on the site may suggest an affiliation with the reference firm. All markup and CSS are original.

---

## 1. Grid, spacing and type scale

### Grid (adopted)
| Token | Reference | INX value |
|---|---|---|
| Side gutter | 16 / 40 / 80 px (mobile / tablet / desktop) | `--gut: 16px` → `40px` at ≥768 → `80px` at ≥1280 |
| Container | Fully fluid, no max width | Fluid, capped at `--max: 1600px` so lines stay readable on 2560 screens (a deliberate deviation) |
| Columns | 12, gap 24 (headers, promos) / 16 (card lists) / 8 (mobile) | `.grid-12` with gap 24px; card grids gap 16px, 12px on mobile |
| Content band | Most modules span 9 of 12 columns; the right 3 are left for a floating widget | `.span-9` for text-led modules; full 12 for media, carousels and card rails |
| Reading measure | Paragraphs 738 px (~78 ch), figures and headings 949 px, left-aligned | `--measure: 68ch` for paragraphs, `--measure-wide: 60rem` for headings and figures, left-aligned in articles so a sticky rail fits on the right |
| Breakpoints | 390, 768, 1024, 1440, 1920 | 768, 1024, 1280, 1600 (mobile-first). Hover effects gated by `(hover:hover) and (pointer:fine)` |
| Section rhythm | 32 px (mobile), 56 px (1440), 72 px (1920) top and bottom on every module | `--section: clamp(56px, 7vw, 112px)`. Tighter than INX's current 80–148 px, matching the reference's denser module stack |

### Type scale (INX faces; only the hierarchy and step ratios are taken)
| Role | Reference (desktop / mobile) | INX |
|---|---|---|
| Page H1 | 86 / 38 | `.h1` `clamp(40px, 5.6vw, 84px)` Newsreader 400, italic-600 emphasis |
| Article H1 | 76 / 32 | `clamp(34px, 4.6vw, 68px)` |
| Section H2 | 52 / 28 | `.h2` `clamp(30px, 3.6vw, 52px)` |
| Card title, large | 44 | 32–44 Newsreader |
| Card title | 24–28 | 20–26 Manrope 600 / Newsreader |
| Lead subtitle | 28 / 18 | `.lead` `clamp(18px, 1.8vw, 24px)` |
| Body | 20/26 / 15 | 17/1.6 (18 in articles) |
| Eyebrow / meta | 12–14 bold uppercase | JetBrains Mono 12–13, sentence case (INX label style) |
| Big stat | 86 / 38 | `clamp(44px, 6vw, 88px)` Newsreader |

## 2. Header, menu and search

### Reference behaviour
- Two (on section pages, three) **floating pill clusters** fixed 40 px from the top: menu + logo on the left, search + log in on the right. A centre **section sub-nav pill** ("SECTION: Overview | Latest thinking | Experts") shows the current page highlighted. On mobile it becomes a strip under a solid bar that reads as a breadcrumb.
- The header never hides or shrinks on scroll.
- **No inline nav at any width.** The menu is one full-screen panel, opened by click. It slides up (0.3 s) while the pills merge into a full-width bar with search inside it.
  - A 475 px left rail lists the groups with their children always expanded.
  - The right pane shows the selected group's title, a one-line description and a 2-column link list.
  - Level 3 slides everything left (0.5 s) and shows a featured promo panel: image, title, "Visit page", and a "Within X" sub-link list.
- **Mobile:** the same component as a full-screen drawer, with search as the first row and a 64 px back-arrow column on drill-down levels.
- **Search:** desktop expands inline from the right pill, with a typeahead listbox below. Empty state shows nothing.
- **Weaknesses we fix:** no Escape, no focus trap, `javascript:void` items with no `aria-expanded`, a 0.8 px focus ring.

### INX spec
- **Header.** Fixed and floating, inset by the gutter (16 px on mobile).
  - **Left cluster:** Menu button (icon + "Menu" label on ≥1024) and the INX logo.
  - **Centre cluster (≥1024):** the 4 primary links (Services, Industries, Case studies, Insights). Each opens the same panel at that group. This is an INX deviation for discoverability.
  - **Right cluster:** Search (icon + `Ctrl K` hint), an "Ask INX" chat button, and the black "Contact" pill. There is no login, because INX has no accounts.
  - Clusters use INX surfaces: an opaque paper pill with a hairline border and the INX soft shadow, not frosted glass.
  - The header stays visible and never hides.
- **Section sub-nav** (`SectionBar`). On service, industry, about and careers pages, a strip below the hero with the section label and sibling links; the current item is highlighted. On mobile it scrolls horizontally. It replaces today's in-page `SectionNav`, which becomes "On this page" anchors inside it.
- **Menu panel** (`MegaMenu`). Full-screen, opened by click; it slides up in 0.3 s, or appears instantly with reduced motion. Page scroll is locked.
  - **Left rail (~420 px):** groups Services · Industries · Case studies · Insights · How we work · Company (About, Offices, Careers, Contact).
  - **Right pane:** group title, a one-line description and a 2-column link list (Services shows its 3 practice groups as column heads).
  - **Promo panel:** the featured item for the group: the Architecture Sprint for Services, the latest case study for Case studies, the newest article for Insights.
  - **Mobile:** full-screen drawer, search row first, groups as drill-down levels with a back button, and a Contact CTA at the bottom.
  - **Accessibility:**
    - `<button aria-expanded aria-controls>` on the trigger;
    - `role="dialog" aria-modal` on the panel, with a focus trap;
    - Escape closes and returns focus to the trigger;
    - arrow keys move within the rail;
    - visible 2 px focus ring.
- **Search** (`SearchOverlay`). Opened by the header button, the `/` key or `Ctrl/⌘ K`. It is a centred dialog (a sheet on mobile).
  - Input with live results grouped by type (Services, Industries, Case studies, Insights, Pages), with keyboard ↑/↓/Enter.
  - **Empty state:** popular searches and quick links.
  - Escape and the × button close it. "See all results" goes to `/search?q=`.
  - The index is built at build time from the typed content (no third-party search, no network calls).

## 3. Template anatomy

Each template lists the reference anatomy (layout only), followed by INX's version.

### 3.1 Home
- **Reference:** centred eyebrow and serif title above an autoplay coverflow carousel of insight cards (pause/prev/next) → spotlight pill bar of topic links → dark promo strip → client-impact carousel (first card double width, stat chip, bleeds off the right edge, dots) → tinted AI feature band with an animated visual → bento (1 tall and 2 stacked tiles) → locations band → careers block (outline + filled buttons) → dark newsletter band with an overlapping sign-up card → footer.
- **INX:**
  1. **Hero.** "Make It Perform." H1 with the INX lead and CTAs, keeping the existing HeroStage art.
  2. **Spotlight bar.** "In focus" plus 3 links (Architecture Sprint, AI & intelligent automation, Staff augmentation).
  3. **By-the-numbers.** The three allowed figures (8+ projects delivered, 4+ industries served, 5 games on Google Play).
  4. **Night promo strip.** The Architecture Sprint, the only place "fixed price" appears.
  5. **Case-study carousel.** The 4 real case studies; the first card is wide; stat chips use BRIEF 8a figures only. Prev/next + dots; bleeds off the right edge.
  6. **Capabilities band.** The existing CapabilityTabs.
  7. **Ask INX feature band.** Text on the left, a chat-preview visual on the right.
  8. **Featured insights carousel.** The 4 real articles, with prev/next and no autoplay.
  9. **Bento.** How we work (tall), Industries, Careers.
  10. **Offices band.** Chennai and Avadi from `config/site.ts`.
  11. **Newsletter band.** A night band with an overlapping sign-up card. It works only with Zoho keys; otherwise it shows a "not yet connected" state.
  12. **Final CTA.** "Tell us what you're building. We reply within one business day."

### 3.2 Section index (hub of hubs): `/services`, `/industries`
- **Reference:** text-only page lead (H1 + subtitle) → 3-column grid of square topic tiles (image top, title; on hover the image gives way to description + "Learn more"; 2-up on mobile) → filterable insight rail (facet dropdown, 4-column cards, "View more") → two-up promo pair cross-linking to the sibling index.
- **INX:** text-only lead → **topic tile grid** (services grouped by the 3 practice groups; 8 industry tiles with the existing photos) → **"Latest thinking" rail** (insights for that section) → **two-up promo pair** (Services ↔ Industries, How we work ↔ Case studies) → final CTA.

### 3.3 Topic hub: `/services/[slug]`, `/industries/[slug]`
- **Reference:** a flexible module stack: page lead with rounded media → service tiles → by-the-numbers → rich text → expandable icon cards → accordion → dark banner CTA → client-success carousel (with an anonymised outcomes panel) → product carousel → experts grid → news cards → wide insights carousel → AI promo → "Explore more" (1 large and 2 stacked split cards). Sub-pages add a parent chip above the H1.
- **INX** (service): page lead with a **parent chip** (practice group) → section bar → "what it is" → **expandable cards** (what INX delivers) → steps (how it runs) → **banner CTA** (Sprint or contact) → **case carousel** (related real case studies) → tech tiles (not partnerships) → **accordion FAQ** → **Explore more** (related services) → final CTA.
- **INX** (industry): page lead with parent chip → section bar → challenges (expandable cards) → what INX builds → case carousel (real only) → use cases (*Placeholder: to be supplied by INX*) → Explore more → CTA.
- **Not used:** the experts grid (until bios exist), news cards, the product carousel and event promos.

### 3.4 Insights index: `/insights`
- **Reference:** text lead → 3 facet dropdowns (nested options; the choice reloads with a bookmarkable `?fi0=` URL; no chips, no sort) → 4-column grid of full-image cards with a text panel (type eyebrow, date, title, clamped description) → "View more" load-more (+8) → promos → curated carousel with pause and dots → inline newsletter.
- **INX:** text lead → **filter bar** with 2 dropdowns (Practice, Industry), synced to `?practice=&industry=` so results can be bookmarked → result count (aria-live) → 3-column cards → load more (hidden until there are more than 9) → inline newsletter card.

### 3.5 Article: `/insights/[slug]`
- **Reference:**
  - Hero: tag pill, H1, byline, meta (type · date · N min read), and a wide rounded image. On desktop it pins for about 1200 px while a "Key takeaways" card fades in.
  - Body: left-aligned 738 px measure with wide figures.
  - Sticky right toolbar: save, PDF, share (email, copy link with toast, social), subscribe, AI summary. On mobile it becomes a bottom pill bar.
  - Inline topic newsletter at about 30% depth, then author cards and a related carousel. Article JSON-LD. No TOC, no progress bar.
- **INX:**
  - **Hero:** practice chip, H1, meta (Article · date · N min read), draft marker.
  - **Key takeaways card** at the top of the body (static; no scroll-pinning, which is heavy and hurts reduced motion).
  - **Body:** left-aligned, 68ch.
  - **Sticky right rail (≥1024):** share (copy link with a toast, LinkedIn, X, email), Print / save as PDF (print stylesheet), "Ask INX about this article". On mobile the rail becomes a **bottom action bar**.
  - **Reading progress bar** (thin gradient), an INX improvement.
  - Inline newsletter card about 30% in (only when Zoho is configured; otherwise omitted).
  - Related insights and a related case study, then the final CTA.
  - JSON-LD: Article plus BreadcrumbList.
  - Author cards are omitted until bylines are confirmed.

### 3.6 Case study: `/case-studies`, `/case-studies/[slug]`
- **Reference** (hub): text lead → featured case carousel → library with 2 facet dropdowns (industry, capability) and load more.
- **Reference** (page): industry chip, "Client impact" eyebrow, long benefit-led H1, summary, rounded hero image → **The obstacle** → pull quote → **The approach** as a vertical tab explorer → second quote → **The result** as a white 2-column outcomes panel with bold figures → closing text → experts and related services.
- **INX** (hub): text lead → featured carousel (4) → filter bar (Industry, Practice; URL-synced; count announced) → card grid.
- **INX** (page): industry chip + "Case study" eyebrow, H1, summary, the headline before/after bars already in content → **The challenge** → **The approach** as a vertical **tab explorer** (one tab per approach step; becomes a select on mobile) → **Implementation** → **The result** as an outcomes panel (BRIEF 8a figures only) → technologies (not partnerships) → share → related case studies carousel → Explore more (related services) → CTA.
- **Pull quotes are omitted:** there are no real testimonials.

### 3.7 About pages: `/about`, `/about/offices`, `/how-we-work`
- **Reference** (overview): full-bleed photo lead → by-the-numbers → rich text → **expertise explorer** (segmented control over a tinted panel with a scrolling list and a detail card) → case carousel → banner → insights carousel → recognition → Explore more. A sub-nav pill runs across the About pages.
- **INX `/about`:** page lead → section bar (About · How we work · Offices · Careers) → by-the-numbers (allowed figures) → story → principles → **expertise explorer** (Services / Industries segments; a select on mobile) → leadership (2 cards with *Placeholder: to be supplied by INX* photos and bios) → credentials (only the company registration) → Explore more → CTA.
- **INX `/how-we-work`:** section bar → lead → 5 phases → engagement-models comparison table → commitments → CTA.

### 3.8 Offices: `/about/offices` (new)
- **Reference:** text lead → region tabs (a select on mobile) over a 4-column grid of text-only address cards. The office page has a photo with an address card and a map-pin link that opens Maps in a new tab; no embedded map.
- **INX:** lead → 2 **office cards** (Chennai, Avadi) from `config/site.ts`: address, email, and an "Open in OpenStreetMap" link (outbound; sets no cookies). Then a **map panel**:
  - Without Functional consent: a placeholder card explaining that the map loads from OpenStreetMap, with "Allow functional cookies and show map".
  - With consent: an embedded OpenStreetMap iframe.
  - No phone numbers. Region tabs are dropped because there are only 2 offices.

### 3.9 Careers: `/careers`, `/careers/[slug]` (role detail, new)
- **Reference:**
  - Landing: hero with search → job cards → teams → culture → "Ready to apply?".
  - Listing: left facet rail with checkbox counts, sort, and numbered pagination (10 per page); filters vanish on mobile.
  - Detail: H1, label/value meta (location, category, ID), Apply above the fold, description, a second Apply, similar jobs. JobPosting JSON-LD. An auto-opening chatbot, which **we avoid**.
- **INX `/careers`:**
  - section bar → lead → culture → **open roles**:
    - keyword field + filter selects (Team, Location, Type) with counts, URL-synced;
    - result rows (title, meta line, "View role");
    - selects stack on mobile, so filters never vanish;
  - → how we hire (steps) → general application form (CV upload) → FAQ accordion → CTA.
- **Roles data:** `content/roles.ts` holds `OPEN_ROLES: Role[]`, which is **empty** until Sai supplies real openings. The listing then shows a labelled placeholder and "Send a general application". The filter UI renders only when roles exist.
- **INX `/careers/[slug]`:** H1, a meta block (Location · Team · Type · Experience), "Apply for this role" above the fold, description sections, a second Apply that opens the application form pre-filled with the role, and similar roles.
  - **JobPosting JSON-LD only for real roles.** With no roles there are no role pages: `generateStaticParams` returns a single reserved slug that renders `notFound()`, because Next.js needs at least one param under cacheComponents.

### 3.10 Contact: `/contact`
- **Reference:** no page; a modal form (name, email, title, company, region, category, message, Turnstile; submit disabled until valid).
- **INX:** keeps a **page**, because the brief requires `/contact` with its qualifying form, all four emails and both offices. "Contact" buttons across the site link there (no modal, so there is one form to maintain and the page can be shared and works without JS).
  - The form keeps the category idea: an enquiry type.
  - Submit is always enabled, with a validation summary on submit (more accessible than a disabled button).
  - Chat handoff pre-fills the message from `?summary=` after the visitor confirms in chat.

### 3.11 Search: `/search`
- **Reference:** disallowed by robots.txt, so it was not studied beyond the interface.
- **INX:** H1 "Search", an input pre-filled from `?q=`, results grouped by type with counts, a type filter, and an empty state with suggestions. Client-side, using the same index as the overlay. The page is `noindex`.

### 3.12 Legal: `/privacy`, `/terms`, `/cookies`, `/security`, `/confidentiality`, `/accessibility`
- **Reference:** the article text column; no TOC, no anchors, no visible last-updated date, links not underlined.
- **INX (fixing those gaps):** a lead with "Last updated" → **sticky TOC** (a left rail on desktop, a collapsible "On this page" on mobile) → sections with heading anchors → underlined links. `/cookies` also embeds the **preference centre** (section 5).

### 3.13 404
- **Reference:** a standard lead plus a paragraph linking to contact, home, publications and careers.
- **INX:** the same idea: H1, a search button, and quick links (Services, Case studies, Insights, Contact).

## 4. Cards, filters, carousels and pagination

| Component | Reference anatomy | INX build |
|---|---|---|
| **Topic tile** | Square tile; image strip + title; hover swaps to description + CTA; 2-up on mobile | `TopicTile`: INX paper card, art strip, title; hover/focus reveals the description + "Explore". On touch the description is always visible |
| **Insight card** | Full-image portrait; category chip; text panel with type · date, title, clamped description | INX tone art top, practice chip, mono meta (type · date), serif title, 3-line clamp |
| **Case card** | Image; stat badge; caption panel; first card double width | `StoryCard` restyled: tone art, **stat chip** (BRIEF 8a figure), industry chip, title; `wide` variant |
| **Explore more** | 1 large + 2 stacked split cards (text half + image half) | `ExploreMore`: 3 links from related services, industries or case studies |
| **Two-up promo pair** | Two text promos cross-linking sibling indexes | `PromoPair` |
| **Banner CTA** | Dark rounded panel: title left, text + CTA right | `Banner` (night panel, gradient hairline) |
| **By-the-numbers** | 3–4 big stats + captions | `Stats`: the 3 allowed figures only |
| **Tab explorer** | Segmented control → list + detail card; accordion/select on mobile | `TabExplorer`: ARIA tabs (roving tabindex, arrow keys); a `<select>` on mobile |
| **Expandable cards** | Cards collapse to icon tabs + detail panel | `ExpandCards`: disclosure cards with `aria-expanded` |
| **Accordion** | `details/summary`, +/− | `Faq` (existing), restyled |
| **Carousel** | Drag/swipe, bleeds off right edge, dots, pause on autoplay | `Carousel`: CSS scroll-snap + prev/next + position label, keyboard operable, no autoplay, no library |
| **Filters** | Dropdown facets; bookmarkable URL; load-more | `FilterBar`: native selects synced to the URL, aria-live count, "Clear filters" |
| **Pagination** | Load more (insights), numbered pages (careers) | Load more (+9) for insights and cases |
| **Pull quote** | Rounded card, quote glyph, cite | Not used (no real testimonials) |
| **Contact cards** | Squircle photo, name, title, email icon | `PersonCard` for the 2 leaders with placeholder photos |

## 5. Cookie banner and preference centre

- **Reference:** a vendor CMP shown as a centred modal over a 40% backdrop. "Accept all" and "Essential only" are equally prominent, plus a "View details" link. The preference centre has 3 rows with toggles, but the **optional toggles are pre-set ON**. On mobile the buttons sit below the fold. It has no focus trap and no Escape, and a choice reloads the page. A footer link reopens it.
- **INX spec** (`ConsentProvider`, `CookieBanner`, `PreferenceCentre`):
  - **Layout:** a bottom sheet on mobile (buttons always visible) and a bottom-left card (max 460 px) on desktop. Focus-trapped while open; focus moves to its heading on first view.
  - **Buttons:** **Accept all**, **Reject non-essential** and **Manage preferences**: the same size and the same style, so none is visually preferred.
  - **Categories:** Necessary (always on, "Required"), Analytics, Functional and Marketing. Optional categories are **off by default** and use `role="switch"` toggles.
  - **Storage:** a first-party cookie `inx_consent` holding `v1.<a><f><m>.<timestamp>`, versioned so that changing the version asks again. It lasts 180 days, with `SameSite=Lax` and `Secure` on https.
  - **Consent Mode v2:**
    - Defaults are set by an inline script in `<head>` before anything else: `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage` and `functionality_storage` = `denied`, `security_storage` = `granted`.
    - It updates on choice, with no reload.
    - GA4 (`NEXT_PUBLIC_GA_ID`) loads **only after** Analytics consent, so no Google request happens before then.
  - **Behaviour:** Escape = "Reject non-essential". A footer button, "Cookie preferences", reopens the centre. `/cookies` embeds the same centre inline.
  - **Gated items:** the map (Functional) and GA4 (Analytics). Marketing is unused at launch and stays listed for transparency.

## 6. Footer
- **Reference:** a warm-neutral panel; large tagline; one short 2-column list of big links; a "How can we assist you?" block with a Contact button; language switch; a bold legal row including "Cookie preferences"; social icons; fine print. No sitemap columns.
- **INX:** a night footer, keeping the INX theme.
  - **Row 1:** "Make It Perform." tagline, a big-link list (Services, Industries, Case studies, Insights, How we work, About, Offices, Careers), and a "How can we help?" block with a Contact button and the general email.
  - **Row 2:** a compact newsletter form, both office addresses and social icons (from `config/socials.ts`).
  - **Row 3:** the legal row (Privacy · Terms · Cookies · Security · Confidentiality · Accessibility · **Cookie preferences**), the legal entity and CIN from `config/site.ts`, and the copyright.
  - **Back to top** button.
  - There is no language switch, because the site is English only.

## 7. Mobile nav (375)
- Header bar: Menu, logo, Search and Contact.
- Full-screen drawer: search row → groups (tap to drill down, back button) → Contact CTA → emails.
- The section bar scrolls horizontally.
- Article rail → bottom action bar.

## 8. Motion
- **Reference:**
  - buttons: label slides and the arrow wraps (0.35 s); underline wipe with overshoot (0.5 s)
  - cards: the panel grows on hover (0.3 s)
  - menu: slides up (0.3 s); levels slide (0.5 s)
  - hero: carousel autoplay
  - ambient video; no scroll reveals
  - no `prefers-reduced-motion` handling
- **INX:**
  - Keep the existing restrained PageFx reveal; it is short and fully disabled with reduced motion.
  - Add the arrow-wrap on pill buttons, the underline wipe on text links (INX easing), the tile hover reveal and the menu slide.
  - All motion sits behind `prefers-reduced-motion: no-preference`. Nothing autoplays.

## 9. Interactive features: reference → INX

| Reference feature | Reference location | INX page / feature | Status |
|---|---|---|---|
| Floating header clusters | Global | `Header` | Build (INX style, opaque) |
| Section sub-nav pill | Topics, About, Offices | `SectionBar` on services, industries, about group, careers | Build |
| Full-screen click mega menu with drill-down + promo | Global | `MegaMenu` | Build (+ Escape, focus trap, ARIA) |
| Inline search with typeahead | Header | `SearchOverlay` (`/`, Ctrl/⌘K) + `/search` | Build (client-side index) |
| Login / account, save for later | Header, articles | — | **Not needed** (no accounts) |
| Coverflow hero carousel | Home | Featured insights carousel | Build (manual, no autoplay) |
| Spotlight link bar | Home | Home spotlight bar | Build |
| Client impact carousel + stat chips | Home, topics | Case-study carousel | Build (BRIEF 8a figures only) |
| AI feature band with animated visual | Home | Ask INX band | Build |
| Bento tiles | Home | Home bento | Build |
| Geo-targeted locations band | Home | Static offices band | Build (no geo-IP) |
| Newsletter band + inline topic newsletter | Home, articles | Newsletter band, footer form, inline card | Build; sends only if `ZOHO_*` keys are set |
| Floating "+" subscribe widget | Global | — | **Not built** (intrusive) |
| Topic tile grid with hover reveal | Indexes | `/services`, `/industries` | Build |
| Faceted filter, bookmarkable | Insights, client impact | `/insights`, `/case-studies` | Build |
| Load more | Insights | `/insights`, `/case-studies` | Build (hidden until there are enough items) |
| By-the-numbers | Topics, About | Home, About | Build (3 allowed figures) |
| Expandable icon cards | Topics | Service, industry and About principles | Build |
| Accordion | Topics, careers | FAQ on service pages, careers | Build |
| Tab explorer | About, case Approach | `/about` expertise, case approach | Build |
| Banner CTA | Topics | Service and industry pages | Build |
| Explore more split cards | All | Service, industry, case, about pages | Build |
| Two-up promo pair | Indexes | `/services`, `/industries` | Build |
| Experts / contact card grid | Topics, About | `/about` leadership only | Partly (2 leaders, placeholders) |
| Person profile pages | People | — | **Skipped: no content** (no bios yet) |
| News / recognition cards | Topics, About | — | **Skipped: no content** |
| Product / tool carousel | Topics | — | **Not needed** (INX games live on games.ideanestx.com) |
| Event promo | Topics | — | **Skipped: no content** |
| Video playlist / video player | About, videos | — | **Skipped: no content** |
| Gallery slideshow | Commitments, offices | — | **Not needed** |
| Pull quote | Case studies | — | **Skipped: no real testimonials** |
| Scroll-pinned article hero | Articles | Static key-takeaways card | Adapted (reduced-motion friendly) |
| Sticky article toolbar / mobile action bar | Articles | Article rail + bottom bar | Build (share, copy link, print/PDF, Ask INX) |
| AI article summary | Articles | "Ask INX about this article" | Build (via chat) |
| Download PDF | Articles | Print stylesheet ("Print / save as PDF") | Build |
| Podcast / follow-on strip | Podcasts | — | **Skipped: no content** |
| Press newsroom / releases | Newsroom | — | **Skipped: no content** |
| Alumni | Alumni | — | **Skipped: no content** |
| Country hubs, localised mirrors, language toggle | Global | — | **Not needed** (one market, English) |
| Partner ecosystem logo grid | About | — | **Not needed** (no partners, D16; tech logos are never partnerships) |
| Region tabs + office cards | Offices | `/about/offices` (2 cards, consented map) | Build (tabs dropped) |
| Careers facets + job detail + JobPosting | Careers site | `/careers` filters, `/careers/[slug]` | Build (renders only with real roles) |
| Resume "get matched", job alerts | Careers site | — | **Not needed** |
| Auto-opening chatbot | Careers site | Ask INX opens **only on request** | Anti-pattern avoided |
| Contact modal with category routing + Turnstile | Global | `/contact` page form | Build as a page (brief); Turnstile if keys are set |
| Cookie CMP + preference centre + footer reopen | Global | `CookieBanner`, `PreferenceCentre`, `/cookies` | Build (toggles off, parity, focus trap, Consent Mode v2) |
| Legal pages | Legal | Legal template with TOC, anchors, last updated | Build |
| 404 | Global | `not-found` with search | Build |
| Back to top, share, print, OG images | Partly | Global back-to-top, article share, print CSS, generated OG image | Build |

## 10. Ask INX (no reference equivalent; brief requirement)
- A launcher in the header and a floating button at the bottom right. It **never opens on its own**. When opened, it is a side panel on desktop and a full-screen sheet on mobile, focus-trapped and closed with Escape.
- Answers stream from `/api/chat`, which uses the Anthropic SDK with `ANTHROPIC_MODEL` (default `claude-sonnet-5-5`).
- The system prompt is **grounded only in site content**: a compiled digest of services, industries, case studies, insights, how we work, company facts and legal summaries.
- Off-topic questions, pricing (beyond the Sprint wording), legal advice and anything not on the site are refused politely.
- **Handoff:** when the visitor wants to engage, the assistant offers to pass a summary to the team. **Only after the visitor confirms** does the panel show a link to `/contact` with the summary pre-filled.
- **Rate limiting:** per IP (20 messages per 10 minutes), a cap of 12 turns of context, an input cap of 1,000 characters, and an output token cap.
- A **disclaimer** under the input: AI answers can be wrong; don't share confidential or personal information; messages are processed by Anthropic.
- **No key:** the panel shows a "Not connected" state with the contact link, and `/api/chat` answers `{ connected: false }` with HTTP 200, so nothing is logged as an error.
- **Consent decision (D44):** chat is **strictly necessary once the visitor opens it**. It stores nothing in cookies or localStorage; the conversation lives in memory for that tab. So it needs no Functional consent.

## 11. Security baseline (applies to every step)
- **Security headers** from `next.config`:
  - a CSP with `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, and `connect-src`/`frame-src`/`script-src` allow-lists limited to GA4, OpenStreetMap and Turnstile
  - HSTS
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` (camera, microphone, geolocation, payment off)
  - `Cross-Origin-Opener-Policy: same-origin`
  - `poweredByHeader: false`
- **Secrets:**
  - Only `NEXT_PUBLIC_*` values reach the client: the Turnstile site key and the GA ID, both public by design.
  - All other keys are read only in `server-only` modules.
  - `.env.example` lists every variable.
- **Forms and API:**
  - server-side validation via `validate.ts`, with length caps and control characters stripped
  - honeypot, plus Turnstile when keys are set
  - per-IP rate limits on all server actions and `/api/chat`
  - same-origin check on `/api/chat`
  - CV upload limited to PDF/DOC/DOCX up to 5 MB, checked by file signature as well as type, never stored, and only attached to the email
  - email HTML escaped
- **XSS:** React escaping everywhere, no `dangerouslySetInnerHTML` except JSON-LD (with `<` escaped) and the static consent-default script, and chat output rendered as plain text with links allowed only to same-site paths.
- **No database, no user accounts and no admin routes exist**, so there are no passwords to hash and no auth to add. If an admin area is added later, it needs auth and server-side protection.
- **Dependencies:** `pnpm audit`, updating within semver, and removing unused packages and dead components.
- **Repository:** the git history was scanned for secrets (clean as of 2026-12-01). `.env*` stays git-ignored.

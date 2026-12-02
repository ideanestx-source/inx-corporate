import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { HeroStage } from "@/components/site/HeroStage";
import { ParticleField } from "@/components/site/ParticleField";
import { TECH_STACK } from "@/config/techstack";
import { getCaseStudy } from "@/content/caseStudies";
import type { Block, CaseStudy, Faq as FaqItem, Insight } from "@/content/types";
import { abs } from "@/lib/seo";

/**
 * Shared building blocks for every interior page, in the homepage's design language (BRIEF.md D27-D29):
 * the dark aurora hero, serif headings with one bold-italic emphasis, mono kickers, outcome cards,
 * the dark closing card. All server components; motion comes from CSS and PageFx, and stops under
 * prefers-reduced-motion.
 */

export const SPRINT_HREF = "/services/technology-consulting#architecture-sprint";

const v = (k: string, val: string | number) => ({ [k]: val }) as CSSProperties;

export const Arrow = () => (
  <span className="arr" aria-hidden="true">
    →
  </span>
);

export const Tick = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path
      d="M3 8.5l3 3 7-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Renders "plain *emphasis* plain" with the emphasis as <em> (one per heading). */
export function Em({ text }: { text: string }) {
  const parts = text.split(/\*(.+?)\*/);
  return <>{parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p))}</>;
}

/** Emphasises the clause after a colon: "Topic: *the point*". Titles without a colon stay plain. */
export const titleEm = (t: string) => (t.includes(": ") ? t.replace(/: (.+)$/, ": *$1*") : t);

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export type Crumb = { name: string; href: string };

/** Visible trail plus BreadcrumbList JSON-LD. Home is added automatically; the last item is the page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="crumbs">
        <ol>
          {all.map((c, i) =>
            i === all.length - 1 ? (
              <li key={c.href} aria-current="page">
                {c.name}
              </li>
            ) : (
              <li key={c.href}>
                <a href={c.href}>{c.name}</a>
              </li>
            ),
          )}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: abs(c.href),
          })),
        }}
      />
    </>
  );
}

/**
 * Interior hero: the homepage's dark aurora stage, left-aligned, with breadcrumbs, a kicker, a serif h1
 * (one *emphasis*), a lead, optional actions and an optional aside card on wide screens.
 */
export function PageHero({
  crumbs,
  kicker,
  title,
  lead,
  actions,
  aside,
  compact,
}: {
  crumbs: Crumb[];
  kicker?: string;
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  compact?: boolean;
}) {
  return (
    <HeroStage className={"phero dark" + (compact ? " phero--compact" : "")}>
      <div className="hero2-aurora phero-aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero2-grid" aria-hidden="true" />
      <div className="wrap phero-inner">
        <Breadcrumbs items={crumbs} />
        <div className={"phero-grid" + (aside ? " phero-grid--aside" : "")}>
          <div>
            {kicker && (
              <p className="kicker hin" style={v("--i", 0)}>
                {kicker}
              </p>
            )}
            <h1 id="hero-h" className="phero-title hin" style={v("--i", 1)}>
              <Em text={title} />
            </h1>
            {lead && (
              <div className="lead phero-lead hin" style={v("--i", 2)}>
                {lead}
              </div>
            )}
            {actions && (
              <div className="phero-cta hin" style={v("--i", 3)}>
                {actions}
              </div>
            )}
          </div>
          {aside && (
            <div className="phero-aside hin" style={v("--i", 3)}>
              {aside}
            </div>
          )}
        </div>
      </div>
    </HeroStage>
  );
}

/** Section heading: kicker, h2 with one *emphasis*, optional lead; split puts the lead beside it. */
export function SectionHead({
  id,
  kicker,
  title,
  lead,
  split,
  action,
}: {
  id: string;
  kicker: string;
  title: string;
  lead?: ReactNode;
  split?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className={"section-head" + (split ? " split-head" : "") + (action ? " head-action" : "")}>
      <div>
        <p className="kicker">{kicker}</p>
        <h2 id={id} className="h1 mt-4">
          <Em text={title} />
        </h2>
        {!split && lead && <p className="lead">{lead}</p>}
      </div>
      {split && lead && <p className="lead">{lead}</p>}
      {action}
    </div>
  );
}

/** Visible marker for content INX has not yet supplied. Always pair with a code comment at the call site. */
export function Placeholder({ children }: { children?: ReactNode }) {
  return (
    <span className="ph-tag">
      Placeholder: to be supplied by INX
      {children ? <span className="ph-note"> · {children}</span> : null}
    </span>
  );
}

/** Numbered point cards (problems, deliverables, challenges). */
export function PointGrid({
  items,
  numbered = true,
  cols = 2,
}: {
  items: { title: string; body: string }[];
  numbered?: boolean;
  cols?: 2 | 3;
}) {
  return (
    <ul className={"points points--" + cols}>
      {items.map((p, i) => (
        <li key={p.title} className="point spot" data-reveal style={v("--d", (i % 3) * 90 + "ms")}>
          {numbered && <span className="point-no">{String(i + 1).padStart(2, "0")}</span>}
          <h3 className="point-title">{p.title}</h3>
          <p className="point-body">{p.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Ordered steps with the homepage's progress rail (use inside a .dark section). */
export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="track" data-track>
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="track-no">{String(i + 1).padStart(2, "0")}</span>
          <span className="track-body">
            <span className="track-name">{s.title}</span>
            <span className="track-line">{s.body}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** FAQ accordion: native <details> (works without JS), one open at a time where supported. */
export function Faq({ items, name = "faq" }: { items: FaqItem[]; name?: string }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q} className="faq-item" name={name}>
          <summary>
            <span>{f.q}</span>
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <div className="faq-a">
            <p>{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

/** The site-wide closing call to action (D12). */
export function CtaBand({
  secondary = { label: "Book an Architecture Sprint", href: SPRINT_HREF },
}: {
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="section pt-0" aria-labelledby="close-h">
      <div className="wrap">
        <div className="close dark">
          <ParticleField className="close-art" density={0.6} />
          <div className="relative max-w-[640px]">
            <p className="kicker">Start a conversation</p>
            <h2 id="close-h" className="h1 mt-4">
              Tell us what you&rsquo;re <em>building.</em>
            </h2>
            <p className="lead mt-6">We reply within one business day.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link className="btn btn-primary btn-glow" href="/contact">
                Start a project <Arrow />
              </Link>
              {secondary && (
                <a className="btn btn-ghost" href={secondary.href}>
                  {secondary.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Outcome card, the same component as the homepage's "Documented results" cards. */
export function StoryCard({
  cs,
  delay = 0,
  reveal = true,
}: {
  cs: CaseStudy;
  delay?: number;
  /** Off where cards re-mount client-side (filters), since PageFx only observes on first load. */
  reveal?: boolean;
}) {
  return (
    <a
      className={"story " + cs.tone}
      href={"/case-studies/" + cs.slug}
      data-reveal={reveal || undefined}
      style={v("--d", delay + "ms")}
    >
      <span className="story-eyebrow">{cs.industryLabel}</span>
      <span className="story-figure" data-count>
        {cs.headline.figure}
      </span>
      <span className="story-measure">{cs.headline.measure}</span>
      <span className="story-bars">
        {(["before", "after"] as const).map((k) => (
          <span key={k} className={"sbar sbar--" + k}>
            <span className="sbar-k">{k === "before" ? "Before" : "After"}</span>
            <span className="sbar-track">
              <span className="sbar-fill" style={v("--w", cs.headline[k][1] + "%")} />
            </span>
            <span className="sbar-v">{cs.headline[k][0]}</span>
          </span>
        ))}
      </span>
      <span className="story-title">{cs.cardTitle}</span>
      <span className="story-go">
        Read the case study <Arrow />
      </span>
    </a>
  );
}

/** Related case studies by slug. With none, an honest note and a link to all case studies. */
export function RelatedCaseStudies({
  slugs,
  title = "Documented results in *related work*",
}: {
  slugs: string[];
  title?: string;
}) {
  const list = slugs.map(getCaseStudy).filter((c): c is CaseStudy => Boolean(c));
  return (
    <section id="case-studies" className="section rule-top" aria-labelledby="related-h">
      <div className="wrap">
        <SectionHead
          id="related-h"
          kicker="Case studies"
          title={title}
          action={
            <Link className="link" href="/case-studies">
              View all case studies <Arrow />
            </Link>
          }
        />
        {list.length > 0 ? (
          <>
            <ul className={"stories" + (list.length < 3 ? " stories--" + list.length : "")}>
              {list.map((cs, i) => (
                <li key={cs.slug}>
                  <StoryCard cs={cs} delay={i * 120} />
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] text-muted">
              Client names are withheld under confidentiality agreements.
            </p>
          </>
        ) : (
          <div className="empty-note">
            <p>
              Case studies for this area will be published as engagements complete and clients
              approve the detail. Our documented results to date are on the case studies page.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

const TECH_INDEX = new Map(TECH_STACK.flatMap((g) => g.items.map((t) => [t.name, t] as const)));

/** Technology tiles filtered by name. Product marks only; never partner badges (D13). */
export function TechTiles({ names }: { names: string[] }) {
  const items = names.map((n) => TECH_INDEX.get(n) ?? { name: n, icon: undefined });
  return (
    <>
      <ul className="ttiles">
        {items.map((t, i) => (
          <li key={t.name} className="ttile" data-reveal style={v("--d", (i % 6) * 50 + "ms")}>
            {t.icon ? (
              <img
                src={"/assets/icons/tech/" + t.icon + ".svg"}
                alt=""
                width={28}
                height={28}
                loading="lazy"
              />
            ) : (
              <span className="ttile-dot" aria-hidden="true" />
            )}
            <span>{t.name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[13px] text-muted">
        Product names and logos belong to their respective owners; no partnership is implied.
      </p>
    </>
  );
}

/** Long-form body (articles). */
export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
        if (b.type === "ul")
          return (
            <ul key={i}>
              {b.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          );
        if (b.type === "quote") return <blockquote key={i}>{b.text}</blockquote>;
        return <p key={i}>{b.text}</p>;
      })}
    </div>
  );
}

/** Insight card: category chip, mono meta, serif title, clamped description, draft marker (D17). */
export function InsightCard({ post }: { post: Insight }) {
  return (
    <Link className="post spot" href={"/insights/" + post.slug}>
      <span className="post-meta">
        <span className="chip chip-plain">{post.category}</span>
        {formatDate(post.published)} · {post.readMinutes} min read
      </span>
      <span className="post-title">{post.title}</span>
      <span className="post-desc">{post.description}</span>
      <span className="post-foot">
        {/* REVIEW MARKER: remove once Sai approves the article for publication (D17). */}
        <span className="ph-tag">Draft: pending review by INX</span>
        <span className="pcard-go" aria-hidden="true">
          →
        </span>
      </span>
    </Link>
  );
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "1 May 2025" from an ISO date, without Date (deterministic under Cache Components). */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

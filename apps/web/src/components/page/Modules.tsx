import Link from "next/link";
import type { ReactNode } from "react";
import { type SectionKey, SECTIONS } from "@/config/nav";
import { SITE } from "@/config/site";
import { Em } from "./Page";

/**
 * Page modules in the reference's layout language (docs/reference-notes.md sections 3 and 4), drawn in
 * INX's own style. Server components; the interactive ones live in Carousel.tsx and TabExplorer.tsx.
 */

const Arrow = () => (
  <span className="arr" aria-hidden="true">
    →
  </span>
);

/** Section sub-navigation under section pages; the current page is marked with aria-current. */
export function SectionBar({ section, current }: { section: SectionKey; current: string }) {
  const s = SECTIONS[section];
  return (
    <nav className="secbar" aria-label={s.label + " section"}>
      <div className="wrap secbar-inner">
        <span className="secbar-label">{s.label}</span>
        <ul className="secbar-list">
          {s.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={l.href === current ? "page" : undefined}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/** By-the-numbers band. Only the three figures INX has approved (config/site.ts, D6). */
export function Stats({ dark = false, title }: { dark?: boolean; title?: string }) {
  return (
    <section className={"stats-band" + (dark ? " dark" : "")} aria-label={title ?? "INX in numbers"}>
      <div className="wrap">
        {title && <p className="kicker">{title}</p>}
        <dl className="stats">
          {SITE.proof.map((p) => (
            <div key={p.label} className="stat">
              <dt className="stat-label">{p.label}</dt>
              <dd className="stat-value" data-count>
                {p.value}
                {p.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export type Tile = { title: string; href: string; body: string; eyebrow?: string; image?: { src: string; alt: string } };

/** Topic tiles: art or photo strip and a title; the description and "Explore" show on hover or focus. */
export function TopicTiles({ items, cols = 3 }: { items: Tile[]; cols?: 3 | 4 }) {
  return (
    <ul className={"tiles tiles--" + cols}>
      {items.map((t, i) => (
        <li key={t.href}>
          <Link className="tile" href={t.href}>
            <span className={"tile-art tile-art--" + (i % 4)} aria-hidden={t.image ? undefined : true}>
              {t.image && (
                <img src={t.image.src} alt={t.image.alt} width={640} height={400} loading="lazy" decoding="async" />
              )}
            </span>
            <span className="tile-body">
              {t.eyebrow && <span className="tile-eyebrow">{t.eyebrow}</span>}
              <span className="tile-title">{t.title}</span>
              <span className="tile-text">{t.body}</span>
              <span className="tile-go">
                Explore <Arrow />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export type ExploreItem = { eyebrow: string; title: string; href: string; body?: string };

/** "Explore more": one large card and two stacked cards. */
export function ExploreMore({
  items,
  title = "Explore *more*",
  id = "explore-h",
}: {
  items: ExploreItem[];
  title?: string;
  id?: string;
}) {
  if (!items.length) return null;
  return (
    <section className="section" aria-labelledby={id}>
      <div className="wrap">
        <h2 id={id} className="h2 mb-8">
          <Em text={title} />
        </h2>
        <ul className="explore">
          {items.slice(0, 3).map((it, i) => (
            <li key={it.href} className={i === 0 ? "explore-main" : undefined}>
              <Link className={"xcard xcard--" + i} href={it.href}>
                <span className="xcard-eyebrow">{it.eyebrow}</span>
                <span className="xcard-title">{it.title}</span>
                {it.body && i === 0 && <span className="xcard-body">{it.body}</span>}
                <span className="xcard-go" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Two text promos side by side, cross-linking sibling sections. */
export function PromoPair({
  items,
}: {
  items: [ExploreItem & { cta: string }, ExploreItem & { cta: string }];
}) {
  return (
    <section className="section pt-0" aria-label="Related sections">
      <div className="wrap promo-pair">
        {items.map((p) => (
          <Link key={p.href} href={p.href} className="promo">
            <span className="kicker">{p.eyebrow}</span>
            <span className="promo-title">{p.title}</span>
            {p.body && <span className="promo-body">{p.body}</span>}
            <span className="link">
              {p.cta} <Arrow />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Dark banner CTA: title on the left, text and action on the right. */
export function Banner({
  title,
  body,
  action,
  id,
}: {
  title: string;
  body: ReactNode;
  action: ReactNode;
  id: string;
}) {
  return (
    <section className="section pt-0" aria-labelledby={id}>
      <div className="wrap">
        <div className="banner dark">
          <h2 id={id} className="banner-title">
            <Em text={title} />
          </h2>
          <div className="banner-side">
            <div className="banner-body">{body}</div>
            {action}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Expandable cards: native disclosure (works without JS), several may be open at once. */
export function ExpandCards({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="xpand">
      {items.map((it, i) => (
        <li key={it.title}>
          <details className="xpand-item">
            <summary>
              <span className="xpand-no">{String(i + 1).padStart(2, "0")}</span>
              <span className="xpand-title">{it.title}</span>
              <span className="xpand-icon" aria-hidden="true" />
            </summary>
            <p className="xpand-body">{it.body}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}

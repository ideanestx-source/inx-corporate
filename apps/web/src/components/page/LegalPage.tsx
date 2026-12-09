import Link from "next/link";
import { LEGAL, LEGAL_UPDATED, getLegal } from "@/content/legal";
import type { LegalDoc } from "@/content/types";
import { pageMeta } from "@/lib/seo";
import { PreferenceCentreInline } from "@/components/consent/PreferenceCentre";
import { CtaBand, PageHero, formatDate } from "./Page";

/** Shared template for the six legal pages (text approved by Sai, D56). */

export const legalMeta = (slug: LegalDoc["slug"]) => {
  const doc = getLegal(slug);
  const meta = pageMeta({ title: doc.title, description: doc.description, path: "/" + slug });
  return { ...meta, title: { absolute: `${doc.title} | INX (IDEANEST X)` } };
};

const anchor = (h: string) =>
  h
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function LegalPage({ slug }: { slug: LegalDoc["slug"] }) {
  const doc = getLegal(slug);
  return (
    <>
      <PageHero
        crumbs={[{ name: doc.title, href: "/" + slug }]}
        kicker="Legal"
        title={doc.title}
        lead={<p>{doc.intro}</p>}
        compact
      />
      <section className="section" aria-label={doc.title}>
        <div className="wrap article">
          <aside className="article-aside">
            <p className="legal-status">Last updated {formatDate(LEGAL_UPDATED)}</p>
            <nav aria-label="On this page" className="article-box">
              <p className="phase-k">On this page</p>
              <ul>
                {doc.sections.map((s) => (
                  <li key={s.heading}>
                    <a className="link" href={"#" + anchor(s.heading)}>
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Legal pages" className="article-box">
              <p className="phase-k">Legal pages</p>
              <ul>
                {LEGAL.filter((l) => l.slug !== slug).map((l) => (
                  <li key={l.slug}>
                    <Link className="link" href={"/" + l.slug}>
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <article className="prose">
            {doc.sections.map((s) => (
              <div key={s.heading} className="legal-sec">
                <h2 id={anchor(s.heading)}>{s.heading}</h2>
                {s.body.map((b, i) =>
                  typeof b === "string" ? (
                    <p key={i}>{b}</p>
                  ) : (
                    <ul key={i}>
                      {b.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            ))}
            {slug === "cookies" && (
              <div id="preferences" className="legal-sec">
                <h2>Cookie preferences</h2>
                <PreferenceCentreInline />
              </div>
            )}
          </article>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

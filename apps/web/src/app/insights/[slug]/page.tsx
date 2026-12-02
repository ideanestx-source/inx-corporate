import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Arrow,
  CtaBand,
  formatDate,
  JsonLd,
  PageHero,
  Prose,
  SectionHead,
  titleEm,
} from "@/components/page/Page";
import { ArticleTools, ReadingProgress } from "@/components/page/ArticleTools";
import { Share } from "@/components/page/Share";
import { PageFx } from "@/components/site/PageFx";
import { PRACTICES } from "@/config/practices";
import { getInsight, INSIGHTS } from "@/content/insights";
import { abs, articleLd, pageMeta } from "@/lib/seo";

/*
 * Insights article. Migrated from the live site and rewritten; every article is a DRAFT awaiting
 * Sai's review (D17), marked visibly beside the text until approved.
 */

export function generateStaticParams() {
  return INSIGHTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const p = getInsight(slug);
  if (!p) return {};
  return pageMeta({
    title: p.title,
    description: p.description,
    path: "/insights/" + slug,
    type: "article",
    publishedTime: p.published,
  });
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const p = getInsight(slug);
  if (!p) notFound();
  const path = "/insights/" + slug;
  const practices = PRACTICES.filter((x) => p.practices.includes(x.slug));
  const more = INSIGHTS.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <PageFx />
      <JsonLd
        data={articleLd({ title: p.title, description: p.description, path, published: p.published })}
      />
      <ReadingProgress />
      <PageHero
        crumbs={[
          { name: "Insights", href: "/insights" },
          { name: p.title, href: path },
        ]}
        kicker={p.category}
        title={titleEm(p.title)}
        lead={
          <>
            <p>{p.description}</p>
            <p className="post-meta post-meta--hero">
              {formatDate(p.published)} · {p.readMinutes} min read · INX
            </p>
          </>
        }
        compact
      />

      <section className="section" aria-label="Article">
        <div className="wrap article">
          <aside className="article-aside">
            {/* REVIEW MARKER: remove once Sai approves the article for publication (D17). */}
            <span className="ph-tag">Draft: pending review by INX</span>
            {practices.length > 0 && (
              <div className="article-box">
                <p className="phase-k">Related practices</p>
                <ul>
                  {practices.map((x) => (
                    <li key={x.slug}>
                      <a className="link" href={"/services/" + x.slug}>
                        {x.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Share url={abs(path)} title={p.title} />
            <ArticleTools title={p.title} />
          </aside>
          <article>
            <Prose blocks={p.body} />
          </article>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="more-h">
        <div className="wrap">
          <SectionHead
            id="more-h"
            kicker="Insights"
            title="Further *reading*"
            action={
              <Link className="link" href="/insights">
                All articles <Arrow />
              </Link>
            }
          />
          <ul className="posts">
            {more.map((x) => (
              <li key={x.slug}>
                <a className="post spot" href={"/insights/" + x.slug}>
                  <span className="post-meta">
                    <span className="chip chip-plain">{x.category}</span>
                    {formatDate(x.published)} · {x.readMinutes} min read
                  </span>
                  <span className="post-title">{x.title}</span>
                  <span className="post-desc">{x.description}</span>
                  <span className="post-foot">
                    <span />
                    <span className="pcard-go" aria-hidden="true">
                      →
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

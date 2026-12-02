import {
  Arrow,
  CtaBand,
  Em,
  formatDate,
  InsightCard,
  PageHero,
  SectionHead,
  SPRINT_HREF,
  titleEm,
} from "@/components/page/Page";
import { FilterGrid } from "@/components/page/FilterGrid";
import { PageFx } from "@/components/site/PageFx";
import { PRACTICES } from "@/config/practices";
import { INSIGHTS } from "@/content/insights";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Software Architecture and Engineering Insights",
  description:
    "Software architecture and engineering insights from INX: multi-tenancy, technical debt, the move from MVP to production, and choosing a delivery model.",
  path: "/insights",
});

/* Newest first. Every article is a migrated draft awaiting Sai's review (D17); the cards say so. */
const POSTS = [...INSIGHTS].sort((a, b) => b.published.localeCompare(a.published));

export default function InsightsPage() {
  const [first, ...rest] = POSTS;
  return (
    <>
      <PageFx />
      <PageHero
        crumbs={[{ name: "Insights", href: "/insights" }]}
        kicker="Insights"
        title="Architecture and engineering, *written down*"
        lead={
          <p>
            Technical articles and architecture write-ups from the INX team: the decisions that
            compound, and how to make them deliberately.
          </p>
        }
        compact
      />

      <section className="section" aria-labelledby="latest-h">
        <div className="wrap">
          <h2 id="latest-h" className="sr-only">
            Latest articles
          </h2>
          <a className="post-lead dark" href={"/insights/" + first.slug} data-reveal>
            <span className="post-meta">
              <span className="chip chip-plain">{first.category}</span>
              {formatDate(first.published)} · {first.readMinutes} min read
            </span>
            <span className="h1 post-lead-title">
              <Em text={titleEm(first.title)} />
            </span>
            <span className="lead post-lead-desc">{first.description}</span>
            <span className="post-foot">
              {/* REVIEW MARKER: remove once Sai approves the article for publication (D17). */}
              <span className="ph-tag">Draft: pending review by INX</span>
              <span className="post-go">
                Read the article <Arrow />
              </span>
            </span>
          </a>

          <div className="mt-10">
            <FilterGrid
              noun={["article", "articles"]}
              search="Search articles"
              facets={[
                { key: "category", label: "Topic", options: [...new Set(POSTS.map((p) => p.category))].map((c) => ({ slug: c, name: c })) },
                { key: "practice", label: "Practice", options: PRACTICES.filter((pr) => POSTS.some((p) => p.practices.includes(pr.slug))).map((pr) => ({ slug: pr.slug, name: pr.name })) },
              ]}
              items={rest.map((p) => ({
                id: p.slug,
                tags: { category: [p.category], practice: p.practices, text: [p.title + " " + p.description] },
                node: <InsightCard post={p} />,
              }))}
            />
          </div>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="topics-h">
        <div className="wrap">
          <SectionHead
            id="topics-h"
            kicker="Need a second opinion?"
            title="Put the architecture question to *our engineers*"
            lead="The Architecture Sprint answers the questions these articles raise, for your system specifically, in two to three weeks."
            split
          />
          <a className="link" href={SPRINT_HREF}>
            About the Architecture Sprint <Arrow />
          </a>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

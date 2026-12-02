import Link from "next/link";
import { Arrow, CtaBand, JsonLd, PageHero, SectionHead, StoryCard } from "@/components/page/Page";
import { FilterGrid } from "@/components/page/FilterGrid";
import { SectionBar } from "@/components/page/Modules";
import { PageFx } from "@/components/site/PageFx";
import { INDUSTRIES } from "@/config/industries";
import { PRACTICES } from "@/config/practices";
import { CASE_STUDIES } from "@/content/caseStudies";
import { abs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Software Development Case Studies with Documented Outcomes",
  description:
    "Software development case studies from INX: logistics, compliance SaaS, document intelligence and multi-location hospitality, each with documented outcomes.",
  path: "/case-studies",
});

/* Only industries and practices that at least one case study covers appear as filters. */
const usedInd = INDUSTRIES.filter((i) => CASE_STUDIES.some((c) => c.industries.includes(i.slug)));
const usedPr = PRACTICES.filter((p) => CASE_STUDIES.some((c) => c.practices.includes(p.slug)));

export default function CaseStudiesPage() {
  return (
    <>
      <PageFx />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: CASE_STUDIES.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.title,
            url: abs("/case-studies/" + c.slug),
          })),
        }}
      />
      <PageHero
        crumbs={[{ name: "Case studies", href: "/case-studies" }]}
        kicker="Case studies"
        title="Documented results for *our clients*"
        lead={
          <p>
            Each case study sets out the challenge, the approach, the implementation and the outcomes
            the client recorded. Client names are withheld under confidentiality agreements.
          </p>
        }
        actions={
          <Link className="btn btn-primary btn-glow" href="/contact">
            Start a project <Arrow />
          </Link>
        }
        aside={
          <dl className="facts facts-big">
            <div>
              <dt>Compliance SaaS · p95 API response</dt>
              <dd>1.8 s → 240 ms</dd>
            </div>
            <div>
              <dt>Last-mile dispatch · SLA compliance</dt>
              <dd>78% → 94%</dd>
            </div>
          </dl>
        }
      />

      <SectionBar section="services" current="/case-studies" />

      <section className="section" aria-labelledby="list-h">
        <div className="wrap">
          <SectionHead
            id="list-h"
            kicker="All case studies"
            title="Filter by *industry or practice*"
            lead="More case studies will be published as engagements complete and clients approve the detail."
            split
          />
          <FilterGrid
            noun={["case study", "case studies"]}
            listClass="stories stories--4"
            facets={[
              { key: "industry", label: "Industry", options: usedInd.map((i) => ({ slug: i.slug, name: i.name })) },
              { key: "practice", label: "Practice", options: usedPr.map((p) => ({ slug: p.slug, name: p.name })) },
            ]}
            items={CASE_STUDIES.map((cs) => ({
              id: cs.slug,
              tags: { industry: cs.industries, practice: cs.practices },
              node: <StoryCard cs={cs} reveal={false} />,
            }))}
          />
          <p className="mt-6 text-[14px] text-muted">
            Client names are withheld under confidentiality agreements.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

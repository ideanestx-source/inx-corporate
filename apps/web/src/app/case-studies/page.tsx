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
        title="Client engagements and *our own products*"
        lead={
          <p>
            Each case study sets out the challenge, the approach, the implementation and the documented
            outcomes. Client engagements are anonymised; INX&apos;s own engineering and products are
            labelled as internal work.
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
            title="Filter by *industry, practice or type*"
            lead="More case studies will be published as engagements complete and clients approve the detail."
            split
          />
          <FilterGrid
            noun={["case study", "case studies"]}
            listClass="stories stories--4"
            facets={[
              { key: "industry", label: "Industry", options: usedInd.map((i) => ({ slug: i.slug, name: i.name })) },
              { key: "practice", label: "Practice", options: usedPr.map((p) => ({ slug: p.slug, name: p.name })) },
              {
                key: "kind",
                label: "Type",
                options: [
                  { slug: "client", name: "Client engagement" },
                  { slug: "internal", name: "INX internal work" },
                ],
              },
            ]}
            items={CASE_STUDIES.map((cs) => ({
              id: cs.slug,
              tags: { industry: cs.industries, practice: cs.practices, kind: [cs.kind ? "internal" : "client"] },
              node: <StoryCard cs={cs} reveal={false} />,
            }))}
          />
          <p className="mt-6 max-w-[80ch] text-[14px] text-muted">
            The project summaries presented here include anonymised engineering work and internal product
            initiatives. Client identities and confidential information are withheld. Project
            classifications, delivery status and results are stated according to the evidence available
            and approved for disclosure.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

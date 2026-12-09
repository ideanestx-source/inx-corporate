import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import {
  Arrow,
  CtaBand,
  JsonLd,
  PageHero,
  SectionHead,
  StoryCard,
  TechTiles,
} from "@/components/page/Page";
import { Share } from "@/components/page/Share";
import { SectionBar } from "@/components/page/Modules";
import { TabExplorer } from "@/components/page/TabExplorer";
import { PageFx } from "@/components/site/PageFx";
import { SectionNav } from "@/components/site/SectionNav";
import { PRACTICES } from "@/config/practices";
import { CASE_STUDIES, getCaseStudy } from "@/content/caseStudies";
import { abs, ORG_ID, pageMeta } from "@/lib/seo";

/*
 * Case study detail (brief section 8): challenge, approach, implementation, outcomes, technologies.
 * Outcomes are only those documented in BRIEF.md section 8a. The client is never named.
 */

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return pageMeta({
    title: c.metaTitle ?? c.title,
    description: c.metaDescription,
    path: "/case-studies/" + slug,
    type: "article",
  });
}

const d = (k: string, v: string) => ({ [k]: v }) as CSSProperties;

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const practices = PRACTICES.filter((p) => c.practices.includes(p.slug));
  const others = CASE_STUDIES.filter((o) => o.slug !== slug).slice(0, 3);
  const path = "/case-studies/" + slug;

  return (
    <>
      <PageFx />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: c.title,
          description: c.metaDescription,
          url: abs(path),
          about: c.industryLabel,
          author: { "@type": "Organization", "@id": ORG_ID, name: "INX" },
          publisher: { "@type": "Organization", "@id": ORG_ID, name: "INX" },
        }}
      />
      <PageHero
        crumbs={[
          { name: "Case studies", href: "/case-studies" },
          { name: c.cardTitle, href: path },
        ]}
        kicker={"Case study · " + c.industryLabel}
        title={c.title.replace(/ for (.+)$/, " for *$1*")}
        lead={<p>{c.summary}</p>}
        aside={
          <dl className="facts">
            <div>
              <dt>{c.kind ? "Type" : "Client"}</dt>
              <dd>{c.kind ? c.kind + " (IDEANEST X)" : "Client name withheld by agreement"}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{c.industryLabel}</dd>
            </div>
            <div>
              <dt>Scale</dt>
              <dd>{c.scale}</dd>
            </div>
            <div>
              <dt>Practices</dt>
              <dd>
                {practices.map((p, i) => (
                  <span key={p.slug}>
                    {i > 0 && " · "}
                    <a className="underline underline-offset-4" href={"/services/" + p.slug}>
                      {p.name}
                    </a>
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        }
      />
      <SectionBar section="services" current="/case-studies" />
      <SectionNav
        links={[
          { id: "outcomes", label: "Outcomes" },
          { id: "challenge", label: "Challenge" },
          { id: "approach", label: "Approach" },
          { id: "implementation", label: "Implementation" },
          ...(c.technologies.length ? [{ id: "technology", label: "Technologies" }] : []),
        ]}
      />

      {/* OUTCOMES first: the documented results, as recorded (BRIEF.md 8a) */}
      <section id="outcomes" className="section" aria-labelledby="out-h">
        <div className="wrap">
          <SectionHead
            id="out-h"
            kicker="Outcomes"
            title={c.kind ? "What the project record *shows*" : "What the client *recorded*"}
          />
          <ul className={"outcomes " + c.tone}>
            {c.outcomes.map((o, i) => (
              <li key={o.label} data-reveal style={d("--d", i * 90 + "ms")}>
                <span className="outcome-v">{o.value}</span>
                <span className="outcome-l">{o.label}</span>
              </li>
            ))}
          </ul>
          {c.evidence && <p className="mt-6 max-w-[70ch] text-[14px] text-muted">{c.evidence}</p>}
        </div>
      </section>

      <section id="challenge" className="section rule-top" aria-labelledby="chal-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead id="chal-h" kicker="Challenge" title="The situation *we inherited*" />
          </div>
          <div className="prose">
            {c.challenge.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="section dark" aria-labelledby="appr-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead id="appr-h" kicker="Approach" title="How we *structured the work*" />
          </div>
          <div className="prose prose-dark">
            {c.approach.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="implementation" className="section" aria-labelledby="impl-h">
        <div className="wrap">
          <SectionHead
            id="impl-h"
            kicker="Implementation"
            title="The engineering *in detail*"
            split
            lead={
              c.kind
                ? "What was built, as recorded in the project history."
                : "The decisions that carried the outcome, documented for the client's team to operate and extend."
            }
          />
          <TabExplorer
            label="Implementation steps"
            items={c.implementation.map((p, i) => ({
              id: "impl-" + i,
              label: p.title,
              title: p.title,
              body: <p>{p.body}</p>,
            }))}
          />
        </div>
      </section>

      <section id="technology" className="section rule-top" aria-labelledby={c.technologies.length ? "tech-h" : undefined}>
        <div className="wrap">
          {c.technologies.length > 0 && (
            <>
              <SectionHead id="tech-h" kicker="Technologies" title="The stack *we used*" />
              <TechTiles names={c.technologies} />
            </>
          )}
          <div className={c.technologies.length ? "mt-12" : ""}>
            <Share url={abs(path)} title={c.title} />
          </div>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="more-h">
        <div className="wrap">
          <SectionHead
            id="more-h"
            kicker="More case studies"
            title="Other *documented results*"
            action={
              <Link className="link" href="/case-studies">
                All case studies <Arrow />
              </Link>
            }
          />
          <ul className="stories">
            {others.map((o, i) => (
              <li key={o.slug}>
                <StoryCard cs={o} delay={i * 120} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

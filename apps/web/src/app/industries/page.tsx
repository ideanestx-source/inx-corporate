import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow, CtaBand, PageHero, SectionHead, StoryCard } from "@/components/page/Page";
import { PromoPair, SectionBar } from "@/components/page/Modules";
import { PageFx } from "@/components/site/PageFx";
import { INDUSTRIES, INDUSTRY_PHOTO } from "@/config/industries";
import { CLIENT_CASES } from "@/content/caseStudies";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industry Software Solutions: SaaS, Logistics, FinTech and More",
  description:
    "Industry software solutions from INX for SaaS, logistics, retail, hospitality, healthcare technology, fintech, professional services and manufacturing.",
  path: "/industries",
});

const d = (k: string, v: string) => ({ [k]: v }) as CSSProperties;

export default function IndustriesPage() {
  return (
    <>
      <PageFx />
      <PageHero
        crumbs={[{ name: "Industries", href: "/industries" }]}
        kicker="Industries"
        title="Solutions shaped by *industry context*"
        lead={
          <p>
            Each sector brings its own regulations, integrations and operating constraints. These
            pages set out the systems we design and deliver for each one, and the documented work
            behind them.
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
              <dt>Industries served</dt>
              <dd>4+</dd>
            </div>
            <div>
              <dt>Projects delivered</dt>
              <dd>8+</dd>
            </div>
          </dl>
        }
      />

      <SectionBar section="industries" current="/industries" />

      <section className="section" aria-labelledby="list-h">
        <div className="wrap">
          <SectionHead
            id="list-h"
            kicker="Eight sectors"
            title="Select an industry to see *what we build*"
            lead="Typical challenges, the systems we deliver, the practices that lead the work and related case studies."
            split
          />
          <ul className="icards">
            {INDUSTRIES.map((ind, i) => {
              const ph = INDUSTRY_PHOTO[ind.slug];
              return (
                <li key={ind.slug} data-reveal style={d("--d", (i % 4) * 80 + "ms")}>
                  <a className="icard" href={"/industries/" + ind.slug}>
                    <span className="icard-img">
                      <img
                        src={"/assets/img/photo-" + ph.id + "-500.webp"}
                        srcSet={`/assets/img/photo-${ph.id}-500.webp 500w, /assets/img/photo-${ph.id}-960.webp 960w`}
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                        alt={ph.alt}
                        width={500}
                        height={375}
                        loading="lazy"
                      />
                      <span className="icard-no">0{i + 1}</span>
                    </span>
                    <span className="icard-body">
                      <span className="icard-name">{ind.name}</span>
                      <span className="icard-line">{ind.blurb}</span>
                      <span className="icard-go">
                        Explore <Arrow />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-[13px] text-muted">
            Photographs are licensed stand-ins showing each sector, not INX clients.{" "}
            <Link className="underline" href="/credits">
              Photo credits
            </Link>
          </p>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="cs-h">
        <div className="wrap">
          <SectionHead
            id="cs-h"
            kicker="Documented results"
            title="Outcomes across *our sectors*"
            action={
              <Link className="link" href="/case-studies">
                All case studies <Arrow />
              </Link>
            }
          />
          <ul className="stories stories--4">
            {CLIENT_CASES.map((cs, i) => (
              <li key={cs.slug}>
                <StoryCard cs={cs} delay={i * 100} />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] text-muted">
            Client names are withheld under confidentiality agreements.
          </p>
        </div>
      </section>

      <PromoPair
        items={[
          { eyebrow: "Services", title: "Twelve practices, one standard", body: "The practices that lead the work in each sector.", href: "/services", cta: "Browse services" },
          { eyebrow: "Insights", title: "Architecture and engineering, written down", body: "Articles from the INX team on the decisions that compound.", href: "/insights", cta: "Read the insights" },
        ]}
      />

      <CtaBand />
    </>
  );
}

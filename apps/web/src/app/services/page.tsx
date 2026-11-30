import Link from "next/link";
import type { CSSProperties } from "react";
import {
  Arrow,
  CtaBand,
  JsonLd,
  PageHero,
  SectionHead,
  SPRINT_HREF,
  Tick,
} from "@/components/page/Page";
import { PageFx } from "@/components/site/PageFx";
import { PRACTICE_GROUPS, PRACTICES } from "@/config/practices";
import { abs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "IT Services and Technology Consulting: Twelve Practices",
  description:
    "IT services from INX across twelve practices: technology consulting, custom software, AI, enterprise applications, data, quality, design, teams and support.",
  path: "/services",
});

const MODELS = [
  { name: "Fixed-scope project", fit: "Well-defined scope and budget", basis: "Quoted per scope" },
  { name: "Dedicated team", fit: "Continuous product development", basis: "Monthly" },
  {
    name: "Staff augmentation",
    fit: "Specific skills at short notice",
    basis: "Hourly, monthly or contract-to-hire",
  },
  { name: "Managed services", fit: "Systems already in production", basis: "SLA-based retainer" },
];

const STANDARD = [
  ["Architecture first", "Every engagement starts from a documented architecture, whichever practice leads it."],
  ["Senior-led delivery", "Senior engineers lead each engagement and are accountable for the result."],
  ["Peer-reviewed, tested code", "Every change is reviewed by a second engineer and tested before release."],
  ["Full IP transfer", "Source code, designs and documentation are yours on delivery."],
];

const d = (k: string, v: string) => ({ [k]: v }) as CSSProperties;

export default function ServicesPage() {
  return (
    <>
      <PageFx />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: PRACTICES.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.name,
            url: abs("/services/" + p.slug),
          })),
        }}
      />
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        kicker="Services"
        title="Twelve practices, *one engineering standard*"
        lead={
          <p>
            Technology consulting, software and AI engineering, enterprise platforms, and the teams to
            run them. Every engagement begins with the architecture, whichever practice leads it.
          </p>
        }
        actions={
          <>
            <Link className="btn btn-primary btn-glow" href="/contact">
              Start a project <Arrow />
            </Link>
            <a className="btn btn-ghost" href={SPRINT_HREF}>
              Book an Architecture Sprint
            </a>
          </>
        }
        aside={
          <dl className="facts facts-big">
            <div>
              <dt>Practices</dt>
              <dd>12</dd>
            </div>
            <div>
              <dt>Projects delivered</dt>
              <dd>8+</dd>
            </div>
            <div>
              <dt>Industries served</dt>
              <dd>4+</dd>
            </div>
          </dl>
        }
      />

      {/* PRACTICES, grouped as on the homepage and in the mega menu */}
      <section className="section" aria-labelledby="practices-h">
        <div className="wrap">
          <SectionHead
            id="practices-h"
            kicker="Practices"
            title="Select a practice to see its *scope and approach*"
            lead="Each practice page sets out the problems it solves, what it delivers, how the engagement runs and the questions buyers ask."
            split
          />
          <div className="pgroups">
            {PRACTICE_GROUPS.map((g, gi) => {
              const list = PRACTICES.filter((p) => p.group === g);
              return (
                <div key={g} className="pgroup" data-reveal>
                  <div className="pgroup-head">
                    <span className="pgroup-no">0{gi + 1}</span>
                    <h3 className="pgroup-name">{g}</h3>
                    <span className="pgroup-count">{list.length} practices</span>
                  </div>
                  <ul className="pcards">
                    {list.map((p) => (
                      <li key={p.slug}>
                        <a className="pcard spot" href={"/services/" + p.slug}>
                          <span className="pcard-name">{p.name}</span>
                          <span className="pcard-line">{p.outcome}</span>
                          <span className="pcard-tags">
                            {p.offerings.slice(0, 3).map((o) => (
                              <span key={o}>{o}</span>
                            ))}
                          </span>
                          <span className="pcard-go" aria-hidden="true">
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ARCHITECTURE SPRINT */}
      <section className="section pt-0" aria-labelledby="sprint-h">
        <div className="wrap">
          <a className="sprint-band dark" href={SPRINT_HREF} data-reveal>
            <span>
              <span className="kicker">Recommended starting point</span>
              <span id="sprint-h" className="h2 mt-4 block">
                The <em>Architecture Sprint</em>
              </span>
              <span className="lead mt-4 block">
                Five documents and a working proof of concept of your riskiest component, in two to
                three weeks.
              </span>
            </span>
            <span className="sprint-band-go">
              About the Sprint <Arrow />
            </span>
          </a>
        </div>
      </section>

      {/* STANDARD */}
      <section className="section dark" aria-labelledby="std-h">
        <div className="wrap">
          <SectionHead
            id="std-h"
            kicker="Our standard"
            title="The same commitments, *in every practice*"
            split
            lead="Whether we run a two-week Sprint or provide a single engineer, the delivery standards do not change."
          />
          <ul className="std">
            {STANDARD.map(([t, line], i) => (
              <li key={t} data-reveal style={d("--d", i * 90 + "ms")}>
                <span className="commit-tick">
                  <Tick />
                </span>
                <b>{t}</b>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="section" aria-labelledby="eng-h">
        <div className="wrap">
          <SectionHead
            id="eng-h"
            kicker="Engagement"
            title="Engagement models aligned to *your operating needs*"
            action={
              <Link className="link" href="/how-we-work#models">
                Compare the models <Arrow />
              </Link>
            }
          />
          <ul className="models2">
            {MODELS.map((m, i) => (
              <li key={m.name} className="model spot" data-reveal style={d("--d", i * 90 + "ms")}>
                <span className="model-no">0{i + 1}</span>
                <span className="model-name">{m.name}</span>
                <span className="model-k">Best suited to</span>
                <span className="model-fit">{m.fit}</span>
                <span className="chip chip-plain model-basis">{m.basis}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

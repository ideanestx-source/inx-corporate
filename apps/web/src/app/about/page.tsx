import type { CSSProperties } from "react";
import Link from "next/link";
import {
  Arrow,
  CtaBand,
  JsonLd,
  PageHero,
  SectionHead,
  Tick,
} from "@/components/page/Page";
import { ExploreMore, SectionBar } from "@/components/page/Modules";
import { PageFx } from "@/components/site/PageFx";
import { CREDENTIALS } from "@/config/credentials";
import { SITE } from "@/config/site";
import { SOCIALS } from "@/config/socials";
import { ORG_ID, abs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About INX: Technology Consulting and Engineering Firm in Chennai",
  description:
    "About INX, a technology consulting and engineering firm in Chennai: our story, leadership, principles, delivery model, credentials and registered offices.",
  path: "/about",
});

/*
 * About (brief section 8). Facts only: legal entity and CIN (D7), offices (D8), proof numbers (D6).
 * Leadership: name, title, biography, photograph and LinkedIn URL supplied by Sai.
 * Credentials come from config/credentials.ts; at launch only the company registration is enabled (D16).
 * Story copy approved by Sai.
 */

const LEADERS = [
  {
    name: "Sai Vignesh Purushothaman",
    title: "Founder & Director",
    photo: "/assets/img/people/sai-vignesh-purushothaman.webp",
    linkedin: "https://www.linkedin.com/in/vickysp/",
    bio: "Sai Vignesh Purushothaman is the Founder and Director of IDEANEST X, where he leads the company's strategic direction, business development and technology-driven growth initiatives. He oversees the development of digital products, enterprise software solutions and emerging technology ventures, with a focus on aligning engineering capabilities with business objectives. His leadership emphasises strategic thinking, technical excellence and building scalable, sustainable technology solutions that create long-term value for businesses.",
  },
];

const PRINCIPLES = [
  ["Architecture before code", "We decide how a system will work, scale and fail before we commit budget to building it."],
  ["Decisions written down", "Every significant choice is recorded with its rationale, so your team can operate and extend what we deliver."],
  ["Senior-led accountability", "Senior engineers lead each engagement and answer for the result, not only the effort."],
  ["Outcomes measured, not asserted", "Targets are agreed in discovery and measured in production. We publish only results our clients recorded."],
  ["Your IP, from the first commit", "Source code, designs and documentation belong to you, and live in your repositories."],
  ["Plain commercial terms", "Scope, model and price are stated in writing before work starts, with change handled the same way."],
];

const DELIVERY = [
  ["Chennai-based, global delivery", "Engagements are led from our Chennai offices and delivered to clients across timezones, with agreed working-hour overlap."],
  ["Our engineers and our network", "Core delivery runs through our own engineers, extended through a vetted sourcing network for specialist and enterprise-platform skills."],
  ["One methodology", "Every engagement follows the same five phases, from discovery to optimization, whichever practice leads it."],
];

const d = (k: string, v: string) => ({ [k]: v }) as CSSProperties;

export default function AboutPage() {
  const creds = CREDENTIALS.filter((c) => c.enabled);
  return (
    <>
      <PageFx />
      {LEADERS.map((l) => (
        <JsonLd
          key={l.name}
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            name: l.name,
            jobTitle: l.title,
            image: abs(l.photo),
            sameAs: [l.linkedin],
            worksFor: { "@type": "Organization", "@id": ORG_ID, name: SITE.name },
          }}
        />
      ))}
      <PageHero
        crumbs={[{ name: "About", href: "/about" }]}
        kicker="About INX"
        title="An engineering firm that designs *before it builds*"
        lead={
          <p>
            INX is a technology consulting and engineering firm based in Chennai. We design the
            architecture first, then deliver software, AI and enterprise systems, led by senior
            engineers accountable for the result.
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
              <dt>Projects delivered</dt>
              <dd>8+</dd>
            </div>
            <div>
              <dt>Industries served</dt>
              <dd>4+</dd>
            </div>
            <div>
              <dt>Games published on Google Play</dt>
              <dd>5</dd>
            </div>
          </dl>
        }
      />

      {/* STORY */}
      <SectionBar section="company" current="/about" />
      <section className="section" aria-labelledby="story-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead id="story-h" kicker="Our story" title="Built on one *observation*" />
          </div>
          <div className="prose">
            <p>
              Most software projects that fail do not fail in the code. They fail earlier, in
              decisions nobody wrote down: a stack chosen on preference, an integration assumed to be
              simple, a scaling limit discovered in production. INX exists to make those decisions
              explicit, before budget is committed.
            </p>
            <p>
              That is why every engagement starts with the architecture, and why our Architecture
              Sprint exists: a short, fixed-scope engagement that maps the system, records the risks
              and proves the hardest component works.
            </p>
            <p>
              We work with growth-stage companies and funded startups that need production-grade
              systems without building a large engineering organisation first, and with enterprises
              modernising the platforms they already run. Alongside client work, INX has published
              five games on Google Play, and INX Store offers assets for game developers.
            </p>
          </div>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="lead-h">
        <div className="wrap">
          <SectionHead id="lead-h" kicker="Leadership" title="The people *accountable for delivery*" split />
          <ul className="leaders leaders--solo">
            {LEADERS.map((l) => (
              <li key={l.name} className="leader" data-reveal>
                <img
                  className="leader-photo"
                  src={l.photo}
                  alt={"Portrait of " + l.name}
                  width={640}
                  height={800}
                  loading="lazy"
                />
                <div className="leader-body">
                  <h3 className="leader-name">{l.name}</h3>
                  <p className="kicker">{l.title}, {SITE.legalName}</p>
                  <p className="leader-bio">{l.bio}</p>
                  <a className="link" href={l.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn profile<span className="sr-only"> of {l.name} (opens in a new tab)</span> <Arrow />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section dark" aria-labelledby="prin-h">
        <div className="wrap">
          <SectionHead
            id="prin-h"
            kicker="Principles"
            title="How we *make decisions*"
            split
            lead="Six principles that apply on every engagement, from a two-week Sprint to a dedicated team."
          />
          <ul className="std std--3">
            {PRINCIPLES.map(([t, line], i) => (
              <li key={t} data-reveal style={d("--d", (i % 3) * 90 + "ms")}>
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

      {/* DELIVERY MODEL */}
      <section className="section" aria-labelledby="del-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead
              id="del-h"
              kicker="Delivery model"
              title="How engagements are *staffed and run*"
              lead={
                <Link className="link" href="/how-we-work">
                  Our five-phase methodology <Arrow />
                </Link>
              }
            />
          </div>
          <ul className="points points--1">
            {DELIVERY.map(([t, line], i) => (
              <li key={t} className="point spot" data-reveal>
                <span className="point-no">0{i + 1}</span>
                <h3 className="point-title">{t}</h3>
                <p className="point-body">{line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CREDENTIALS: driven by config/credentials.ts flags (brief section 9, D16) */}
      <section className="section rule-top" aria-labelledby="cred-h">
        <div className="wrap">
          <SectionHead
            id="cred-h"
            kicker="Credentials"
            title="Verifiable facts, *and nothing else*"
            split
            lead="We list registrations and programmes only once they are in place. Further credentials will appear here as they are confirmed."
          />
          <ul className="creds">
            {creds.map((c) => (
              <li key={c.id} className="cred">
                <span className="commit-tick">
                  <Tick />
                </span>
                <span>
                  <b>{c.label}</b>
                  <span>{c.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* LEGAL ENTITY AND OFFICES */}
      <section className="section rule-top" aria-labelledby="ent-h">
        <div className="wrap">
          <SectionHead id="ent-h" kicker="Company" title="Legal entity and *offices*" />
          <div className="entity">
            <div className="entity-card">
              <p className="phase-k">Registered entity</p>
              <p className="entity-name">{SITE.legalName}</p>
              <p className="text-muted">CIN {SITE.cin}</p>
            </div>
            {SITE.offices.map((o) => (
              <address key={o.label} className="entity-card">
                <p className="phase-k">{o.label}</p>
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            ))}
            <div className="entity-card">
              <p className="phase-k">Partnerships, media and investors</p>
              <a className="link" href={"mailto:" + SITE.emails.partnerships}>
                {SITE.emails.partnerships}
              </a>
              <p className="phase-k mt-6">Follow INX</p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                {SOCIALS.map((s) => (
                  <li key={s.id}>
                    <a className="link" href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ExploreMore
        items={[
          { eyebrow: "Company", title: "How we work", href: "/how-we-work", body: "Five phases, each closing with a documented deliverable." },
          { eyebrow: "Company", title: "Offices", href: "/about/offices" },
          { eyebrow: "Company", title: "Careers", href: "/careers" },
        ]}
      />
      <CtaBand />
    </>
  );
}

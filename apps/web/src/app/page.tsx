import Link from "next/link";
import type { CSSProperties } from "react";
import { CapabilityTabs, type CapabilityTab } from "@/components/site/CapabilityTabs";
import {
  AgentReviewMock,
  DeliveryBoardMock,
  ReleaseMock,
  SprintDocMock,
} from "@/components/site/Mocks";
import { ArchitectureMap } from "@/components/site/ArchitectureMap";
import { HeroStage } from "@/components/site/HeroStage";
import { PageFx } from "@/components/site/PageFx";
import { SectionNav, type SectionLink } from "@/components/site/SectionNav";
import { TechOrbit } from "@/components/site/TechOrbit";
import { ParticleField } from "@/components/site/ParticleField";
import { INDUSTRIES, INDUSTRY_PHOTO } from "@/config/industries";
import { PRACTICE_GROUPS, PRACTICES } from "@/config/practices";
import { TECH_STACK } from "@/config/techstack";

/* Homepage keeps the layout's default title; it only adds its canonical URL (brief section 11). */
export const metadata = { alternates: { canonical: "/" } };

/*
 * Homepage (brief section 5). Every figure is real: the proof numbers come from Sai (D6) and the
 * results from the documented case studies. Photographs are licensed stand-ins (D26, /credits).
 * Interactions (PageFx, SectionNav, CapabilityTabs) never take over scrolling and switch off under
 * prefers-reduced-motion.
 */

const Arrow = () => (
  <span className="arr" aria-hidden="true">
    →
  </span>
);

const SECTIONS: SectionLink[] = [
  { id: "sprint", label: "Capabilities" },
  { id: "practices", label: "Practices" },
  { id: "outcomes", label: "Outcomes" },
  { id: "approach", label: "Approach" },
  { id: "industries", label: "Industries" },
  { id: "technology", label: "Technology" },
  { id: "engagement", label: "Engagement" },
];

const TABS: CapabilityTab[] = [
  {
    id: "sprint",
    label: "Architecture Sprint",
    title: "Validate the architecture before you commit budget",
    body: "A senior architect maps the system, identifies the risks and proves the most complex component works. Fixed scope, fixed price, two to three weeks.",
    href: "/services/technology-consulting",
    visual: <SprintDocMock />,
  },
  {
    id: "product",
    label: "Product engineering",
    title: "Web, mobile and SaaS platforms engineered for production",
    body: "Senior-led teams deliver against a written specification, with every change peer-reviewed and tested.",
    stat: {
      value: "78% → 94%",
      label: "SLA compliance within 90 days of cutover, last-mile dispatch platform",
    },
    href: "/services/custom-software-development",
    visual: <DeliveryBoardMock />,
  },
  {
    id: "ai",
    label: "AI & automation",
    title: "AI systems with human review and full audit trails",
    body: "Document intelligence, RAG pipelines and agents that route uncertain cases to people and record every decision.",
    stat: {
      value: "8 min → under 45 s",
      label: "To classify a document, professional services firm",
    },
    href: "/services/ai-intelligent-automation",
    visual: <AgentReviewMock />,
  },
  {
    id: "run",
    label: "Performance & support",
    title: "Sustained performance after go-live",
    body: "Staged releases, continuous monitoring and SLA-based support keep production healthy, with performance measured rather than assumed.",
    stat: { value: "1.8 s → 240 ms", label: "p95 API response time, compliance SaaS platform" },
    href: "/services/managed-services",
    visual: <ReleaseMock />,
  },
];

/** Before/after bars: the number is the bar length in percent of the larger value. */
const STORIES = [
  {
    tone: "story-cyan",
    industry: "Logistics",
    figure: "94%",
    measure: "SLA compliance within 90 days of cutover",
    bars: { before: ["78%", 78], after: ["94%", 94] },
    title: "A dispatch and tracking platform for 200+ drivers",
    href: "/case-studies/dispatch-tracking-platform",
  },
  {
    tone: "story-blue",
    industry: "SaaS · FinTech",
    figure: "240 ms",
    measure: "p95 API response time",
    bars: { before: ["1.8 s", 100], after: ["240 ms", 13] },
    title: "Performance and architecture remediation for a compliance SaaS platform",
    href: "/case-studies/compliance-saas-performance-remediation",
  },
  {
    tone: "story-magenta",
    industry: "Professional services",
    figure: "< 45 s",
    measure: "to classify a document",
    bars: { before: ["8 min", 100], after: ["< 45 s", 9] },
    title: "An auditable document intelligence pipeline",
    href: "/case-studies/document-intelligence-pipeline",
  },
] as const;

const PHASES = [
  ["Discovery", "Scope, constraints and risks are documented before any design work begins."],
  ["Architecture", "Components, data flows and stack decisions, each recorded with its rationale."],
  ["Engineering", "Senior-led delivery against the specification, peer-reviewed and tested."],
  ["Deployment", "Staged releases behind health checks, with monitoring and a rollback plan."],
  ["Optimization", "Measured under real load, then tuned against the targets set in discovery."],
];

const MODELS = [
  { name: "Fixed-scope project", fit: "Well-defined scope and budget", basis: "Quoted per scope" },
  { name: "Dedicated team", fit: "Continuous product development", basis: "Monthly" },
  {
    name: "Staff augmentation",
    fit: "Specific skills required at short notice",
    basis: "Hourly, monthly or contract-to-hire",
  },
  { name: "Managed services", fit: "Systems already in production", basis: "SLA-based retainer" },
];

const COMMITMENTS = [
  ["Full IP transfer", "Source code, designs and documentation are yours on delivery."],
  ["NDA before discovery", "Confidentiality agreements signed on request, before any briefing."],
  ["Peer-reviewed, tested code", "Every change is reviewed by a second engineer and tested."],
  ["Documented architecture", "Decisions are recorded so your team can operate and extend them."],
  ["Post-deployment warranty", "Defects found after go-live are corrected under warranty."],
];

const d = (v: string | number, k = "--i") => ({ [k]: v }) as CSSProperties;

export default function Home() {
  return (
    <>
      <PageFx />

      {/* HERO */}
      <HeroStage className="hero2 dark">
        <div className="hero2-aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="hero2-grid" aria-hidden="true" />
        <div className="wrap hero2-inner">
          <h1 id="hero-h" className="hero2-title">
            <span className="hw" style={d(0)}>
              Make
            </span>{" "}
            <span className="hw" style={d(1)}>
              It
            </span>{" "}
            <span className="hw gradient-text" style={d(2)}>
              Perform.
            </span>
          </h1>
          <p className="lead hero2-lead hin" style={d(3)}>
            INX is a technology consulting and engineering firm. We design the architecture first,
            then deliver software, AI and enterprise systems, led by senior engineers accountable
            for the result.
          </p>
          <div className="hero2-cta hin" style={d(4)}>
            <Link className="btn btn-primary btn-glow" href="/contact">
              Start a project <Arrow />
            </Link>
            <Link className="btn btn-ghost" href="/services/technology-consulting#architecture-sprint">
              Book an Architecture Sprint
            </Link>
          </div>
          <div className="hero2-stage">
            <div className="float float-main">
              <ArchitectureMap />
            </div>
            <div className="float float-l" aria-hidden="true">
              <span className="fc-label">Compliance SaaS · p95 API response</span>
              <span className="fc-figure">240 ms</span>
              <span className="chip chip-ok">from 1.8 s</span>
              <span className="fc-bars">
                <i style={{ height: "100%" }} />
                <i style={{ height: "14%" }} />
              </span>
            </div>
            <div className="float float-r" aria-hidden="true">
              <span className="fc-label">Last-mile dispatch · SLA compliance</span>
              <span className="fc-figure">94%</span>
              <span className="chip chip-review">from 78% in 90 days</span>
              <span className="fc-bars">
                <i style={{ height: "78%" }} />
                <i style={{ height: "94%" }} />
              </span>
            </div>
          </div>
          <dl className="proof2">
            <div>
              <dt>Projects delivered</dt>
              <dd data-count>8+</dd>
            </div>
            <div>
              <dt>Industries served</dt>
              <dd data-count>4+</dd>
            </div>
            <div>
              <dt>Games published on Google Play</dt>
              <dd data-count>5</dd>
            </div>
          </dl>
        </div>
      </HeroStage>

      <SectionNav links={SECTIONS} />

      {/* CAPABILITIES */}
      <section id="sprint" className="dark section" aria-labelledby="deliver-h">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Capabilities</p>
            <h2 id="deliver-h" className="h1 mt-4">
              End-to-end delivery, from architecture to <em>production</em>
            </h2>
          </div>
          <CapabilityTabs tabs={TABS} />
        </div>
      </section>

      {/* PRACTICES */}
      <section id="practices" className="section" aria-labelledby="practices-h">
        <div className="wrap">
          <div className="section-head split-head">
            <div>
              <p className="kicker">Practices</p>
              <h2 id="practices-h" className="h1 mt-4">
                Twelve practices, <em>one engineering standard</em>
              </h2>
            </div>
            <p className="lead">
              Every engagement begins with the architecture, whichever practice leads it. Select a
              practice to see its scope, offerings and engagement approach.
            </p>
          </div>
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

      {/* OUTCOMES */}
      <section id="outcomes" className="section pt-0" aria-labelledby="stories-h">
        <div className="wrap">
          <div className="section-head flex max-w-none flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">Outcomes</p>
              <h2 id="stories-h" className="h1 mt-4 max-w-[16ch]">
                Documented results for <em>our clients</em>
              </h2>
            </div>
            <Link className="link" href="/case-studies">
              View all case studies <Arrow />
            </Link>
          </div>
          <ul className="stories">
            {STORIES.map((s, i) => (
              <li key={s.href} data-reveal style={d(i * 120 + "ms", "--d")}>
                <a className={"story " + s.tone} href={s.href}>
                  <span className="story-eyebrow">{s.industry}</span>
                  <span className="story-figure" data-count>
                    {s.figure}
                  </span>
                  <span className="story-measure">{s.measure}</span>
                  <span className="story-bars">
                    {(["before", "after"] as const).map((k) => (
                      <span key={k} className={"sbar sbar--" + k}>
                        <span className="sbar-k">{k === "before" ? "Before" : "After"}</span>
                        <span className="sbar-track">
                          <span className="sbar-fill" style={d(s.bars[k][1] + "%", "--w")} />
                        </span>
                        <span className="sbar-v">{s.bars[k][0]}</span>
                      </span>
                    ))}
                  </span>
                  <span className="story-title">{s.title}</span>
                  <span className="story-go">
                    Read the case study <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] text-muted">
            Client names are withheld under confidentiality agreements.
          </p>
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="section dark approach" aria-labelledby="phases-h">
        <div className="wrap approach-grid">
          <div className="approach-head">
            <p className="kicker">Approach</p>
            <h2 id="phases-h" className="h1 mt-4">
              A structured, five-phase <em>delivery methodology</em>
            </h2>
            <p className="lead mt-6">
              Each phase closes with a documented deliverable and a review, so scope, risk and
              progress remain visible at every stage of the engagement.
            </p>
            <Link className="link mt-8 text-white" href="/how-we-work">
              How an engagement runs <Arrow />
            </Link>
          </div>
          <ol className="track" data-track>
            {PHASES.map(([name, line], i) => (
              <li key={name}>
                <span className="track-no">0{i + 1}</span>
                <span className="track-body">
                  <span className="track-name">{name}</span>
                  <span className="track-line">{line}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section id="industries" className="section" aria-labelledby="ind-h">
        <div className="wrap">
          <div className="section-head split-head">
            <div>
              <p className="kicker">Industries</p>
              <h2 id="ind-h" className="h1 mt-4">
                Solutions shaped by <em>industry context</em>
              </h2>
            </div>
            <p className="lead">
              Each sector brings its own regulations, integrations and operating constraints. Our
              industry pages set out the systems we design and deliver for each one.
            </p>
          </div>
          <ul className="ind-row" data-reveal>
            {INDUSTRIES.map((ind, i) => {
              const ph = INDUSTRY_PHOTO[ind.slug];
              return (
                <li key={ind.slug}>
                  <a className="ind" href={"/industries/" + ind.slug}>
                    <img
                      src={"/assets/img/photo-" + ph.id + "-960.webp"}
                      srcSet={
                        "/assets/img/photo-" +
                        ph.id +
                        "-500.webp 500w, /assets/img/photo-" +
                        ph.id +
                        "-960.webp 960w"
                      }
                      sizes="(max-width: 1023px) 50vw, 40vw"
                      alt={ph.alt}
                      width={960}
                      height={720}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="ind-no">0{i + 1}</span>
                    <span className="ind-vert" aria-hidden="true">
                      {ind.name}
                    </span>
                    <span className="ind-body">
                      <span className="ind-name">{ind.name}</span>
                      <span className="ind-line">{ind.blurb}</span>
                      <span className="ind-go">
                        Explore the industry <Arrow />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* TECHNOLOGY: never partner badges (D13) */}
      <section id="technology" className="section rule-top" aria-labelledby="tech-h">
        <div className="wrap tech-grid">
          <div>
            <p className="kicker">Technology</p>
            <h2 id="tech-h" className="h1 mt-4">
              Technologies and platforms <em>we deliver</em>
            </h2>
            <p className="lead mt-6">
              Delivered through our own engineers and our sourcing network, across the stacks our
              clients already operate.
            </p>
            <dl className="tech-cats">
              {TECH_STACK.map((g) => (
                <div key={g.category}>
                  <dt>{g.category}</dt>
                  <dd>{g.items.map((t) => t.name).join(", ")}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-[13px] text-muted">
              Product names and logos belong to their respective owners; no partnership is implied.
            </p>
          </div>
          <TechOrbit items={TECH_STACK.flatMap((g) => g.items)} />
        </div>
      </section>

      {/* ENGAGEMENT MODELS + COMMITMENTS */}
      <section id="engagement" className="section rule-top" aria-labelledby="eng-h">
        <div className="wrap">
          <div className="section-head split-head">
            <div>
              <p className="kicker">Engagement</p>
              <h2 id="eng-h" className="h1 mt-4">
                Engagement models aligned to <em>your operating needs</em>
              </h2>
            </div>
            <p className="lead">
              Select the commercial structure that suits your scope, timeline and internal
              capacity. Every model carries the same delivery standards.
            </p>
          </div>
          <ul className="models2">
            {MODELS.map((m, i) => (
              <li key={m.name} className="model spot" data-reveal style={d(i * 90 + "ms", "--d")}>
                <span className="model-no">0{i + 1}</span>
                <span className="model-name">{m.name}</span>
                <span className="model-k">Best suited to</span>
                <span className="model-fit">{m.fit}</span>
                <span className="chip chip-plain model-basis">{m.basis}</span>
              </li>
            ))}
          </ul>
          <div className="commit dark" data-reveal>
            <h3 className="h2 commit-h">
              Our commitments on <em>every engagement</em>
            </h3>
            <ul className="commit-list">
              {COMMITMENTS.map(([t, line]) => (
                <li key={t}>
                  <span className="commit-tick" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="14" height="14">
                      <path
                        d="M3 8.5l3 3 7-7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <b>{t}</b>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CLOSE */}
      <section className="section pt-0" aria-labelledby="close-h">
        <div className="wrap">
          <div className="close dark">
            <ParticleField className="close-art" density={0.6} />
            <div className="relative max-w-[640px]">
              <p className="kicker">Start a conversation</p>
              <h2 id="close-h" className="h1 mt-4">
                Tell us what you&rsquo;re <em>building.</em>
              </h2>
              <p className="lead mt-6">We reply within one business day.</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link className="btn btn-primary btn-glow" href="/contact">
                  Start a project <Arrow />
                </Link>
                <Link className="btn btn-ghost" href="/services/technology-consulting#architecture-sprint">
                  Book an Architecture Sprint
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

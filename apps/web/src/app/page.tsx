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
import { TechOrbit } from "@/components/site/TechOrbit";
import { ParticleField } from "@/components/site/ParticleField";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Carousel } from "@/components/page/Carousel";
import { TopicTiles } from "@/components/page/Modules";
import { InsightCard, StoryCard } from "@/components/page/Page";
import { AskButton } from "@/components/shell/ShellButtons";
import { SITE } from "@/config/site";
import { CLIENT_CASES } from "@/content/caseStudies";
import { INSIGHTS } from "@/content/insights";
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

/* Hero waves: each path repeats every 1400 units, so sliding the 2800-wide layer by half loops seamlessly. */
const WAVES = [
  "M0 330 C175 270 525 390 700 330 S1225 390 1400 330 S1925 390 2100 330 S2625 390 2800 330 V540 H0 Z",
  "M0 380 C175 335 525 425 700 380 S1225 425 1400 380 S1925 425 2100 380 S2625 425 2800 380 V540 H0 Z",
  "M0 420 C175 350 525 490 700 420 S1225 490 1400 420 S1925 490 2100 420 S2625 490 2800 420 V540 H0 Z",
];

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
        <div className="hero2-waves" aria-hidden="true">
          {WAVES.map((w) => (
            <svg key={w} viewBox="0 0 2800 540" preserveAspectRatio="none">
              <path d={w} />
            </svg>
          ))}
        </div>
        <div className="hero2-grid" aria-hidden="true" />
        <div className="wrap hero2-inner">
          <h1 id="hero-h" className="hero2-title">
            <span className="hmask">
              <span className="hw" style={d(0)}>
                Make
              </span>
            </span>{" "}
            <span className="hmask">
              <span className="hw" style={d(1)}>
                It
              </span>
            </span>{" "}
            <span className="hmask">
              <span className="hw hroll" style={d(2)}>
                <span className="gradient-text hroll-a">Perform.</span>
                <span className="gradient-text hroll-b" data-text="Perform." aria-hidden="true" />
              </span>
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

      {/* SPOTLIGHT */}
      <nav className="spot-bar-wrap" aria-label="In focus">
        <div className="wrap">
          <div className="spot-bar">
            <span className="spot-bar-k">In focus</span>
            <ul>
              <li>
                <Link href="/services/technology-consulting#architecture-sprint">Architecture Sprint</Link>
              </li>
              <li>
                <Link href="/services/ai-intelligent-automation">AI &amp; intelligent automation</Link>
              </li>
              <li>
                <Link href="/services/staff-augmentation">Staff augmentation</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* SPRINT PROMO: the only place outside the Sprint page that says "fixed price" */}
      <section className="section pb-0" aria-labelledby="sprint-promo-h">
        <div className="wrap">
          <div className="banner dark">
            <h2 id="sprint-promo-h" className="banner-title">
              Validate the architecture <em>before you commit budget</em>
            </h2>
            <div className="banner-side">
              <p className="banner-body">
                The Architecture Sprint: fixed scope, fixed price, two to three weeks. A senior architect
                maps the system, identifies the risks and proves the most complex component works.
              </p>
              <Link className="btn btn-light" href="/services/technology-consulting#architecture-sprint">
                About the Sprint <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section id="outcomes" className="section" aria-labelledby="stories-h">
        <div className="wrap">
          <div className="section-head head-action">
            <div>
              <p className="kicker">Outcomes</p>
              <h2 id="stories-h" className="h1 mt-4 max-w-[16ch]">
                Documented results for <em>our clients</em>
              </h2>
            </div>
            <Link className="link" href="/case-studies">
              All case studies <Arrow />
            </Link>
          </div>
          <Carousel label="Case studies" wideFirst>
            {CLIENT_CASES.map((cs) => (
              <StoryCard key={cs.slug} cs={cs} reveal={false} />
            ))}
          </Carousel>
          <p className="mt-6 text-[14px] text-muted">
            Client names are withheld under confidentiality agreements.
          </p>
        </div>
      </section>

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

      {/* PRACTICES: topic tiles, one group per row heading */}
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
          {PRACTICE_GROUPS.map((g) => (
            <div key={g} className="tile-group">
              <h3 className="tile-group-h">{g}</h3>
              <TopicTiles
                cols={4}
                items={PRACTICES.filter((p) => p.group === g).map((p) => ({
                  title: p.name,
                  href: "/services/" + p.slug,
                  body: p.outcome,
                  eyebrow: p.offerings.slice(0, 2).join(" · "),
                }))}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ASK INX FEATURE BAND */}
      <section className="section pt-0" aria-labelledby="ask-h">
        <div className="wrap">
          <div className="ask-band">
            <div className="ask-band-text">
              <p className="kicker">Ask INX</p>
              <h2 id="ask-h" className="h1 mt-4">
                Questions about INX? <em>Ask them here.</em>
              </h2>
              <p className="lead mt-6">
                Our assistant answers from this website only: services, industries, case studies and how
                an engagement runs. When you are ready, it hands you to our team.
              </p>
              <AskButton className="btn btn-primary mt-8">
                Ask a question <Arrow />
              </AskButton>
            </div>
            <div className="ask-band-art" aria-hidden="true">
              <span className="ask-bubble ask-bubble--q">What does the Architecture Sprint include?</span>
              <span className="ask-bubble ask-bubble--a">
                An architecture document, a stack decision record, a risk register, a delivery plan and a
                working proof of concept, in two to three weeks.
              </span>
              <span className="ask-bubble ask-bubble--q">How do I start?</span>
            </div>
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="section rule-top" aria-labelledby="ins-h">
        <div className="wrap">
          <div className="section-head head-action">
            <div>
              <p className="kicker">Insights</p>
              <h2 id="ins-h" className="h1 mt-4">
                Architecture and engineering, <em>written down</em>
              </h2>
            </div>
            <Link className="link" href="/insights">
              All insights <Arrow />
            </Link>
          </div>
          <Carousel label="Insights">
            {[...INSIGHTS]
              .sort((x, y) => y.published.localeCompare(x.published))
              .map((post) => (
                <InsightCard key={post.slug} post={post} />
              ))}
          </Carousel>
        </div>
      </section>

      {/* BENTO: how we work, about, careers */}
      <section className="section pt-0" aria-label="About INX">
        <div className="wrap bento">
          <Link className="bento-tile bento-tall dark" href="/how-we-work">
            <span className="kicker">How we work</span>
            <span className="bento-title">
              A structured, five-phase <em>delivery methodology</em>
            </span>
            <ol className="bento-phases">
              {PHASES.map(([name]) => (
                <li key={name}>{name}</li>
              ))}
            </ol>
            <span className="link text-white">
              How an engagement runs <Arrow />
            </span>
          </Link>
          <Link className="bento-tile bento-a" href="/about">
            <span className="kicker">About INX</span>
            <span className="bento-title">
              Architecture first, <em>senior-led</em>
            </span>
            <span className="bento-body">Our firm, principles and leadership.</span>
            <span className="link">
              About us <Arrow />
            </span>
          </Link>
          <Link className="bento-tile bento-b" href="/careers">
            <span className="kicker">Careers</span>
            <span className="bento-title">
              Engineering careers built on <em>craft</em>
            </span>
            <span className="bento-body">Open roles and general applications.</span>
            <span className="link">
              Explore careers <Arrow />
            </span>
          </Link>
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

      {/* OFFICES */}
      <section className="section rule-top" aria-labelledby="off-h">
        <div className="wrap offices-band">
          <div>
            <p className="kicker">Offices</p>
            <h2 id="off-h" className="h1 mt-4">
              Based in <em>Chennai</em>
            </h2>
            <p className="lead mt-6">Two offices in Tamil Nadu, India, working with clients across industries.</p>
            <Link className="link mt-8" href="/about/offices">
              Our offices <Arrow />
            </Link>
          </div>
          <ul className="office-cards">
            {SITE.offices.map((o) => (
              <li key={o.label} className="office-card">
                <h3 className="office-name">{o.label}</h3>
                <address>
                  {o.lines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </address>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section pt-0" aria-labelledby="nl-h">
        <div className="wrap">
          <div className="nl-band dark">
            <div>
              <p className="kicker">Insights by email</p>
              <h2 id="nl-h" className="h2 mt-4">
                New articles on architecture and delivery, <em>when they publish</em>
              </h2>
            </div>
            <div className="nl-card">
              <NewsletterForm />
            </div>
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

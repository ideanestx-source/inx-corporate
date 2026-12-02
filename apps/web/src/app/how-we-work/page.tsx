import Link from "next/link";
import { Arrow, CtaBand, PageHero, SectionHead, SPRINT_HREF, Tick } from "@/components/page/Page";
import { SectionBar } from "@/components/page/Modules";
import { PageFx } from "@/components/site/PageFx";
import { SectionNav } from "@/components/site/SectionNav";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Software Delivery Process: Five Phases and Engagement Models",
  description:
    "The INX software delivery process: discovery, architecture, engineering, deployment and optimization, what you receive at each phase, and four engagement models.",
  path: "/how-we-work",
});

/* The five phases (brief sections 5 and 8). Each lists what happens and what the client receives. */
const PHASES = [
  {
    name: "Discovery",
    line: "Scope, constraints and risks are documented before any design work begins.",
    does: [
      "Stakeholder interviews across business, product and engineering",
      "Review of existing systems, data, integrations and contracts",
      "Constraints recorded: budget, compliance, timeline and team",
      "Success measures agreed and written down",
    ],
    gets: [
      "Discovery brief and scope statement",
      "Agreed success criteria and performance targets",
      "Initial risk list",
      "NDA signed before discovery, on request",
    ],
  },
  {
    name: "Architecture",
    line: "Components, data flows and stack decisions, each recorded with its rationale.",
    does: [
      "Component boundaries, data flows and integration design",
      "Stack options compared against the constraints",
      "Security, scalability and failure modes designed in",
      "The riskiest assumption tested in code where it matters",
    ],
    gets: [
      "Architecture document",
      "Stack decision record",
      "Risk register with owners and mitigations",
      "Phased delivery plan and estimate",
    ],
  },
  {
    name: "Engineering",
    line: "Senior-led delivery against the specification, peer-reviewed and tested.",
    does: [
      "Delivery in short iterations against the written specification",
      "Every change reviewed by a second engineer",
      "Automated tests written alongside the code",
      "Regular demonstrations of working software",
    ],
    gets: [
      "Working software at the end of each iteration",
      "Source code in your repository from the first commit",
      "Test results and progress reports",
      "An updated risk register",
    ],
  },
  {
    name: "Deployment",
    line: "Staged releases behind health checks, with monitoring and a rollback plan.",
    does: [
      "Staged releases with health checks at each stage",
      "Monitoring, logging and alerting configured before go-live",
      "A rehearsed rollback plan",
      "Handover sessions with your operations team",
    ],
    gets: [
      "Release notes and deployment runbooks",
      "Monitoring dashboards and alert definitions",
      "Documented rollback procedure",
      "Operational handover documentation",
    ],
  },
  {
    name: "Optimization",
    line: "Measured under real load, then tuned against the targets set in discovery.",
    does: [
      "Performance measured under production load",
      "Tuning against the targets agreed in discovery",
      "Defects corrected under the post-deployment warranty",
      "Next-phase priorities identified with your team",
    ],
    gets: [
      "Performance report against agreed targets",
      "Implemented tuning changes",
      "Warranty support",
      "Recommendations for the next phase",
    ],
  },
];

const MODELS = ["Fixed-scope project", "Dedicated team", "Staff augmentation", "Managed services"];
const ROWS: [string, string[]][] = [
  [
    "Best suited to",
    [
      "Well-defined scope and budget",
      "Continuous product development",
      "Specific skills required at short notice",
      "Systems already in production",
    ],
  ],
  [
    "Scope",
    [
      "Agreed in writing before the build starts",
      "A rolling backlog you prioritise",
      "Set by your team, day to day",
      "Support, maintenance and monitoring of named systems",
    ],
  ],
  [
    "Team",
    [
      "Assembled by INX for the project",
      "A cross-functional pod working only on your product",
      "Individual engineers joining your team",
      "An INX support team on agreed hours",
    ],
  ],
  ["Who manages delivery", ["INX", "INX, with your product owner", "Your team", "INX, against the agreed SLA"]],
  ["Commercial basis", ["Quoted per scope", "Monthly", "Hourly, monthly or contract-to-hire", "SLA-based retainer"]],
  [
    "Change handling",
    [
      "Change requests, assessed and quoted",
      "Re-prioritised in the backlog",
      "Directed by your team",
      "Raised as tickets and handled within the SLA",
    ],
  ],
];

const COMMITMENTS = [
  ["Full IP transfer", "Source code, designs and documentation are yours on delivery."],
  ["NDA before discovery", "Confidentiality agreements signed on request, before any briefing."],
  ["Peer-reviewed, tested code", "Every change is reviewed by a second engineer and tested."],
  ["Documented architecture", "Decisions are recorded so your team can operate and extend them."],
  ["Post-deployment warranty", "Defects found after go-live are corrected under warranty."],
];

export default function HowWeWorkPage() {
  return (
    <>
      <PageFx />
      <PageHero
        crumbs={[{ name: "How we work", href: "/how-we-work" }]}
        kicker="How we work"
        title="A structured, five-phase *delivery methodology*"
        lead={
          <p>
            Each phase closes with a documented deliverable and a review, so scope, risk and progress
            remain visible at every stage. You know what you will receive before each phase begins.
          </p>
        }
        actions={
          <>
            <Link className="btn btn-primary btn-glow" href="/contact">
              Start a project <Arrow />
            </Link>
            <a className="btn btn-ghost" href="#models">
              Compare engagement models
            </a>
          </>
        }
        aside={
          <ol className="phase-mini">
            {PHASES.map((p, i) => (
              <li key={p.name}>
                <a href={"#phase-" + (i + 1)}>
                  <span>0{i + 1}</span>
                  {p.name}
                </a>
              </li>
            ))}
          </ol>
        }
      />
      <SectionBar section="company" current="/how-we-work" />
      <SectionNav
        links={[
          { id: "phases", label: "Five phases" },
          { id: "models", label: "Engagement models" },
          { id: "commitments", label: "Commitments" },
        ]}
      />

      <section id="phases" className="section" aria-labelledby="phases-h">
        <div className="wrap">
          <SectionHead
            id="phases-h"
            kicker="Five phases"
            title="What happens, and *what you receive*"
            lead="The same sequence runs at the scale of a two-week Sprint or a multi-quarter programme."
            split
          />
          <ol className="phases">
            {PHASES.map((p, i) => (
              <li key={p.name} id={"phase-" + (i + 1)} className="phase" data-reveal>
                <div className="phase-head">
                  <span className="track-no">0{i + 1}</span>
                  <h3 className="phase-name">{p.name}</h3>
                  <p className="phase-line">{p.line}</p>
                </div>
                <div className="phase-col">
                  <p className="phase-k">What happens</p>
                  <ul className="phase-list">
                    {p.does.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div className="phase-col phase-col--gets">
                  <p className="phase-k">What you receive</p>
                  <ul className="phase-list phase-list--gets">
                    {p.gets.map((x) => (
                      <li key={x}>
                        <span className="commit-tick">
                          <Tick />
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="models" className="section dark" aria-labelledby="models-h">
        <div className="wrap">
          <SectionHead
            id="models-h"
            kicker="Engagement models"
            title="Four models, *compared*"
            lead="Every model carries the same delivery standards. The difference is who sets scope, who manages delivery and how it is billed."
            split
          />
          <div className="cmp-wrap" role="region" aria-labelledby="models-h" tabIndex={0}>
            <table className="cmp">
              <caption className="sr-only">Engagement models compared</caption>
              <thead>
                <tr>
                  <td />
                  {MODELS.map((m) => (
                    <th key={m} scope="col">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, cells]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {cells.map((c, i) => (
                      <td key={MODELS[i]}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-[14px] text-[#a9a8b6]">
            Not sure which model fits? The{" "}
            <a className="underline" href={SPRINT_HREF}>
              Architecture Sprint
            </a>{" "}
            produces a delivery plan you can take into any of them.
          </p>
        </div>
      </section>

      <section id="commitments" className="section" aria-labelledby="commit-h">
        <div className="wrap">
          <div className="commit dark" data-reveal>
            <h2 id="commit-h" className="h2 commit-h">
              Our commitments on <em>every engagement</em>
            </h2>
            <ul className="commit-list">
              {COMMITMENTS.map(([t, line]) => (
                <li key={t}>
                  <span className="commit-tick">
                    <Tick />
                  </span>
                  <b>{t}</b>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

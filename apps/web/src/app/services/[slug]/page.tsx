import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { HireForm } from "@/components/forms/HireForm";
import {
  Arrow,
  CtaBand,
  Faq,
  JsonLd,
  PageHero,
  PointGrid,
  RelatedCaseStudies,
  SectionHead,
  SPRINT_HREF,
  Steps,
  TechTiles,
  Tick,
} from "@/components/page/Page";
import { SprintDocMock } from "@/components/site/Mocks";
import { Banner, ExploreMore, SectionBar } from "@/components/page/Modules";
import { PageFx } from "@/components/site/PageFx";
import { SectionNav, type SectionLink } from "@/components/site/SectionNav";
import { PRACTICES } from "@/config/practices";
import { ROLE_GROUPS } from "@/content/roles";
import { getService } from "@/content/services";
import { pageMeta, serviceLd } from "@/lib/seo";

/*
 * One template for all twelve practices (brief section 6): hero, problems, what we deliver, how the
 * engagement runs, technologies, related case studies, FAQs, CTA. Two practices add their own blocks:
 * technology-consulting features the Architecture Sprint, and staff-augmentation follows section 7
 * (roles, four-step process, models, commitments, "Hire engineers" form).
 */

export function generateStaticParams() {
  return PRACTICES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: "/services/" + slug });
}

const SPRINT_CONTACT = "/contact?service=Architecture%20Sprint";

const AUG_MODELS = [
  { name: "Hourly", fit: "Variable or part-time requirements", basis: "Billed on hours worked" },
  { name: "Monthly", fit: "Full-time engineers embedded in your team", basis: "Monthly rate per engineer" },
  { name: "Contract-to-hire", fit: "Roles you may make permanent", basis: "Conversion on agreed terms" },
];

const AUG_COMMITMENTS = [
  ["Replacement", "If a placement does not work out, we arrange a replacement with a handover."],
  ["NDA and IP assignment", "Every engineer works under an NDA, and all work product is assigned to you."],
  ["Timezone overlap", "A daily overlap with your working hours is agreed and written into the terms."],
];

const d = (k: string, v: string) => ({ [k]: v }) as CSSProperties;

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  const practice = PRACTICES.find((p) => p.slug === slug);
  if (!s || !practice) notFound();

  const isSprint = slug === "technology-consulting";
  const isAug = slug === "staff-augmentation";
  const related = PRACTICES.filter((p) => p.group === practice.group && p.slug !== slug);

  const nav: SectionLink[] = [
    { id: "problems", label: "Problems we solve" },
    isSprint
      ? { id: "architecture-sprint", label: "Architecture Sprint" }
      : isAug
        ? { id: "roles", label: "Roles" }
        : { id: "deliver", label: "What we deliver" },
    { id: "engagement", label: isAug ? "Process" : "Engagement" },
    ...(isAug
      ? [
          { id: "models", label: "Models" },
          { id: "hire", label: "Hire engineers" },
        ]
      : []),
    ...(s.tech.length ? [{ id: "technology", label: "Technologies" }] : []),
    { id: "case-studies", label: "Case studies" },
    { id: "faqs", label: "FAQs" },
  ];

  return (
    <>
      <PageFx />
      <JsonLd
        data={serviceLd({ name: practice.name, description: s.metaDescription, path: "/services/" + slug })}
      />
      <PageHero
        crumbs={[
          { name: "Services", href: "/services" },
          { name: practice.name, href: "/services/" + slug },
        ]}
        kicker={practice.name}
        title={s.headline}
        lead={<p>{s.intro}</p>}
        actions={
          <>
            <a
              className="btn btn-primary btn-glow"
              href={isAug ? "#hire" : "/contact?service=" + encodeURIComponent(practice.name)}
            >
              {isAug ? "Hire engineers" : "Start a project"} <Arrow />
            </a>
            <a className="btn btn-ghost" href={isSprint ? "#architecture-sprint" : SPRINT_HREF}>
              {isSprint ? "About the Sprint" : "Book an Architecture Sprint"}
            </a>
          </>
        }
        aside={
          <dl className="facts">
            <div>
              <dt>Outcome</dt>
              <dd>{practice.outcome}</dd>
            </div>
            <div>
              <dt>Core offerings</dt>
              <dd>{practice.offerings.join(" · ")}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>Senior-led, documented, peer-reviewed</dd>
            </div>
          </dl>
        }
      />
      <SectionBar section="services" current="/services" />
      <SectionNav links={nav} />

      {/* PROBLEMS */}
      <section id="problems" className="section" aria-labelledby="problems-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead
              id="problems-h"
              kicker="Problems we solve"
              title="Where engagements *typically begin*"
              lead="The situations buyers bring to this practice, and the ones we are set up to resolve."
            />
          </div>
          <PointGrid items={s.problems} />
        </div>
      </section>

      {/* WHAT WE DELIVER, or the Architecture Sprint on technology consulting */}
      {isSprint ? (
        <section id="architecture-sprint" className="section pt-0" aria-labelledby="sprint-h">
          <div className="wrap">
            <div className="sprint dark" data-reveal>
              <div className="sprint-copy">
                <p className="kicker">The Architecture Sprint</p>
                <h2 id="sprint-h" className="h1 mt-4">
                  Validate the architecture before you <em>commit budget</em>
                </h2>
                <p className="sprint-terms">Fixed scope. Fixed price. Two to three weeks.</p>
                <p className="lead mt-4">
                  A senior architect maps the system, identifies the risks and proves the most complex
                  component works. You receive five documents and a working proof of concept, and
                  you own all of them.
                </p>
                <ol className="sprint-list">
                  {s.deliverables.map((x, i) => (
                    <li key={x.title}>
                      <span className="sprint-no">0{i + 1}</span>
                      <span>
                        <b>{x.title}</b>
                        <span>{x.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-10 flex flex-wrap gap-3">
                  <a className="btn btn-primary btn-glow" href={SPRINT_CONTACT}>
                    Book an Architecture Sprint <Arrow />
                  </a>
                </div>
              </div>
              <div className="cap-visual sprint-visual" aria-hidden="true">
                <SprintDocMock />
              </div>
            </div>
          </div>
        </section>
      ) : isAug ? (
        <section id="roles" className="section pt-0" aria-labelledby="roles-h">
          <div className="wrap">
            <SectionHead
              id="roles-h"
              kicker="Roles available"
              title="Engineers and consultants for *the stack you run*"
              lead="Individual specialists or a team extension, screened by senior engineers before you see a profile."
              split
            />
            <div className="roles">
              {ROLE_GROUPS.map((g) => (
                <div key={g.group} className="roles-group" data-reveal>
                  <h3 className="roles-name">{g.group}</h3>
                  <ul>
                    {g.roles.map((r) => (
                      <li key={r.name} className="role">
                        {r.icon ? (
                          <img
                            src={"/assets/icons/tech/" + r.icon + ".svg"}
                            alt=""
                            width={26}
                            height={26}
                            loading="lazy"
                          />
                        ) : (
                          <span className="ttile-dot" aria-hidden="true" />
                        )}
                        <span>
                          <b>{r.name}</b>
                          <small>{r.note}</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section id="deliver" className="section pt-0" aria-labelledby="deliver-h">
          <div className="wrap">
            <SectionHead
              id="deliver-h"
              kicker="What we deliver"
              title="Concrete artefacts, *owned by you*"
              lead="Every engagement ends with working systems and the documentation to operate them."
              split
            />
            <PointGrid items={s.deliverables} cols={s.deliverables.length % 3 === 0 ? 3 : 2} />
          </div>
        </section>
      )}

      {/* HOW THE ENGAGEMENT RUNS */}
      <section id="engagement" className="section dark approach" aria-labelledby="eng-h">
        <div className="wrap approach-grid">
          <div className="approach-head">
            <p className="kicker">{isAug ? "Process" : "How the engagement runs"}</p>
            <h2 id="eng-h" className="h1 mt-4">
              {isAug ? (
                <>
                  Four steps from requirement to <em>onboarded engineer</em>
                </>
              ) : (
                <>
                  A clear sequence, with a review at <em>every stage</em>
                </>
              )}
            </h2>
            <p className="lead mt-6">
              {isAug
                ? "Timelines depend on the role. We give you a realistic estimate once the requirement is confirmed, and keep you informed at each step."
                : "Each step closes with a documented output and a review, so scope, risk and progress stay visible throughout."}
            </p>
            <Link className="link mt-8 text-white" href="/how-we-work">
              Our five-phase delivery model <Arrow />
            </Link>
          </div>
          <Steps items={s.engagement} />
        </div>
      </section>

      {/* STAFF AUGMENTATION: models, commitments, form (brief section 7) */}
      {isAug && (
        <>
          <section id="models" className="section" aria-labelledby="models-h">
            <div className="wrap">
              <SectionHead
                id="models-h"
                kicker="Engagement models"
                title="Three models, *one standard of screening*"
                lead="Choose the model that matches how long you need the role and whether you may hire permanently."
                split
              />
              <ul className="models2 models2--3">
                {AUG_MODELS.map((m, i) => (
                  <li key={m.name} className="model spot" data-reveal style={d("--d", i * 90 + "ms")}>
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
                  Written into <em>every contract</em>
                </h3>
                <ul className="commit-list">
                  {AUG_COMMITMENTS.map(([t, line]) => (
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

          <section id="hire" className="section rule-top" aria-labelledby="hire-h">
            <div className="wrap duo">
              <div className="duo-head">
                <SectionHead
                  id="hire-h"
                  kicker="Hire engineers"
                  title="Tell us the role, we reply *within one business day*"
                  lead="Share the requirement and we confirm the brief, the realistic timeline and the next steps."
                />
              </div>
              <div className="form-card">
                <HireForm />
              </div>
            </div>
          </section>
        </>
      )}

      {/* TECHNOLOGIES (filtered; never partner badges, D13) */}
      {s.tech.length > 0 && (
        <section id="technology" className="section rule-top" aria-labelledby="tech-h">
          <div className="wrap">
            <SectionHead
              id="tech-h"
              kicker="Technologies"
              title="Platforms we deliver *in this practice*"
              lead="Delivered through our own engineers and our sourcing network."
              split
            />
            <TechTiles names={s.tech} />
          </div>
        </section>
      )}

      {slug === "technology-consulting" ? null : (
        <Banner
          id="sprint-banner-h"
          title="Not sure where to start? *Validate the architecture first.*"
          body={<p>The Architecture Sprint produces a documented architecture, a risk register and a delivery plan in two to three weeks, before you commit a larger budget.</p>}
          action={
            <Link className="btn btn-light" href="/services/technology-consulting#architecture-sprint">
              About the Sprint <span className="arr" aria-hidden="true">→</span>
            </Link>
          }
        />
      )}
      <RelatedCaseStudies slugs={s.caseStudies} />

      {/* FAQS */}
      <section id="faqs" className="section rule-top" aria-labelledby="faq-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead
              id="faq-h"
              kicker="FAQs"
              title="Questions buyers *ask us*"
              lead={
                <>
                  Anything else? Email{" "}
                  <a className="link" href="mailto:contact@ideanestx.com">
                    contact@ideanestx.com
                  </a>
                  .
                </>
              }
            />
          </div>
          <Faq items={s.faqs} />
        </div>
      </section>

      {/* RELATED PRACTICES */}
      <section className="section rule-top" aria-labelledby="more-h">
        <div className="wrap">
          <SectionHead
            id="more-h"
            kicker={practice.group}
            title="Related *practices*"
            action={
              <Link className="link" href="/services">
                All twelve practices <Arrow />
              </Link>
            }
          />
          <ul className="pcards pcards--3">
            {related.map((p) => (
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
      </section>

      <ExploreMore
        title="Related *practices*"
        id="related-practices-h"
        items={PRACTICES.filter((p) => p.group === practice?.group && p.slug !== slug)
          .slice(0, 3)
          .map((p) => ({ eyebrow: p.group, title: p.name, href: "/services/" + p.slug, body: p.outcome }))}
      />
      <CtaBand
        secondary={
          isSprint
            ? { label: "Book an Architecture Sprint", href: SPRINT_CONTACT }
            : isAug
              ? { label: "Hire engineers", href: "#hire" }
              : undefined
        }
      />
    </>
  );
}

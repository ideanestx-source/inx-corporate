import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Arrow,
  CtaBand,
  JsonLd,
  PageHero,
  PointGrid,
  RelatedCaseStudies,
  SectionHead,
} from "@/components/page/Page";
import { ExploreMore, SectionBar } from "@/components/page/Modules";
import { PageFx } from "@/components/site/PageFx";
import { SectionNav } from "@/components/site/SectionNav";
import { INDUSTRIES, INDUSTRY_PHOTO } from "@/config/industries";
import { PRACTICES } from "@/config/practices";
import { getIndustry } from "@/content/industries";
import { pageMeta, serviceLd } from "@/lib/seo";

/*
 * Industry page (brief section 8): typical challenges, what INX builds, related practices, real case
 * studies only, and labelled project experience from Sai's portfolio (D51). Photographs are licensed stand-ins (D26), credited at /credits.
 */

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const c = getIndustry(slug);
  if (!c) return {};
  return pageMeta({ title: c.metaTitle, description: c.metaDescription, path: "/industries/" + slug });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  const c = getIndustry(slug);
  if (!ind || !c) notFound();
  const photo = INDUSTRY_PHOTO[slug];
  const practices = c.practices
    .map((s) => PRACTICES.find((p) => p.slug === s))
    .filter((p) => p !== undefined);
  const others = INDUSTRIES.filter((i) => i.slug !== slug);

  return (
    <>
      <PageFx />
      <JsonLd
        data={serviceLd({
          name: "Software engineering for " + ind.name,
          description: c.metaDescription,
          path: "/industries/" + slug,
        })}
      />
      <PageHero
        crumbs={[
          { name: "Industries", href: "/industries" },
          { name: ind.name, href: "/industries/" + slug },
        ]}
        kicker={ind.name}
        title={c.headline}
        lead={<p>{c.intro}</p>}
        actions={
          <>
            <Link className="btn btn-primary btn-glow" href="/contact">
              Start a project <Arrow />
            </Link>
            <a className="btn btn-ghost" href="#builds">
              What we build
            </a>
          </>
        }
        aside={
          <figure className="ind-photo">
            <img
              src={"/assets/img/photo-" + photo.id + "-960.webp"}
              srcSet={`/assets/img/photo-${photo.id}-500.webp 500w, /assets/img/photo-${photo.id}-960.webp 960w`}
              sizes="(max-width: 1023px) 100vw, 40vw"
              alt={photo.alt}
              width={960}
              height={720}
              fetchPriority="high"
            />
            <figcaption>
              Stand-in photograph, not an INX client. <Link href="/credits">Credits</Link>
            </figcaption>
          </figure>
        }
      />
      <SectionBar section="industries" current="/industries" />
      <SectionNav
        links={[
          { id: "challenges", label: "Challenges" },
          { id: "builds", label: "What we build" },
          { id: "practices", label: "Practices" },
          { id: "case-studies", label: "Case studies" },
          ...(c.useCases.length ? [{ id: "use-cases", label: "Experience" }] : []),
        ]}
      />

      <section id="challenges" className="section" aria-labelledby="ch-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead
              id="ch-h"
              kicker="Typical challenges"
              title="The constraints we *design around*"
              lead={`What makes ${ind.name} systems harder than they look, and what the architecture has to account for from the start.`}
            />
          </div>
          <PointGrid items={c.challenges} />
        </div>
      </section>

      <section id="builds" className="section dark" aria-labelledby="builds-h">
        <div className="wrap">
          <SectionHead
            id="builds-h"
            kicker="What INX builds"
            title={`Systems we deliver for *${ind.name}*`}
            lead="Designed architecture first, delivered by senior-led teams, documented for the people who will operate them."
            split
          />
          <PointGrid items={c.builds} cols={c.builds.length % 3 === 0 ? 3 : 2} />
        </div>
      </section>

      <section id="practices" className="section" aria-labelledby="pr-h">
        <div className="wrap">
          <SectionHead
            id="pr-h"
            kicker="Practices"
            title="The practices that *lead this work*"
            action={
              <Link className="link" href="/services">
                All twelve practices <Arrow />
              </Link>
            }
          />
          <ul className={"pcards" + (practices.length === 3 ? " pcards--3" : "")}>
            {practices.map((p) => (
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

      <RelatedCaseStudies slugs={c.caseStudies} title={`Documented results in *${ind.name}*`} />

      {c.useCases.length > 0 && (
        <section id="use-cases" className="section rule-top" aria-labelledby="uc-h">
          <div className="wrap">
            <SectionHead
              id="uc-h"
              kicker="Project experience"
              title="Our work in *this sector*"
              lead="Each entry is labelled by status: client engineering, internal work, proposal or solution concept. Client identities and confidential details are withheld."
              split
            />
            <ul className="usecases">
              {c.useCases.map((u, i) => (
                <li key={u.title} className="usecase" data-reveal>
                  <span className="uc-status">{u.status}</span>
                  <span className="usecase-no">0{i + 1}</span>
                  <h3 className="point-title">{u.title}</h3>
                  <p className="point-body">{u.scope}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section rule-top" aria-labelledby="other-h">
        <div className="wrap">
          <SectionHead id="other-h" kicker="Industries" title="Other *industries*" />
          <ul className="ind-links">
            {others.map((o) => (
              <li key={o.slug}>
                <a href={"/industries/" + o.slug}>
                  <img
                    src={"/assets/img/photo-" + INDUSTRY_PHOTO[o.slug].id + "-500.webp"}
                    alt=""
                    width={96}
                    height={72}
                    loading="lazy"
                  />
                  <span>{o.name}</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ExploreMore
        title="Practices that lead *this work*"
        id="ind-practices-h"
        items={practices.slice(0, 3).map((p) => ({ eyebrow: "Practice", title: p.name, href: "/services/" + p.slug, body: p.outcome }))}
      />
      <CtaBand />
    </>
  );
}

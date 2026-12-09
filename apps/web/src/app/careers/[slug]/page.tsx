import Link from "next/link";
import { notFound } from "next/navigation";
import { CareersForm } from "@/components/forms/CareersForm";
import { ExploreMore } from "@/components/page/Modules";
import { Arrow, formatDate, JsonLd, PageHero, SectionHead } from "@/components/page/Page";
import { PageFx } from "@/components/site/PageFx";
import { OPEN_ROLES } from "@/content/roles";
import { jobPostingLd, pageMeta } from "@/lib/seo";

/*
 * Role detail (docs/reference-notes.md section 3.9). One page per entry in OPEN_ROLES, with JobPosting
 * structured data. OPEN_ROLES is empty until INX supplies real openings, so no role page or JobPosting
 * exists yet. Cache Components needs at least one static param, so the empty case uses a reserved slug that
 * resolves to a 404.
 */
const RESERVED = "_none";

export function generateStaticParams() {
  return OPEN_ROLES.length ? OPEN_ROLES.map((r) => ({ slug: r.slug })) : [{ slug: RESERVED }];
}

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">) {
  const { slug } = await params;
  const r = OPEN_ROLES.find((x) => x.slug === slug);
  if (!r) return {};
  return pageMeta({
    // Role and location, or the role alone when that would run past 65 characters.
    title: `${r.title}: ${r.location}`.length > 65 ? r.title : `${r.title}: ${r.location}`,
    description: r.summary.slice(0, 158),
    path: "/careers/" + slug,
  });
}

export default async function RolePage({ params }: PageProps<"/careers/[slug]">) {
  const { slug } = await params;
  const r = OPEN_ROLES.find((x) => x.slug === slug);
  if (!r) notFound();
  const similar = OPEN_ROLES.filter((o) => o.slug !== slug && o.team === r.team).slice(0, 3);
  const path = "/careers/" + slug;

  return (
    <>
      <PageFx />
      <JsonLd data={jobPostingLd(r)} />
      <PageHero
        crumbs={[
          { name: "Careers", href: "/careers" },
          { name: r.title, href: path },
        ]}
        kicker={r.team}
        title={r.title}
        lead={<p>{r.summary}</p>}
        actions={
          <a className="btn btn-primary btn-glow" href="#apply">
            Apply for this role <Arrow />
          </a>
        }
        compact
      />

      <section className="section" aria-labelledby="role-h">
        <div className="wrap duo">
          <div className="duo-head">
            <h2 id="role-h" className="h2">
              About the role
            </h2>
            <dl className="role-meta">
              <div>
                <dt>Location</dt>
                <dd>{r.location}</dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>{r.team}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{r.type}</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>{r.experience}</dd>
              </div>
              <div>
                <dt>Posted</dt>
                <dd>{formatDate(r.posted)}</dd>
              </div>
            </dl>
          </div>
          <div className="prose">
            {r.sections.map((s) => (
              <div key={s.heading}>
                <h3>{s.heading}</h3>
                <ul>
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
            <p>
              <a className="btn btn-primary" href="#apply">
                Apply for this role <Arrow />
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="apply" className="section rule-top" aria-labelledby="apply-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead
              id="apply-h"
              kicker="Apply"
              title="Tell us about *your work*"
              lead="Share a profile and a short note. You can upload your CV or link to it."
            />
          </div>
          <div className="form-card">
            <CareersForm position={r.title} />
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <ExploreMore
          title="Similar *roles*"
          id="similar-h"
          items={similar.map((o) => ({ eyebrow: o.team + " · " + o.location, title: o.title, href: "/careers/" + o.slug }))}
        />
      )}
      <p className="wrap pb-12">
        <Link className="link" href="/careers#roles">
          All open roles <Arrow />
        </Link>
      </p>
    </>
  );
}

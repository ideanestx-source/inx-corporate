import { CareersForm } from "@/components/forms/CareersForm";
import { Arrow, CtaBand, PageHero, Placeholder, PointGrid, SectionHead } from "@/components/page/Page";
import { PageFx } from "@/components/site/PageFx";
import { SectionNav } from "@/components/site/SectionNav";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Careers at INX: Software Engineering Jobs in Chennai",
  description:
    "Software engineering jobs in Chennai at INX: architecture-first delivery, senior-led code review and documented work. See open roles or send a general application.",
  path: "/careers",
});

/* Careers (brief section 8). Culture copy is Claude's draft for Sai's review. Open roles: PLACEHOLDER. */

const CULTURE = [
  {
    title: "Architecture first",
    body: "You will design before you build. Decisions are discussed, recorded and reviewed, and you will be expected to explain the reasoning behind yours.",
  },
  {
    title: "Senior-led review",
    body: "Every change is reviewed by a second engineer. Review is where most learning happens, and it runs in both directions.",
  },
  {
    title: "Documented work",
    body: "We write things down: architecture documents, decision records, runbooks. Good documentation is treated as part of the deliverable, not an afterthought.",
  },
  {
    title: "Real production systems",
    body: "The work spans software, AI and enterprise platforms in production for clients across industries, with outcomes that are measured.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageFx />
      <PageHero
        crumbs={[{ name: "Careers", href: "/careers" }]}
        kicker="Careers"
        title="Engineering careers built on *craft and clarity*"
        lead={
          <p>
            We look for engineers, designers and consultants who care how systems are designed, not
            only how fast they ship. If that describes you, we would like to hear from you.
          </p>
        }
        actions={
          <>
            <a className="btn btn-primary btn-glow" href="#apply">
              Apply now <Arrow />
            </a>
            <a className="btn btn-ghost" href="#roles">
              Open roles
            </a>
          </>
        }
        compact
      />
      <SectionNav
        links={[
          { id: "culture", label: "Culture" },
          { id: "roles", label: "Open roles" },
          { id: "apply", label: "Apply" },
        ]}
      />

      <section id="culture" className="section" aria-labelledby="cul-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead
              id="cul-h"
              kicker="Culture"
              title="How we *work together*"
              lead="The same standards we promise clients shape how we work with each other."
            />
          </div>
          <PointGrid items={CULTURE} />
        </div>
      </section>

      {/* OPEN ROLES: PLACEHOLDER until Sai supplies current openings. */}
      <section id="roles" className="section dark" aria-labelledby="roles-h">
        <div className="wrap">
          <SectionHead
            id="roles-h"
            kicker="Open roles"
            title="Current *openings*"
            split
            lead="Roles are listed here as they open. If none matches, a general application is always welcome, including for internships."
          />
          <div className="roles-empty">
            <Placeholder>current open roles</Placeholder>
            <p>
              Open positions will be listed here with location, experience and the team you would
              join. In the meantime, send a general application below.
            </p>
            <a className="link text-white" href="#apply">
              Send a general application <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section id="apply" className="section" aria-labelledby="apply-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead
              id="apply-h"
              kicker="General application"
              title="Tell us about *your work*"
              lead="Share a profile and a short note. We read every application and reply if there is a suitable opening."
            />
          </div>
          <div className="form-card">
            <CareersForm />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

import { CareersForm } from "@/components/forms/CareersForm";
import Link from "next/link";
import { FilterGrid } from "@/components/page/FilterGrid";
import { SectionBar } from "@/components/page/Modules";
import { Arrow, CtaBand, Faq, PageHero, PointGrid, SectionHead, Steps } from "@/components/page/Page";
import { PageFx } from "@/components/site/PageFx";
import { OPEN_ROLES } from "@/content/roles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Careers at INX: Jobs in Chennai, Tamil Nadu",
  description:
    "Careers at INX in Chennai: open roles in business development, sales, presales and HR, a clear eight-step hiring process, and general applications.",
  path: "/careers",
});

/* Careers (brief section 8). Culture copy approved by Sai; roles and hiring process supplied by Sai (D54). */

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

const HIRING = [
  { title: "Apply", body: "Submit your application." },
  { title: "Screening", body: "Profile and eligibility review." },
  { title: "HR discussion", body: "Initial conversation." },
  { title: "Assessment", body: "Role-specific evaluation." },
  { title: "Interview", body: "Technical or functional discussion." },
  { title: "Final review", body: "Management evaluation." },
  { title: "Offer", body: "Compensation and offer." },
  { title: "Onboarding", body: "Joining and orientation." },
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
      <SectionBar section="company" current="/careers" />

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

      <section id="roles" className="section dark" aria-labelledby="roles-h">
        <div className="wrap">
          <SectionHead
            id="roles-h"
            kicker="Open roles"
            title="Current *openings*"
            split
            lead="Roles are listed here as they open. If none matches, a general application is always welcome, including for internships."
          />
          {OPEN_ROLES.length > 0 ? (
            <FilterGrid
              noun={["role", "roles"]}
              search="Search roles"
              listClass="roles-list"
              facets={[
                { key: "team", label: "Team", options: [...new Set(OPEN_ROLES.map((r) => r.team))].map((t) => ({ slug: t, name: t })) },
                { key: "location", label: "Location", options: [...new Set(OPEN_ROLES.map((r) => r.location))].map((t) => ({ slug: t, name: t })) },
                { key: "type", label: "Type", options: [...new Set(OPEN_ROLES.map((r) => r.type))].map((t) => ({ slug: t, name: t })) },
              ]}
              items={OPEN_ROLES.map((r) => ({
                id: r.slug,
                tags: { team: [r.team], location: [r.location], type: [r.type], text: [r.title + " " + r.summary] },
                node: (
                  <Link className="role-row" href={"/careers/" + r.slug}>
                    <span className="role-row-title">{r.title}</span>
                    <span className="role-row-meta">
                      {r.team} · {r.location} · {r.type} · {r.experience}
                    </span>
                    <span className="role-row-go">
                      View role <Arrow />
                    </span>
                  </Link>
                ),
              }))}
            />
          ) : (
            <div className="roles-empty">
              <p>There are no open positions right now. A general application is always welcome.</p>
              <a className="link text-white" href="#apply">
                Send a general application <Arrow />
              </a>
            </div>
          )}
        </div>
      </section>

      <section id="hiring" className="section" aria-labelledby="hire-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead
              id="hire-h"
              kicker="How we hire"
              title="A clear, *role-specific* process"
              lead="We follow a role-specific recruitment process designed to understand each candidate's skills, experience and suitability for the position. Candidates whose profile aligns with the role requirements will be contacted by our recruitment team, and further details are shared during the process."
            />
          </div>
          <Steps items={HIRING} />
        </div>
      </section>

      <section id="apply" className="section rule-top" aria-labelledby="apply-h">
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

      <section className="section rule-top" aria-labelledby="faq-h">
        <div className="wrap duo">
          <div className="duo-head">
            <SectionHead id="faq-h" kicker="Applying" title="Questions about *applying*" />
          </div>
          <Faq
            name="careers-faq"
            items={[
              { q: "Can I apply if no role matches?", a: "Yes. A general application is always welcome, including for internships. Choose the area closest to your work." },
              { q: "How should I share my CV?", a: "Upload a PDF, DOC or DOCX file of up to 5 MB, or paste a link to it. A link to your LinkedIn profile or portfolio is required." },
              { q: "What happens after I apply?", a: "Our recruitment team reviews every application and contacts candidates whose profile aligns with the role requirements. Applications are used only for recruitment; see our privacy notice." },
              { q: "Where would I work?", a: "Current openings are full-time and on-site in Chennai, Tamil Nadu. Each role states its location and work arrangement." },
            ]}
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero, Placeholder } from "@/components/page/Page";
import { SectionBar } from "@/components/page/Modules";
import { PageFx } from "@/components/site/PageFx";
import { SITE } from "@/config/site";
import { SOCIALS } from "@/config/socials";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact INX: Start a Software Project",
  description:
    "Contact INX to start a software project or book an Architecture Sprint. Tell us what you are building and we reply within one business day. Offices in Chennai.",
  path: "/contact",
});

/*
 * Contact (brief section 8). No phone number anywhere (D9). The 30-minute discovery call link is a
 * PLACEHOLDER until Sai supplies the Zoho Bookings URL (SITE.bookingUrl).
 */

const EMAILS = [
  { label: "New projects and general enquiries", email: SITE.emails.general },
  { label: "Partnerships, media and investors", email: SITE.emails.partnerships },
  { label: "Existing clients and support", email: SITE.emails.support },
  { label: "Privacy and data requests", email: SITE.emails.privacy },
];

export default function ContactPage() {
  return (
    <>
      <PageFx />
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact" }]}
        kicker="Contact"
        title="Tell us what you’re *building.*"
        lead={
          <p>
            Share the essentials and we will route your enquiry to the right people. We reply within
            one business day. An NDA can be signed before you share any detail.
          </p>
        }
        compact
      />

      <SectionBar section="company" current="/contact" />
      <section className="section" aria-label="Enquiry form and contact details">
        <div className="wrap contact">
          <div className="form-card">
            <h2 className="h3">
              Start a <em>project</em>
            </h2>
            <p className="mt-2 mb-8 text-muted">
              A few short questions help us route your enquiry to the right people.
            </p>
            <ContactForm />
          </div>

          <aside className="contact-aside" aria-label="Other ways to reach INX">
            <div className="contact-box dark">
              <p className="kicker">Discovery call</p>
              <h2 className="h3 mt-3">
                Prefer to talk? Book <em>30 minutes</em>
              </h2>
              <p className="mt-3 text-[15px] text-[#c9c8d2]">
                A short call to understand your goals, constraints and timeline, with no obligation.
              </p>
              {SITE.bookingUrl ? (
                <a
                  className="btn btn-primary btn-sm mt-6"
                  href={SITE.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a discovery call
                </a>
              ) : (
                <div className="mt-6 grid justify-items-start gap-3">
                  {/* PLACEHOLDER: booking link to be supplied by INX (Zoho Bookings, brief section 14). */}
                  <span
                    className="btn btn-primary btn-sm pointer-events-none opacity-60"
                    aria-disabled="true"
                  >
                    Book a discovery call
                  </span>
                  <Placeholder>booking link</Placeholder>
                </div>
              )}
            </div>

            <div className="contact-box">
              <p className="phase-k">Email</p>
              <ul className="contact-list">
                {EMAILS.map((e) => (
                  <li key={e.email}>
                    <span>{e.label}</span>
                    <a className="link" href={"mailto:" + e.email}>
                      {e.email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-box">
              <p className="phase-k">Offices</p>
              <div className="contact-list">
                {SITE.offices.map((o) => (
                  <address key={o.label}>
                    <b className="block">{o.label}</b>
                    {o.lines.map((l) => (
                      <span key={l} className="block text-muted">
                        {l}
                      </span>
                    ))}
                  </address>
                ))}
              </div>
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
          </aside>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { ConsentMap } from "@/components/page/ConsentMap";
import { ExploreMore, SectionBar } from "@/components/page/Modules";
import { Arrow, CtaBand, PageHero, SectionHead } from "@/components/page/Page";
import { PageFx } from "@/components/site/PageFx";
import { SITE } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "INX Offices: Chennai and Avadi, Tamil Nadu",
  description:
    "INX offices in Chennai and Avadi, Tamil Nadu, India: addresses, the email to use for each kind of enquiry, and an area map that loads only with your consent.",
  path: "/about/offices",
});

const openInMaps = (lines: readonly string[]) =>
  "https://www.openstreetmap.org/search?query=" + encodeURIComponent(lines.join(", "));

export default function OfficesPage() {
  return (
    <>
      <PageFx />
      <PageHero
        crumbs={[
          { name: "About", href: "/about" },
          { name: "Offices", href: "/about/offices" },
        ]}
        kicker="Offices"
        title="Two offices in *Tamil Nadu*"
        lead={
          <p>
            INX works from Chennai and Avadi, with clients across industries. Write to us before you
            visit so the right person is there to meet you.
          </p>
        }
        actions={
          <Link className="btn btn-primary btn-glow" href="/contact">
            Contact us <Arrow />
          </Link>
        }
        compact
      />
      <SectionBar section="company" current="/about/offices" />

      <section className="section" aria-labelledby="off-h">
        <div className="wrap">
          <SectionHead
            id="off-h"
            kicker="Where to find us"
            title="Chennai and *Avadi*"
            lead="Addresses are from our company registration. We do not publish a telephone number: email is the fastest way to reach us."
            split
          />
          <ul className="office-cards office-cards--page">
            {SITE.offices.map((o) => (
              <li key={o.label} className="office-card">
                <h3 className="office-name">{o.label}</h3>
                <address>
                  {o.lines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </address>
                <p className="office-meta">
                  <a href={"mailto:" + SITE.emails.general}>{SITE.emails.general}</a>
                  <a href={openInMaps(o.lines)} target="_blank" rel="noopener noreferrer">
                    Find on OpenStreetMap<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            {/* PLACEHOLDER: exact building pins and office photographs, to be supplied by INX. */}
            <ConsentMap />
          </div>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="mail-h">
        <div className="wrap">
          <SectionHead
            id="mail-h"
            kicker="Which email"
            title="Write to the *right inbox*"
            lead="One address for each kind of enquiry. We reply within one business day."
            split
          />
          <dl className="emails">
            <div>
              <dt>New business and general enquiries</dt>
              <dd>
                <a href={"mailto:" + SITE.emails.general}>{SITE.emails.general}</a>
              </dd>
            </div>
            <div>
              <dt>Partnerships, media and investors</dt>
              <dd>
                <a href={"mailto:" + SITE.emails.partnerships}>{SITE.emails.partnerships}</a>
              </dd>
            </div>
            <div>
              <dt>Support for existing clients</dt>
              <dd>
                <a href={"mailto:" + SITE.emails.support}>{SITE.emails.support}</a>
              </dd>
            </div>
            <div>
              <dt>Privacy requests</dt>
              <dd>
                <a href={"mailto:" + SITE.emails.privacy}>{SITE.emails.privacy}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <ExploreMore
        items={[
          { eyebrow: "Company", title: "About INX", href: "/about", body: "Our firm, principles and leadership." },
          { eyebrow: "Company", title: "Careers", href: "/careers" },
          { eyebrow: "Company", title: "How we work", href: "/how-we-work" },
        ]}
      />
      <CtaBand />
    </>
  );
}

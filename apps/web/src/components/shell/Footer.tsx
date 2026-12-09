import Link from "next/link";
import { siInstagram, siYoutube } from "simple-icons";
import { Logo } from "@/components/brand/Logo";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { FOOTER_LINKS, LEGAL_NAV } from "@/config/nav";
import { SITE } from "@/config/site";
import { SOCIALS } from "@/config/socials";
import { BackToTop, CookiePrefsButton } from "./ShellButtons";

const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
const SOCIAL_PATHS: Record<string, string> = {
  linkedin: LINKEDIN,
  instagram: siInstagram.path,
  youtube: siYoutube.path,
};

/** Cached so the prerender stays static under Cache Components. */
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

/**
 * Footer (docs/reference-notes.md section 6): a big tagline, one list of large links and a "How can we
 * help?" block; then newsletter, offices and socials; then the legal row with "Cookie preferences".
 * Emails, offices and the legal entity come from config/site.ts.
 */
export function Footer() {
  return (
    <footer className="ftr dark">
      <div className="wrap">
        <div className="ftr-top">
          <div className="ftr-brand">
            <Logo variant="white" height={26} />
            <p className="ftr-tag">
              Make It <em>Perform.</em>
            </p>
          </div>
          <nav aria-label="Footer" className="ftr-nav">
            <ul>
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ftr-help">
            <h2 className="ftr-help-h">How can we help?</h2>
            <p>Tell us what you&rsquo;re building. We reply within one business day.</p>
            <Link className="btn btn-light" href="/contact">
              Contact us <span className="arr" aria-hidden="true">→</span>
            </Link>
            <a className="ftr-mail" href={"mailto:" + SITE.emails.general}>
              {SITE.emails.general}
            </a>
          </div>
        </div>

        <div className="ftr-mid">
          <div>
            <h2 className="ftr-k">Insights by email</h2>
            <NewsletterForm variant="compact" />
          </div>
          {SITE.offices.map((o) => (
            <div key={o.label}>
              <h2 className="ftr-k">{o.label}</h2>
              <address className="ftr-addr">
                {o.lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
            </div>
          ))}
          <div>
            <h2 className="ftr-k">Follow INX</h2>
            <ul className="ftr-social">
              {SOCIALS.map((s) => (
                <li key={s.id}>
                  <a href={s.href} aria-label={"INX on " + s.label} target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                      <path d={SOCIAL_PATHS[s.id]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="ftr-sister">
              {Object.values(SITE.sister)
                .filter((s) => s.live)
                .map((s) => (
                  <li key={s.href}>
                    <a href={s.href}>{s.label}</a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="ftr-legal">
          <ul>
            {LEGAL_NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/credits">Photo credits</Link>
            </li>
            <li>
              <CookiePrefsButton className="ftr-linkbtn" />
            </li>
          </ul>
          <BackToTop />
        </div>
        <p className="ftr-fine">
          &copy; <Year /> {SITE.legalName} · CIN {SITE.cin}
        </p>
      </div>
    </footer>
  );
}

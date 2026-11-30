import { siInstagram, siYoutube } from "simple-icons";
import { Logo } from "@/components/brand/Logo";
import { INDUSTRIES } from "@/config/industries";
import { LEGAL_NAV } from "@/config/nav";
import { PRACTICES } from "@/config/practices";
import { SITE } from "@/config/site";
import { SOCIALS } from "@/config/socials";
import { Arrow } from "./Arrow";

/*
 * footer.closing (dealt: footer-columns, close-type): the close and the footer as one last screen.
 * Brief overrides kit rule 9 here: the CIN, the email and the Chennai address are required company
 * details (BRIEF.md D7, D8, emails table) and stay.
 */
const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
const SOCIAL_PATHS: Record<string, string> = {
  linkedin: LINKEDIN,
  instagram: siInstagram.path,
  youtube: siYoutube.path,
};

const COMPANY = [
  { label: "How we work", href: "/how-we-work" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

/** Cached so the prerender stays static under Cache Components. */
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  const half = Math.ceil(PRACTICES.length / 2);
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Tell us what you&rsquo;re building</h2>
            <p>We reply within one business day.</p>
          </div>
          <a className="btn btn--primary" href="/contact">
            Start a project
            <Arrow />
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-3 stack-4">
              <a className="nav__logo" href="/" aria-label="INX home">
                <Logo height={24} />
              </a>
              <p className="footer__lede">
                Technology consulting and engineering from Chennai, delivered worldwide.
              </p>
              <p className="t-small">
                <a className="link" href={"mailto:" + SITE.emails.general}>
                  {SITE.emails.general}
                </a>
              </p>
            </div>
            <div className="span-3 footer__col">
              <h3>Services</h3>
              <ul>
                {PRACTICES.slice(0, half).map((p) => (
                  <li key={p.slug}>
                    <a href={"/services/" + p.slug}>{p.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>More services</h3>
              <ul>
                {PRACTICES.slice(half).map((p) => (
                  <li key={p.slug}>
                    <a href={"/services/" + p.slug}>{p.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Industries</h3>
              <ul>
                {INDUSTRIES.map((i) => (
                  <li key={i.slug}>
                    <a href={"/industries/" + i.slug}>{i.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Company</h3>
              <ul>
                {COMPANY.map((c) => (
                  <li key={c.href}>
                    <a href={c.href}>{c.label}</a>
                  </li>
                ))}
                <li>
                  <a href={SITE.sister.games.href}>{SITE.sister.games.label}</a>
                </li>
                <li>
                  <a href={SITE.sister.store.href}>{SITE.sister.store.label}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>
              &copy; <Year /> {SITE.legalName} &middot; CIN {SITE.cin} &middot; Spencer Plaza, Anna
              Road, Chennai
            </span>
            <span className="legal-links">
              {LEGAL_NAV.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </span>
            <a className="credits" href="/credits">
              Photographs via Wikimedia Commons
            </a>
            <div className="socials">
              {SOCIALS.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  aria-label={"INX on " + s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className="social-mark"
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={SOCIAL_PATHS[s.id]} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

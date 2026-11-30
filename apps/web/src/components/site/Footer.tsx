import Link from "next/link";
import { siInstagram, siYoutube } from "simple-icons";
import { Logo } from "@/components/brand/Logo";
import { INDUSTRIES } from "@/config/industries";
import { LEGAL_NAV } from "@/config/nav";
import { PRACTICES } from "@/config/practices";
import { SITE } from "@/config/site";
import { SOCIALS } from "@/config/socials";

const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
const SOCIAL_PATHS: Record<string, string> = {
  linkedin: LINKEDIN,
  instagram: siInstagram.path,
  youtube: siYoutube.path,
};

const COMPANY = [
  { label: "About", href: "/about" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

/** Cached so the prerender stays static under Cache Components. */
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

function Col({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-4 font-serif text-xl">{title}</h2>
      <ul className="space-y-2.5 text-[15px] text-muted">
        {links.map((l) => (
          <li key={l.href}>
            <a className="transition-colors hover:text-ink" href={l.href}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line pt-20 pb-10">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo height={28} />
            <p className="mt-5 max-w-xs font-serif text-2xl leading-snug">
              Make it <em className="font-semibold">perform.</em>
            </p>
            <div className="mt-6 space-y-1 text-[15px] text-muted">
              <p>
                <a className="link text-ink" href={"mailto:" + SITE.emails.general}>
                  {SITE.emails.general}
                </a>
              </p>
              <p>Spencer Plaza, Anna Road, Chennai</p>
            </div>
            <ul className="mt-6 flex gap-2">
              {SOCIALS.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    aria-label={"INX on " + s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-10 place-items-center rounded-full bg-[#ebe9e2] text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="17"
                      height="17"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d={SOCIAL_PATHS[s.id]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Col
            title="Services"
            links={PRACTICES.slice(0, 6).map((p) => ({
              label: p.name,
              href: "/services/" + p.slug,
            }))}
          />
          <Col
            title="More services"
            links={PRACTICES.slice(6).map((p) => ({ label: p.name, href: "/services/" + p.slug }))}
          />
          <Col
            title="Industries"
            links={INDUSTRIES.map((i) => ({ label: i.name, href: "/industries/" + i.slug }))}
          />
          <Col
            title="Company"
            links={[
              ...COMPANY,
              { label: SITE.sister.games.label, href: SITE.sister.games.href },
              { label: SITE.sister.store.label, href: SITE.sister.store.href },
            ]}
          />
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-[13px] text-muted lg:flex-row lg:items-center lg:justify-between">
          <p>
            &copy; <Year /> {SITE.legalName} · CIN {SITE.cin}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_NAV.map((l) => (
              <li key={l.href}>
                <a className="hover:text-ink" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link className="hover:text-ink" href="/credits">
                Photo credits
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

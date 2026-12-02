import Link from "next/link";
import { Arrow } from "@/components/page/Page";
import { SearchButton } from "@/components/shell/ShellButtons";
import { PRACTICES } from "@/config/practices";

export const metadata = { title: "Page not found" };

const POPULAR = [
  { label: "Services", href: "/services" },
  { label: "Case studies", href: "/case-studies" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Insights", href: "/insights" },
  { label: "About INX", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** 404: the same dark stage as interior heroes, with routes back into the site. */
export default function NotFound() {
  return (
    <section className="phero dark nf" aria-labelledby="nf-h">
      <div className="hero2-aurora phero-aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero2-grid" aria-hidden="true" />
      <div className="wrap">
        <p className="kicker">Error 404</p>
        <h1 id="nf-h" className="phero-title">
          This page is not <em>part of the plan</em>
        </h1>
        <p className="lead phero-lead">
          The address may have changed when the site was rebuilt, or the link may be mistyped. These
          pages will take you back on course.
        </p>
        <div className="phero-cta">
          <Link className="btn btn-primary btn-glow" href="/">
            Back to the homepage <Arrow />
          </Link>
          <Link className="btn btn-ghost" href="/contact">
            Contact us
          </Link>
          <SearchButton className="btn btn-ghost">Search the site</SearchButton>
        </div>
        <div className="nf-links">
          <div>
            <p className="phase-k">Popular pages</p>
            <ul>
              {POPULAR.map((p) => (
                <li key={p.href}>
                  <Link href={p.href}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="phase-k">Practices</p>
            <ul className="nf-cols">
              {PRACTICES.map((p) => (
                <li key={p.slug}>
                  <Link href={"/services/" + p.slug}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

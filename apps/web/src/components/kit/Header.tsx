import { Logo } from "@/components/brand/Logo";
import { PRACTICE_GROUPS, PRACTICES } from "@/config/practices";

/*
 * Nav (dealt: nav-mega): link columns and one menu card. Kit markup from assets/starter.html;
 * system.js runs the hover panel, the phone sheet and the toggle state. Plain <a> links: a full page
 * load keeps the kit's scripts in step.
 */
const WORDS = [
  { label: "Industries", href: "/industries" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];

export function Header() {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href="/" aria-label="INX home">
          <Logo height={24} />
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="/services">
              Services{" "}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                {PRACTICE_GROUPS.map((group) => (
                  <div className="menu-col span-3" key={group}>
                    <p className="t-label">{group}</p>
                    {PRACTICES.filter((p) => p.group === group).map((p) => (
                      <a key={p.slug} href={"/services/" + p.slug}>
                        {p.name}
                        <span>{p.offerings.slice(0, 2).join(", ")}</span>
                      </a>
                    ))}
                  </div>
                ))}
                <a className="menu-card span-3 start-10" href="/#architecture-sprint">
                  <div className="panel">
                    <img
                      className="frame__img"
                      src="/assets/img/photo-f120800147-500.webp"
                      alt="Server racks in a data centre"
                      data-source="stand-in"
                      data-subject="data centre"
                    />
                  </div>
                  <span className="t-card">Architecture Sprint</span>
                  <span className="t-small muted">Fixed scope and price, two to three weeks.</span>
                </a>
              </div>
            </div>
          </div>
          {WORDS.map((w) => (
            <div className="nav__item" key={w.href}>
              <a className="nav__link" href={w.href}>
                {w.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="/contact">
            Start a project
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}

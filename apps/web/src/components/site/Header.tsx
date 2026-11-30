"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { INDUSTRIES, INDUSTRY_PHOTO } from "@/config/industries";
import { PRACTICE_GROUPS, PRACTICES } from "@/config/practices";

const COMPANY = [
  { label: "About INX", href: "/about", line: "Our firm, leadership and principles" },
  { label: "How we work", href: "/how-we-work", line: "Five-phase delivery and engagement models" },
  { label: "Careers", href: "/careers", line: "Open roles and internships" },
  { label: "Contact", href: "/contact", line: "New business and general enquiries" },
];
const WORDS = [
  { label: "Case studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
];

const Caret = () => (
  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" className="nav-caret">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * Announcement line, then a sticky glass header: Services and Industries mega panels and a Company menu
 * (open on hover or keyboard focus), a gradient scroll-progress line, and a full-screen menu on phones.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open && ref.current)
      ref.current.style.setProperty("--menu-top", ref.current.getBoundingClientRect().bottom + "px");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="announce">
        <Link href="/services/technology-consulting#architecture-sprint">
          <span className="announce-tag">Architecture Sprint</span>
          <span className="announce-long">
            A validated architecture and delivery plan in two to three weeks
          </span>
          <span className="announce-short">Two to three weeks</span> <span aria-hidden="true">→</span>
        </Link>
      </div>
      <header ref={ref} className="site-header" data-scrolled={scrolled || undefined}>
        <div className="wrap flex h-[72px] items-center gap-6">
          <Link href="/" aria-label="INX home" className="shrink-0">
            <Logo height={26} />
          </Link>
          <nav aria-label="Main" className="hidden flex-1 lg:block">
            <ul className="flex items-center gap-0.5">
              <li className="mega-item">
                <Link className="nav-word" href="/services" aria-haspopup="true">
                  Services <Caret />
                </Link>
                <div className="mega" role="region" aria-label="Services">
                  <div className="wrap grid grid-cols-[1fr_1fr_1fr_300px] gap-10 py-10">
                    {PRACTICE_GROUPS.map((g) => (
                      <div key={g}>
                        <p className="eyebrow mb-4">{g}</p>
                        <ul className="space-y-1">
                          {PRACTICES.filter((p) => p.group === g).map((p) => (
                            <li key={p.slug}>
                              <a className="mega-link" href={"/services/" + p.slug}>
                                <b>{p.name}</b>
                                <span>{p.outcome}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link className="mega-card dark" href="/services/technology-consulting#architecture-sprint">
                      <span className="eyebrow">Recommended starting point</span>
                      <span className="h3 mt-3 block">
                        The <em>Architecture</em> Sprint
                      </span>
                      <span className="mt-3 block text-[15px] text-white/75">
                        Five documents and a working proof of concept, in two to three weeks.
                      </span>
                      <span className="mega-card-go">
                        Learn more <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </li>
              <li className="mega-item">
                <Link className="nav-word" href="/industries" aria-haspopup="true">
                  Industries <Caret />
                </Link>
                <div className="mega" role="region" aria-label="Industries">
                  <div className="wrap py-10">
                    <ul className="mega-ind">
                      {INDUSTRIES.map((ind) => (
                        <li key={ind.slug}>
                          <a className="mega-ind-link" href={"/industries/" + ind.slug}>
                            <img
                              src={"/assets/img/photo-" + INDUSTRY_PHOTO[ind.slug].id + "-500.webp"}
                              alt=""
                              width={96}
                              height={72}
                              loading="lazy"
                            />
                            <span>
                              <b>{ind.name}</b>
                              <small>{ind.blurb}</small>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
              {WORDS.map((w) => (
                <li key={w.href}>
                  <a className="nav-word" href={w.href}>
                    {w.label}
                  </a>
                </li>
              ))}
              <li className="drop-item">
                <Link className="nav-word" href="/about" aria-haspopup="true">
                  Company <Caret />
                </Link>
                <div className="drop" role="region" aria-label="Company">
                  <ul>
                    {COMPANY.map((c) => (
                      <li key={c.href}>
                        <a className="mega-link" href={c.href}>
                          <b>{c.label}</b>
                          <span>{c.line}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <Link className="btn btn-primary btn-sm hidden sm:inline-flex" href="/contact">
              Start a project <span className="arr" aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              className="menu-btn lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path
                  d={open ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"}
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
        <span className="scroll-progress" aria-hidden="true" />
        <div id="mobile-menu" className="mobile-menu lg:hidden" hidden={!open}>
          <nav aria-label="Mobile" className="wrap py-4">
            <details className="mm-group" open>
              <summary>Services</summary>
              {PRACTICE_GROUPS.map((g) => (
                <div key={g} className="mb-4">
                  <p className="eyebrow mb-1">{g}</p>
                  <ul>
                    {PRACTICES.filter((p) => p.group === g).map((p) => (
                      <li key={p.slug}>
                        <a className="mm-link" href={"/services/" + p.slug} onClick={close}>
                          {p.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
            <details className="mm-group">
              <summary>Industries</summary>
              <ul className="mb-4">
                {INDUSTRIES.map((ind) => (
                  <li key={ind.slug}>
                    <a className="mm-link" href={"/industries/" + ind.slug} onClick={close}>
                      {ind.name}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
            <details className="mm-group">
              <summary>Company</summary>
              <ul className="mb-4">
                {COMPANY.map((c) => (
                  <li key={c.href}>
                    <a className="mm-link" href={c.href} onClick={close}>
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
            {WORDS.map((w) => (
              <a key={w.href} className="mm-top" href={w.href} onClick={close}>
                {w.label}
              </a>
            ))}
            <Link className="btn btn-primary mt-6 w-full justify-center" href="/contact" onClick={close}>
              Start a project
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

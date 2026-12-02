"use client";

import Link from "next/link";
import { type KeyboardEvent, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { NAV } from "@/config/nav";
import { SITE } from "@/config/site";
import { openSearch } from "@/lib/uiEvents";
import { useDialog } from "./useDialog";

/**
 * Full-screen menu (docs/reference-notes.md section 2): a rail of groups on the left, the selected group's
 * links in the centre and its featured item on the right. Opens on click only. On phones the rail is level
 * one and a group slides in as level two with a back button. Escape closes; focus is trapped while open.
 */
export function MegaMenu({
  group,
  setGroup,
  onClose,
}: {
  group: string;
  setGroup: (id: string) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLUListElement>(null);
  const [level, setLevel] = useState<1 | 2>(1);
  useDialog(true, ref, onClose);
  const g = NAV.find((n) => n.id === group) ?? NAV[0];

  const onRailKey = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Home" && e.key !== "End") return;
    const btns = Array.from(railRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    const i = btns.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? btns.length - 1
          : (i + (e.key === "ArrowDown" ? 1 : -1) + btns.length) % btns.length;
    e.preventDefault();
    btns[next]?.focus();
  };

  return (
    <div
      ref={ref}
      id="site-menu"
      className="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      data-level={level}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a[href]")) onClose();
      }}
    >
      <div className="menu-top">
        <Link href="/" aria-label="INX home" className="menu-logo">
          <Logo variant="ink" height={22} />
        </Link>
        <button
          type="button"
          className="menu-search"
          onClick={() => {
            onClose();
            openSearch();
          }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span>Search INX</span>
        </button>
        <button type="button" className="icon-btn menu-close" aria-label="Close menu" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="menu-body">
        <nav className="menu-rail" aria-label="Menu sections">
          <ul ref={railRef} onKeyDown={onRailKey}>
            {NAV.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  aria-pressed={n.id === g.id}
                  aria-controls="menu-pane"
                  onClick={() => {
                    setGroup(n.id);
                    setLevel(2);
                  }}
                >
                  <span>{n.label}</span>
                  <span className="menu-rail-go" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="menu-rail-foot">
            <Link className="btn btn-primary w-full justify-center" href="/contact">
              Start a project <span className="arr" aria-hidden="true">→</span>
            </Link>
            <a className="menu-mail" href={"mailto:" + SITE.emails.general}>
              {SITE.emails.general}
            </a>
          </div>
        </nav>

        <section id="menu-pane" className="menu-pane" aria-labelledby="menu-pane-h">
          <button type="button" className="menu-back" onClick={() => setLevel(1)}>
            <span aria-hidden="true">←</span> All sections
          </button>
          <div className="menu-pane-head">
            <h2 id="menu-pane-h" className="menu-pane-title">
              {g.label}
            </h2>
            <p className="menu-pane-line">{g.description}</p>
            <Link className="link" href={g.href}>
              {g.id === "company" ? "About INX" : "Overview"} <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>
          <div className={"menu-cols menu-cols--" + Math.min(g.columns.length, 3)}>
            {g.columns.map((c, i) => (
              <div key={c.title ?? i}>
                {c.title && <p className="menu-col-title">{c.title}</p>}
                <ul className={"menu-links" + (!c.title && c.links.length > 5 ? " menu-links--2" : "")}>
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="menu-link">
                        <b>{l.label}</b>
                        {l.line && <span>{l.line}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {g.promo && (
            <Link href={g.promo.href} className="menu-promo dark">
              <span className="menu-promo-eyebrow">{g.promo.eyebrow}</span>
              <span className="menu-promo-title">{g.promo.title}</span>
              <span className="menu-promo-body">{g.promo.body}</span>
              <span className="menu-promo-cta">
                {g.promo.cta} <span className="arr" aria-hidden="true">→</span>
              </span>
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}

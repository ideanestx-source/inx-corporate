"use client";

import { useEffect, useRef, useState } from "react";

export type SectionLink = { id: string; label: string };

/**
 * Sticky in-page navigation that sits under the hero and pins below the header. The link for the section
 * in view gets aria-current and a sliding indicator; on phones the bar scrolls sideways and keeps the
 * active link in view. Plain anchor links, so it works without JS.
 */
export function SectionNav({ links }: { links: SectionLink[] }) {
  const [active, setActive] = useState("");
  const listRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [links]);

  useEffect(() => {
    const list = listRef.current;
    const bar = barRef.current;
    const a = list?.querySelector<HTMLAnchorElement>('a[aria-current="true"]');
    if (!list || !bar) return;
    bar.style.transform = `translateX(${a?.offsetLeft ?? 0}px)`;
    bar.style.width = (a?.offsetWidth ?? 0) + "px";
    if (!a) return;
    list.scrollTo({ left: a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2 });
  }, [active]);

  return (
    <nav className="secnav" aria-label="On this page">
      <div className="wrap secnav-inner">
        <span className="secnav-title">On this page</span>
        <ul ref={listRef} className="secnav-list">
          <li ref={barRef} className="secnav-bar" aria-hidden="true" />
          {links.map((l) => (
            <li key={l.id}>
              <a href={"#" + l.id} aria-current={active === l.id ? "true" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

"use client";

import { Children, type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Horizontal carousel (docs/reference-notes.md section 4): native scroll-snap so touch, trackpad and
 * keyboard scrolling all work, cards bleed off the right edge, previous/next buttons and a position
 * label. Never autoplays. `wideFirst` makes the first card double width on wide screens.
 */
export function Carousel({
  label,
  children,
  wideFirst = false,
}: {
  label: string;
  children: ReactNode;
  wideFirst?: boolean;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ i: 0, atStart: true, atEnd: false });
  const items = Children.toArray(children);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const kids = Array.from(el.children) as HTMLElement[];
      const left = el.scrollLeft;
      let i = 0;
      kids.forEach((k, n) => {
        if (k.offsetLeft - kids[0].offsetLeft <= left + 8) i = n;
      });
      setPos({ i, atStart: left < 8, atEnd: left + el.clientWidth >= el.scrollWidth - 8 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    const target = kids[Math.max(0, Math.min(kids.length - 1, pos.i + dir))];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target.offsetLeft - kids[0].offsetLeft, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="car" role="region" aria-roledescription="carousel" aria-label={label}>
      <ul ref={track} className={"car-track" + (wideFirst ? " car-track--wide" : "")}>
        {items.map((c, n) => (
          <li key={n} className="car-slide" aria-roledescription="slide" aria-label={`${n + 1} of ${items.length}`}>
            {c}
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <div className="car-ctrl">
          <span className="car-pos" aria-live="polite">
            {pos.i + 1} / {items.length}
          </span>
          <button type="button" className="car-btn" onClick={() => go(-1)} disabled={pos.atStart} aria-label="Previous">
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" className="car-btn" onClick={() => go(1)} disabled={pos.atEnd} aria-label="Next">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}

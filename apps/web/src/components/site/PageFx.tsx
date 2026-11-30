"use client";

import { useEffect } from "react";

/**
 * Homepage interaction layer, no scroll-jacking. Renders nothing; it enhances server-rendered markup:
 * - [data-reveal]: gets .is-in when it enters the viewport (content stays visible without JS).
 * - [data-count]: the first number in its text counts up once, on entry.
 * - .spot: a pointer-following highlight (sets --mx / --my).
 * - [data-track]: sets --p (0..1) as it scrolls past, and data-on on each child li above 60% of the viewport.
 * Under prefers-reduced-motion none of this runs: everything is shown at once.
 */
export function PageFx() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("fx");

    const count = (el: HTMLElement) => {
      const text = el.textContent ?? "";
      const m = text.match(/\d+(\.\d+)?/);
      if (!m) return;
      const end = parseFloat(m[0]);
      const dp = m[1] ? m[1].length - 1 : 0;
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        el.textContent = text.replace(m[0], (end * (1 - Math.pow(1 - k, 3))).toFixed(dp));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          if (el.hasAttribute("data-count")) count(el);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal], [data-count]").forEach((el) => io.observe(el));

    const tracks = Array.from(document.querySelectorAll<HTMLElement>("[data-track]"));
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = innerHeight * 0.6;
        for (const t of tracks) {
          const r = t.getBoundingClientRect();
          t.style.setProperty("--p", Math.min(1, Math.max(0, (line - r.top) / r.height)).toFixed(3));
          t.querySelectorAll(":scope > li").forEach((li) =>
            li.toggleAttribute("data-on", li.getBoundingClientRect().top < line),
          );
        }
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
      root.classList.remove("fx");
    };
  }, []);
  return null;
}

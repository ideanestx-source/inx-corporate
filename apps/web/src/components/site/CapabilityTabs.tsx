"use client";

import { useState, type ReactNode } from "react";

export type CapabilityTab = {
  id: string;
  label: string;
  title: string;
  body: string;
  stat?: { value: string; label: string };
  href: string;
  visual: ReactNode;
};

/**
 * Black band with tab pills (WAI-ARIA tabs: arrow keys move between tabs). The tabs advance on their own,
 * with a progress line on the active pill; hover or focus pauses it, any click or key press stops it, and
 * under prefers-reduced-motion it never runs (the CSS removes the animation, so no animationend fires).
 */
export function CapabilityTabs({ tabs }: { tabs: CapabilityTab[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const tab = tabs[active];

  function onKey(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    setAuto(false);
    const next = (active + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setActive(next);
    document.getElementById("cap-tab-" + tabs[next].id)?.focus();
  }

  return (
    <div className="cap" data-reveal>
      <div
        role="tablist"
        aria-label="What INX delivers"
        onKeyDown={onKey}
        className="cap-tabs mb-12 flex [scrollbar-width:none] gap-2 overflow-x-auto pb-2"
      >
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={"cap-tab-" + t.id}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={"cap-panel-" + t.id}
            tabIndex={i === active ? 0 : -1}
            onClick={() => {
              setAuto(false);
              setActive(i);
            }}
            className={
              "cap-tab relative shrink-0 overflow-hidden rounded-full border px-5 py-2.5 text-[15px] font-semibold transition-colors " +
              (i === active
                ? "border-white bg-white text-ink"
                : "border-white/25 text-white/80 hover:border-white/60 hover:text-white")
            }
          >
            {t.label}
            {auto && i === active ? (
              <span
                className="cap-progress"
                aria-hidden="true"
                onAnimationEnd={() => setActive((active + 1) % tabs.length)}
              />
            ) : null}
          </button>
        ))}
      </div>
      <div
        id={"cap-panel-" + tab.id}
        role="tabpanel"
        aria-labelledby={"cap-tab-" + tab.id}
        className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
      >
        <div key={tab.id} className="cap-fade">
          <h3 className="h2">{tab.title}</h3>
          <p className="lead mt-5">{tab.body}</p>
          {tab.stat ? (
            <p className="mt-8">
              <span className="block font-serif text-5xl leading-none">{tab.stat.value}</span>
              <span className="mt-2 block text-[15px] text-white/70">{tab.stat.label}</span>
            </p>
          ) : null}
          <a className="link mt-8 text-white" href={tab.href}>
            Explore this practice{" "}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </a>
        </div>
        <div key={tab.id + "-v"} className="cap-fade cap-visual">
          {tab.visual}
        </div>
      </div>
    </div>
  );
}

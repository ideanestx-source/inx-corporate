"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { PRACTICE_GROUPS, PRACTICES, type Practice } from "@/config/practices";

/**
 * The INX Practice Atlas: the twelve practices as three connected bands of four.
 * Desktop: hover or keyboard focus reveals each practice's diagram, outcome and link; the whole item is the link.
 * Mobile: compact rows that expand in place (button with aria-expanded); the name stays a real link.
 */

// Owner-approved numbering (D60); the atlas shows it as three consecutive bands of four, headed by the content-model group names.
const ORDER = [
  "technology-consulting",
  "custom-software-development",
  "ai-intelligent-automation",
  "enterprise-applications",
  "data-analytics",
  "quality-engineering",
  "ui-ux-design",
  "staff-augmentation",
  "dedicated-teams",
  "managed-services",
  "recruitment-talent-solutions",
  "training-technical-enablement",
];
// Which item in each band is set large, so the three bands never repeat the same rhythm.
const FEATURE = [0, 2, 1];

export function PracticeAtlas() {
  const [open, setOpen] = useState<string | null>(null);
  const sorted = ORDER.map((s) => PRACTICES.find((p) => p.slug === s)).filter((p): p is Practice => !!p);

  return (
    <div className="atlas">
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <linearGradient id="atlas-g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#00a6ff" />
            <stop offset=".36" stopColor="#0a33ff" />
            <stop offset=".68" stopColor="#5a1fff" />
            <stop offset="1" stopColor="#c200f2" />
          </linearGradient>
        </defs>
      </svg>
      {PRACTICE_GROUPS.map((g, b) => {
        const items = sorted.slice(b * 4, b * 4 + 4);
        const first = sorted.indexOf(items[0]) + 1;
        return (
          <section key={g} className={"atlas-band atlas-band--" + (b + 1)} aria-labelledby={"atlas-g" + b}>
            <header className="atlas-band-head">
              <span className="atlas-band-range" aria-hidden="true">
                {pad(first)}–{pad(first + items.length - 1)}
              </span>
              <h3 id={"atlas-g" + b} className="atlas-band-name">
                {g}
              </h3>
            </header>
            <ul className="atlas-items" role="list">
              {items.map((p, k) => {
                const n = sorted.indexOf(p) + 1;
                const isOpen = open === p.slug;
                const id = "atlas-" + p.slug;
                return (
                  <li
                    key={p.slug}
                    className={"atlas-item" + (k === FEATURE[b] ? " atlas-item--feature" : "")}
                    data-open={isOpen || undefined}
                  >
                    <span className="atlas-num" aria-hidden="true">
                      {pad(n)}
                    </span>
                    <h4 className="atlas-name">
                      <Link href={"/services/" + p.slug} className="atlas-link">
                        {p.name}
                      </Link>
                    </h4>
                    <button
                      type="button"
                      className="atlas-toggle"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpen(isOpen ? null : p.slug)}
                    >
                      <span className="sr-only">{(isOpen ? "Hide" : "Show") + " details: " + p.name}</span>
                    </button>
                    <p className="atlas-offer">{p.offerings.slice(0, 3).join(" · ")}</p>
                    <div id={id} className="atlas-body">
                      <svg className="atlas-dg" viewBox="0 0 160 90" aria-hidden="true">
                        {DIAGRAMS[p.slug]}
                      </svg>
                      <p className="atlas-outcome">{p.outcome}</p>
                      {/* Same destination as the name link, so it is skipped by keyboard and screen readers. */}
                      <Link href={"/services/" + p.slug} className="atlas-more" tabIndex={-1} aria-hidden="true">
                        Explore the practice <span>→</span>
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/* Small line diagrams: a faint blueprint at rest, lit in sequence on reveal. `a` marks the accent strokes; --k staggers the order. */
const k = (n: number) => ({ "--k": n }) as CSSProperties;

const DIAGRAMS: Record<string, ReactNode> = {
  // Architecture: components and the decision that joins them.
  "technology-consulting": (
    <>
      <rect style={k(0)} x="10" y="10" width="50" height="26" rx="5" />
      <rect style={k(1)} x="100" y="10" width="50" height="26" rx="5" />
      <path style={k(2)} d="M35 36 V48 H125 V36 M80 48 V58" />
      <rect style={k(3)} className="a" x="55" y="58" width="50" height="24" rx="5" />
    </>
  ),
  // A web product and its mobile companion.
  "custom-software-development": (
    <>
      <rect style={k(0)} x="8" y="8" width="96" height="72" rx="6" />
      <path style={k(1)} d="M8 22 H104" />
      <path style={k(2)} d="M18 36 H72 M18 48 H90 M18 60 H60" />
      <rect style={k(3)} className="a" x="116" y="16" width="36" height="66" rx="7" />
      <path style={k(4)} d="M128 72 H140" />
    </>
  ),
  // A small network: inputs, hidden layer, outputs.
  "ai-intelligent-automation": (
    <>
      <path
        style={k(0)}
        d="M22 20 L80 15 M22 20 L80 55 M22 45 L80 35 M22 45 L80 75 M22 70 L80 55 M22 70 L80 15 M80 15 L138 30 M80 35 L138 60 M80 55 L138 30 M80 75 L138 60"
      />
      {[
        [22, 20],
        [22, 45],
        [22, 70],
        [80, 15],
        [80, 35],
        [80, 55],
        [80, 75],
      ].map(([cx, cy], n) => (
        <circle key={n} style={k(1 + n * 0.3)} cx={cx} cy={cy} r="5" />
      ))}
      <circle style={k(4)} className="a" cx="138" cy="30" r="7" />
      <circle style={k(4.4)} className="a" cx="138" cy="60" r="7" />
    </>
  ),
  // Business systems on one integration bus, over a shared record.
  "enterprise-applications": (
    <>
      <rect style={k(0)} x="10" y="8" width="40" height="22" rx="4" />
      <rect style={k(0.5)} x="60" y="8" width="40" height="22" rx="4" />
      <rect style={k(1)} x="110" y="8" width="40" height="22" rx="4" />
      <path style={k(2)} d="M30 30 V48 M80 30 V48 M130 30 V48" />
      <path style={k(2.5)} className="a" d="M10 48 H150" />
      <path style={k(3.5)} d="M80 48 V62" />
      <ellipse style={k(4)} cx="80" cy="70" rx="22" ry="8" />
    </>
  ),
  // Pipeline into a chart.
  "data-analytics": (
    <>
      <path style={k(0)} d="M14 8 V80 H150" />
      {[
        [26, 54],
        [52, 42],
        [78, 48],
        [104, 28],
        [130, 18],
      ].map(([x, y], n) => (
        <rect key={x} style={k(1 + n * 0.4)} x={x} y={y} width="14" height={80 - y} rx="2" />
      ))}
      <path style={k(3.5)} className="a" d="M33 46 L59 34 L85 40 L111 20 L137 10" />
    </>
  ),
  // A test run: checks passing in turn.
  "quality-engineering": (
    <>
      {[12, 37, 62].map((y, n) => (
        <g key={y}>
          <rect style={k(n)} x="14" y={y} width="16" height="16" rx="4" />
          <path style={k(n + 0.4)} d={`M40 ${y + 8} H${140 - n * 22}`} />
          <path style={k(n + 0.8)} className="a" d={`M18 ${y + 8} l4 4 l8 -9`} />
        </g>
      ))}
    </>
  ),
  // A layout being composed, with the pointer on the primary action.
  "ui-ux-design": (
    <>
      <rect style={k(0)} x="10" y="8" width="140" height="74" rx="8" />
      <path style={k(1)} d="M10 22 H150" />
      <rect style={k(1.5)} x="20" y="32" width="48" height="40" rx="5" />
      <path style={k(2)} d="M80 36 H140 M80 48 H124" />
      <rect style={k(3)} className="a" x="80" y="58" width="42" height="14" rx="7" />
      <path style={k(4)} d="M116 66 l12 4 l-5 2 l-2 5 Z" />
    </>
  ),
  // A system kept healthy: steady signal after a spike.
  "managed-services": (
    <>
      <path style={k(0)} d="M8 80 H152" />
      <path style={k(1)} className="a" d="M8 50 H48 L58 24 L70 74 L82 38 L90 50 H140" />
      <circle style={k(3)} cx="146" cy="50" r="6" />
    </>
  ),
  // A specialist joining an existing team.
  "staff-augmentation": (
    <>
      {[28, 60, 92].map((cx, n) => (
        <circle key={cx} style={k(n * 0.5)} cx={cx} cy="46" r="11" />
      ))}
      <path style={k(2)} d="M14 72 H106" />
      <path style={k(2.5)} d="M108 46 H122" />
      <circle style={k(3)} className="a" cx="136" cy="46" r="11" />
      <path style={k(3.5)} className="a" d="M136 40 V52 M130 46 H142" />
    </>
  ),
  // A complete pod around one shared core.
  "dedicated-teams": (
    <>
      <circle style={k(0)} cx="80" cy="45" r="30" />
      {[
        [80, 15],
        [110, 45],
        [80, 75],
        [50, 45],
      ].map(([cx, cy], n) => (
        <circle key={n} style={k(1 + n * 0.4)} cx={cx} cy={cy} r="8" />
      ))}
      <circle style={k(3)} className="a" cx="80" cy="45" r="9" />
    </>
  ),
  // Many candidates in, one right hire out.
  "recruitment-talent-solutions": (
    <>
      <path style={k(0)} d="M20 14 H140 L96 50 V72 L64 80 V50 Z" />
      {[36, 60, 84, 108, 124].map((cx, n) => (
        <circle key={cx} style={k(1 + n * 0.3)} cx={cx} cy="26" r="3" />
      ))}
      <path style={k(3)} className="a" d="M70 60 l7 7 l12 -14" />
    </>
  ),
  // Skills built step by step.
  "training-technical-enablement": (
    <>
      <path style={k(0)} d="M12 80 H44 V62 H76 V44 H108 V26 H148" />
      {[28, 60, 92, 128].map((cx, n) => (
        <circle key={cx} style={k(1 + n * 0.4)} cx={cx} cy={74 - n * 18} r="3" />
      ))}
      <path style={k(3)} className="a" d="M112 18 L146 8 M146 8 l-9 -2 M146 8 l-5 7" />
    </>
  ),
};

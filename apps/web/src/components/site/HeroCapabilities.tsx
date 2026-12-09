"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion, type Variants } from "motion/react";

/**
 * Homepage hero: the capability words cycle beneath the static "Make It Perform." headline, each with a
 * matching SVG scene behind the hero head (DESIGN → UI assembling, ARCHITECT → wireframes, ENGINEER → code,
 * INTELLIGENCE → neural net, INNOVATE → dimensional forms, DELIVER → finished product).
 * One interval drives both, paused while the hero is off screen. Reduced motion: a static line, no scenes.
 * All six words are in the HTML (sr-only list) so the text stays crawlable.
 */
const WORDS = ["Design", "Architect", "Engineer", "Intelligence", "Innovate", "Deliver"] as const;
const STEP_MS = 2500; // about 1.8 s on screen plus a 0.7 s transition
const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroCapabilities() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => setI((n) => (n + 1) % WORDS.length), STEP_MS);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [reduce]);

  if (reduce) {
    return (
      <p className="caps caps--static hin" style={{ "--i": 3 } as CSSProperties}>
        <span className="sr-only">{WORDS.map((w) => w + ".").join(" ")}</span>
        {WORDS.map((w) => (
          <span key={w} aria-hidden="true">
            {w}.
          </span>
        ))}
      </p>
    );
  }

  const prev = (i + WORDS.length - 1) % WORDS.length;
  const state = (n: number) => (n === i ? "on" : n === prev ? "off" : "wait");

  return (
    <LazyMotion features={domAnimation} strict>
      {/* No transform on .caps itself: on desktop the scenes position against .hero2-head, on mobile against .caps. */}
      <div ref={ref} className="caps">
        <div className="hero2-scenes" aria-hidden="true">
          <AnimatePresence>
            <Scene key={WORDS[i]} name={WORDS[i]} />
          </AnimatePresence>
        </div>
        <p className="sr-only">{WORDS.map((w) => w + ".").join(" ")}</p>
        {/* Every word stays mounted in one grid cell: the cell is as wide as the longest word, so nothing shifts. */}
        <span className="caps-stack hin" aria-hidden="true" style={{ "--i": 3 } as CSSProperties}>
          {WORDS.map((w, n) => (
            <m.span
              key={w}
              className="caps-word"
              variants={WORD}
              initial={n === 0 ? "on" : "wait"}
              animate={state(n)}
            >
              {w}
              <span className="gradient-text">.</span>
            </m.span>
          ))}
        </span>
      </div>
    </LazyMotion>
  );
}

/* on: in view. off: leaving upwards. wait: parked below, moved there instantly while invisible.
   A full `transform` string (not `y`) lets Motion run these on the compositor; the filter is dropped once settled. */
const WORD: Variants = {
  on: {
    transform: "translateY(0%)",
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
    transitionEnd: { filter: "none" },
  },
  off: { transform: "translateY(-100%)", opacity: 0, filter: "blur(8px)", transition: { duration: 0.7, ease: EASE } },
  wait: { transform: "translateY(100%)", opacity: 0, filter: "blur(8px)", transition: { duration: 0 } },
};

/* ───────────── Scenes: viewBox 1200 × 400, artwork kept to the outer thirds so the text stays clear ───────────── */

const scene: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.5 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  exit: { opacity: 0, y: -10, transition: { duration: 0.4 } },
  show: (k: number = 0) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + k * 0.09, duration: 0.6, ease: EASE } }),
};
const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  exit: { opacity: 0, transition: { duration: 0.4 } },
  show: (k: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: { delay: 0.05 + k * 0.08, duration: 0.9, ease: EASE },
  }),
};
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  exit: { opacity: 0, transition: { duration: 0.4 } },
  show: (k: number = 0) => ({ opacity: 1, scale: 1, transition: { delay: 0.2 + k * 0.07, duration: 0.5, ease: EASE } }),
};
const grow: Variants = {
  hidden: { scaleY: 0 },
  exit: { scaleY: 0, transition: { duration: 0.4 } },
  show: (k: number = 0) => ({ scaleY: 1, transition: { delay: 0.3 + k * 0.08, duration: 0.7, ease: EASE } }),
};

const LINE = "rgb(255 255 255 / 0.32)";
const SOFT = "rgb(255 255 255 / 0.05)";
const BRAND = ["#00a6ff", "#0a33ff", "#5a1fff", "#c200f2"];

function Scene({ name }: { name: (typeof WORDS)[number] }) {
  const id = "hs-" + name.toLowerCase();
  return (
    <m.svg viewBox="0 0 1200 400" variants={scene} initial="hidden" animate="show" exit="exit">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          {BRAND.map((c, n) => (
            <stop key={c} offset={n / 3} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      <g fill="none" stroke={LINE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {SCENES[name](`url(#${id})`)}
      </g>
    </m.svg>
  );
}

const SCENES: Record<(typeof WORDS)[number], (g: string) => ReactNode> = {
  /* UI components and interface elements assembling. */
  Design: (g) => (
    <>
      <m.rect variants={draw} x="40" y="60" width="290" height="236" rx="14" />
      <m.rect variants={rise} custom={1} x="40" y="60" width="290" height="30" rx="14" fill={SOFT} stroke="none" />
      {[58, 72, 86].map((cx, k) => (
        <m.circle key={cx} variants={pop} custom={k} cx={cx} cy="75" r="4" fill={LINE} stroke="none" />
      ))}
      <m.rect variants={rise} custom={2} x="60" y="110" width="120" height="72" rx="8" fill={SOFT} />
      <m.rect variants={rise} custom={3} x="190" y="110" width="120" height="72" rx="8" fill={SOFT} />
      <m.rect variants={rise} custom={4} x="60" y="198" width="250" height="16" rx="6" fill={SOFT} />
      <m.rect variants={rise} custom={5} x="60" y="226" width="170" height="12" rx="6" fill={SOFT} />
      <m.rect variants={rise} custom={6} x="60" y="252" width="96" height="26" rx="13" fill={g} stroke="none" />
      <m.rect variants={draw} custom={2} x="900" y="80" width="72" height="36" rx="18" />
      <m.circle variants={rise} custom={4} cx="954" cy="98" r="12" fill={g} stroke="none" />
      <m.path variants={draw} custom={3} d="M900 170 H1150" />
      <m.circle variants={pop} custom={5} cx="1062" cy="170" r="9" fill="#fff" stroke="none" />
      {BRAND.map((c, k) => (
        <m.circle key={c} variants={pop} custom={6 + k} cx={914 + k * 42} cy="240" r="15" fill={c} stroke="none" />
      ))}
      <m.text variants={rise} custom={8} x="1090" y="256" fill="rgb(255 255 255 / 0.55)" stroke="none" fontSize="46" fontWeight="700">
        Aa
      </m.text>
    </>
  ),
  /* 3D wireframes, architectural grids and connected structures. */
  Architect: (g) => (
    <>
      {["M40 330 L330 330", "M70 355 L300 355", "M100 380 L270 380", "M110 330 L70 380", "M185 330 V380", "M260 330 L300 380"].map(
        (d, k) => (
          <m.path key={d} variants={draw} custom={k * 0.5} d={d} stroke="rgb(255 255 255 / 0.14)" />
        ),
      )}
      <m.path variants={draw} custom={1} d="M185 70 L280 122 L185 174 L90 122 Z" stroke={g} strokeWidth="2" />
      <m.path variants={draw} custom={2} d="M90 122 V232 M185 174 V284 M280 122 V232" />
      <m.path variants={draw} custom={3} d="M90 232 L185 284 L280 232" />
      <m.path variants={draw} custom={4} d="M185 112 L232 138 L185 164 L138 138 Z" strokeDasharray="4 6" />
      {[
        [185, 70],
        [280, 122],
        [185, 174],
        [90, 122],
        [90, 232],
        [185, 284],
        [280, 232],
      ].map(([cx, cy], k) => (
        <m.circle key={cx + "-" + cy} variants={pop} custom={k} cx={cx} cy={cy} r="4" fill="#fff" stroke="none" />
      ))}
      <m.rect variants={draw} custom={1} x="890" y="70" width="100" height="56" rx="8" />
      <m.rect variants={draw} custom={2} x="1060" y="70" width="100" height="56" rx="8" />
      <m.rect variants={draw} custom={3} x="975" y="230" width="100" height="56" rx="8" stroke={g} strokeWidth="2" />
      <m.path variants={draw} custom={4} d="M990 98 H1060" strokeDasharray="5 5" />
      <m.path variants={draw} custom={5} d="M940 126 V178 H1025 V230" />
      <m.path variants={draw} custom={6} d="M1110 126 V178 H1025" />
      {[
        [940, 178],
        [1025, 178],
        [1110, 178],
      ].map(([cx, cy], k) => (
        <m.circle key={cx} variants={pop} custom={6 + k} cx={cx} cy={cy} r="5" fill={g} stroke="none" />
      ))}
    </>
  ),
  /* Code fragments and software interface elements. */
  Engineer: (g) => (
    <>
      <m.rect variants={draw} x="30" y="60" width="320" height="240" rx="12" />
      <m.path variants={draw} custom={1} d="M30 92 H350" />
      {[
        ["const", " platform = design();"],
        ["await", " platform.connect(api);"],
        ["test", "(platform).passes();"],
        ["deploy", "(platform, \"prod\");"],
        ["export", " default platform;"],
      ].map(([k, rest], n) => (
        <m.text
          key={k}
          variants={rise}
          custom={1 + n}
          x="52"
          y={130 + n * 34}
          stroke="none"
          fontFamily="var(--font-mono)"
          fontSize="15"
          fill="rgb(255 255 255 / 0.7)"
        >
          <tspan fill="#8fb7ff">{k}</tspan>
          {rest}
        </m.text>
      ))}
      <m.rect variants={draw} custom={1} x="870" y="90" width="300" height="190" rx="12" />
      {["$ build --production", "✓ tests passed", "✓ release ready"].map((t, n) => (
        <m.text
          key={t}
          variants={rise}
          custom={3 + n * 2}
          x="892"
          y={132 + n * 34}
          stroke="none"
          fontFamily="var(--font-mono)"
          fontSize="15"
          fill={n ? "#7ee2b8" : "rgb(255 255 255 / 0.75)"}
        >
          {t}
        </m.text>
      ))}
      <rect x="892" y="244" width="256" height="8" rx="4" fill={SOFT} stroke="none" />
      <m.rect
        x="892"
        y="244"
        width="256"
        height="8"
        rx="4"
        fill={g}
        stroke="none"
        style={{ originX: 0 }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1, transition: { delay: 0.4, duration: 1.6, ease: EASE } }}
      />
    </>
  ),
  /* Abstract neural networks and connected nodes. */
  Intelligence: (g) => {
    const net = (x0: number, flip: boolean) => {
      const xs = flip ? [x0 + 200, x0 + 100, x0] : [x0, x0 + 100, x0 + 200];
      const layers = [
        [110, 200, 290],
        [80, 155, 230, 305],
        [150, 250],
      ].map((ys, li) => ys.map((y) => [xs[li], y] as const));
      const links = layers.slice(0, -1).flatMap((a, li) => a.flatMap((p) => layers[li + 1].map((q) => [p, q] as const)));
      return (
        <>
          {links.map(([p, q], k) => (
            <m.path key={k} variants={draw} custom={k * 0.12} d={`M${p[0]} ${p[1]} L${q[0]} ${q[1]}`} stroke="rgb(255 255 255 / 0.18)" />
          ))}
          {layers.flat().map(([cx, cy], k) => (
            <m.circle
              key={cx + "-" + cy}
              cx={cx}
              cy={cy}
              r="7"
              fill={k % 3 === 1 ? g : "#0b0b14"}
              stroke={g}
              strokeWidth="2"
              variants={pop}
              custom={k}
            />
          ))}
        </>
      );
    };
    return (
      <>
        {net(60, false)}
        {net(940, true)}
        <m.circle
          cx="160"
          cy="155"
          r="16"
          stroke={g}
          animate={{ scale: [1, 1.8], opacity: [0.8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
        />
        <m.circle
          cx="1040"
          cy="230"
          r="16"
          stroke={g}
          animate={{ scale: [1, 1.8], opacity: [0.8, 0] }}
          transition={{ duration: 1.6, delay: 0.8, repeat: Infinity, ease: "easeOut" }}
        />
      </>
    );
  },
  /* Immersive 3D environments and dimensional forms. */
  Innovate: (g) => (
    <>
      <m.circle variants={draw} cx="190" cy="200" r="110" stroke={g} strokeWidth="2" />
      {[38, 72].map((ry, k) => (
        <m.ellipse key={ry} variants={draw} custom={1 + k} cx="190" cy="200" rx="110" ry={ry} />
      ))}
      {[0, 1, 2].map((k) => (
        <m.ellipse
          key={k}
          cx="190"
          cy="200"
          rx="110"
          ry="110"
          initial={{ scaleX: 0.15 + k * 0.3, opacity: 0 }}
          animate={{ scaleX: [0.15 + k * 0.3, 1, 0.15 + k * 0.3], opacity: 0.5 }}
          transition={{ scaleX: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: k * 0.4 }, opacity: { duration: 0.6 } }}
        />
      ))}
      {[0, 1, 2].map((k) => (
        <m.path
          key={k}
          d={`M1030 ${110 + k * 60} L1140 ${150 + k * 60} L1030 ${190 + k * 60} L920 ${150 + k * 60} Z`}
          fill={k === 1 ? "rgb(90 31 255 / 0.14)" : SOFT}
          stroke={k === 1 ? g : LINE}
          variants={rise}
          custom={k * 2}
          animate={{ opacity: 1, y: [0, -8, 0] }}
          transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: k * 0.3 }, opacity: { duration: 0.6 } }}
        />
      ))}
      <m.g animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: "linear" }}>
        <ellipse cx="1030" cy="210" rx="150" ry="150" strokeDasharray="2 10" stroke="rgb(255 255 255 / 0.25)" />
        <circle cx="1180" cy="210" r="6" fill={g} stroke="none" />
      </m.g>
    </>
  ),
  /* A finished digital product interface appearing. */
  Deliver: (g) => (
    <>
      <m.rect variants={draw} x="30" y="56" width="320" height="250" rx="14" />
      <m.rect variants={rise} custom={1} x="30" y="56" width="320" height="30" rx="14" fill={SOFT} stroke="none" />
      <m.rect variants={rise} custom={2} x="46" y="102" width="56" height="188" rx="8" fill={SOFT} />
      <m.rect variants={rise} custom={3} x="116" y="102" width="106" height="52" rx="8" fill={SOFT} />
      <m.rect variants={rise} custom={4} x="230" y="102" width="106" height="52" rx="8" fill={SOFT} />
      {[46, 80, 62, 104, 120].map((h, k) => (
        <m.rect
          key={k}
          variants={grow}
          custom={k}
          style={{ originY: 1 }}
          x={124 + k * 40}
          y={284 - h}
          width="24"
          height={h}
          rx="4"
          fill={k === 4 ? g : "rgb(255 255 255 / 0.18)"}
          stroke="none"
        />
      ))}
      <m.path variants={draw} custom={6} d="M120 200 C160 186 190 196 220 176 S290 150 336 136" stroke={g} strokeWidth="2" />
      <m.rect variants={draw} custom={1} x="965" y="44" width="160" height="300" rx="24" />
      <m.rect variants={rise} custom={3} x="985" y="84" width="120" height="70" rx="10" fill={SOFT} />
      <m.rect variants={rise} custom={4} x="985" y="166" width="120" height="14" rx="6" fill={SOFT} />
      <m.rect variants={rise} custom={5} x="985" y="190" width="84" height="14" rx="6" fill={SOFT} />
      <m.circle variants={pop} custom={7} cx="1045" cy="268" r="30" fill={g} stroke="none" />
      <m.path variants={draw} custom={9} d="M1031 268 L1041 278 L1060 257" stroke="#fff" strokeWidth="3.5" />
      <m.g variants={rise} custom={10}>
        <rect x="1100" y="290" width="74" height="28" rx="14" fill="rgb(10 51 255 / 0.25)" stroke={g} />
        <text x="1137" y="309" textAnchor="middle" stroke="none" fill="#fff" fontSize="13" fontWeight="700">
          Live
        </text>
      </m.g>
    </>
  ),
};

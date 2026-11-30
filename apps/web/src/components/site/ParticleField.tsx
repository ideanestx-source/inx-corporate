"use client";

import { useEffect, useRef } from "react";

/**
 * INX's generative system visual (brief section 13): a band of particles in the logo's gradient
 * (cyan, blue, violet, magenta) with a few larger nodes linked like an architecture diagram.
 * It drifts slowly, leans toward the pointer, pauses off screen, and draws one still frame under
 * prefers-reduced-motion. Decorative only (aria-hidden).
 */
const STOPS: [number, [number, number, number]][] = [
  [0, [0, 166, 255]],
  [0.36, [10, 51, 255]],
  [0.68, [90, 31, 255]],
  [1, [194, 0, 242]],
];

function colourAt(t: number): [number, number, number] {
  for (let i = 1; i < STOPS.length; i++) {
    const [t1, c1] = STOPS[i];
    const [t0, c0] = STOPS[i - 1];
    if (t <= t1) {
      const k = (t - t0) / (t1 - t0);
      return [0, 1, 2].map((j) => Math.round(c0[j] + (c1[j] - c0[j]) * k)) as [
        number,
        number,
        number,
      ];
    }
  }
  return STOPS[STOPS.length - 1][1];
}

type Dot = {
  t: number;
  spread: number;
  seed: number;
  r: number;
  a: number;
  c: [number, number, number];
};

export function ParticleField({
  className,
  density = 1,
}: {
  className?: string;
  density?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 767px)").matches;
    const count = Math.round((small ? 1100 : 3200) * density);

    // Deterministic seed: the same composition on every visit.
    let s = 7;
    const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    const gauss = () => (rand() + rand() + rand() - 1.5) / 1.5;

    const dots: Dot[] = Array.from({ length: count }, () => {
      const t = 0.18 + 0.82 * Math.sqrt(rand());
      return {
        t,
        spread: gauss(),
        seed: rand() * Math.PI * 2,
        r: 0.7 + rand() * rand() * 3.2,
        a: 0.55 + rand() * 0.45,
        c: colourAt(Math.min(1, Math.max(0, (t - 0.18) / 0.82))),
      };
    });
    const nodeCount = small ? 7 : 11;
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      t: 0.3 + (i / nodeCount) * 0.66 + rand() * 0.04,
      spread: gauss() * 0.7,
      seed: rand() * Math.PI * 2,
    }));

    let w = 0;
    let h = 0;
    let px = 0;
    let py = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const place = (t: number, spread: number, seed: number, time: number): [number, number] => {
      const band = h * (0.1 + 0.16 * Math.sin(t * Math.PI));
      const centre = h * (0.62 - 0.3 * t) + Math.sin(t * 5 + time * 0.25) * h * 0.06;
      const drift = Math.sin(time * 0.6 + seed) * 6;
      return [
        t * w + Math.cos(time * 0.4 + seed) * 5 + px * 18 * t,
        centre + spread * band + drift + py * 14 * t,
      ];
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const pts = nodes.map((n) => place(n.t, n.spread, n.seed, time));
      ctx.lineWidth = 1;
      const reach = w * 0.22;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
          if (d < reach) {
            const [r, g, b] = colourAt(nodes[i].t);
            ctx.strokeStyle = `rgba(${r},${g},${b},${0.3 * (1 - d / reach)})`;
            ctx.beginPath();
            ctx.moveTo(pts[i][0], pts[i][1]);
            ctx.lineTo(pts[j][0], pts[j][1]);
            ctx.stroke();
          }
        }
      }
      for (const d of dots) {
        const [x, y] = place(d.t, d.spread, d.seed, time);
        ctx.fillStyle = `rgba(${d.c[0]},${d.c[1]},${d.c[2]},${d.a})`;
        ctx.beginPath();
        ctx.arc(x, y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) {
        const [r, g, b] = colourAt(nodes[i].t);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.arc(pts[i][0], pts[i][1], 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(${r},${g},${b},0.35)`;
        ctx.beginPath();
        ctx.arc(pts[i][0], pts[i][1], 11, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      if (visible) draw(now / 1000);
      raf = requestAnimationFrame(loop);
    };
    const onPointer = (e: PointerEvent) => {
      px = e.clientX / window.innerWidth - 0.5;
      py = e.clientY / window.innerHeight - 0.5;
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    if (reduce) draw(0);
    else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [density]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

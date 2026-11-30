import type { CSSProperties } from "react";
import { Logo } from "@/components/brand/Logo";
import type { TechItem } from "@/config/techstack";

/**
 * "Built on the stack you run": the INX mark at the centre and three rings of real logos orbiting it,
 * each ring at its own speed and direction; logos counter-rotate so they stay upright. Hover pauses.
 * The orbit is decorative (aria-hidden); the full list is in the visually hidden <ul> for screen readers.
 * Under prefers-reduced-motion the rings hold still.
 */
export function TechOrbit({ items }: { items: TechItem[] }) {
  const withIcon = items.filter((t) => t.icon);
  const sizes = [10, 16, Math.max(0, withIcon.length - 26)];
  const rings: TechItem[][] = [];
  let at = 0;
  for (const n of sizes) {
    rings.push(withIcon.slice(at, at + n));
    at += n;
  }
  return (
    <div className="orbit-wrap">
      <ul className="sr-only">
        {items.map((t) => (
          <li key={t.name}>{t.name}</li>
        ))}
      </ul>
      <div className="orbit" aria-hidden="true">
        <div className="orbit-core">
          <Logo height={34} />
        </div>
        {rings.map((ring, r) => (
          <div key={r} className={"orbit-ring orbit-ring--" + (r + 1)}>
            {ring.map((t, i) => (
              <span
                key={t.name}
                className="orbit-item"
                style={{ "--a": (360 / ring.length) * i + "deg" } as CSSProperties}
              >
                <span className="orbit-chip" title={t.name}>
                  <img
                    src={"/assets/icons/tech/" + t.icon + ".svg"}
                    alt=""
                    width={30}
                    height={30}
                    loading="lazy"
                  />
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

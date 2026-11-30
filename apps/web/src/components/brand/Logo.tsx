import { BRAND_GRADIENT_STOPS, LOGO_ASPECT, LOGO_PATHS, LOGO_VIEWBOX } from "@inx/brand";
import { cn } from "@/lib/cn";

type LogoProps = {
  /** gradient = full colour; ink/white = single-colour versions for tight contexts */
  variant?: "gradient" | "ink" | "white";
  height?: number;
  className?: string;
};

/** Inline SVG so it stays crisp, themeable and needs no extra request. */
export function Logo({ variant = "gradient", height = 28, className }: LogoProps) {
  const id = "inx-logo-gradient";
  const fill = variant === "gradient" ? `url(#${id})` : variant === "white" ? "#ffffff" : "#060a18";
  return (
    <svg
      role="img"
      aria-label="INX"
      viewBox={LOGO_VIEWBOX}
      height={height}
      width={Math.round(height * LOGO_ASPECT)}
      className={cn("block shrink-0", className)}
    >
      {variant === "gradient" && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="691" y2="220" gradientUnits="userSpaceOnUse">
            {BRAND_GRADIENT_STOPS.map((s) => (
              <stop key={s.offset} offset={s.offset} stopColor={s.color} />
            ))}
          </linearGradient>
        </defs>
      )}
      <g fill={fill}>
        {LOGO_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

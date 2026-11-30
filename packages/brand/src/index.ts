/**
 * INX wordmark — vector rebuild of the supplied raster logo (1024px JPG, 2026-11-26).
 * Geometry traced on the original pixel grid, then cropped to the mark's bounding box.
 * ViewBox: 0 0 691 341 (aspect ≈ 2.026 : 1).
 *
 * Shapes: the "I" bar, the joined "N"+"V" stroke, and the two right arms of the "X".
 */
export const LOGO_VIEWBOX = "0 0 691 341" as const;
export const LOGO_ASPECT = 691 / 341;

export const LOGO_PATHS = [
  // I
  "M0 0H79V341H0Z",
  // N + V (one continuous stroke)
  "M124 0H213L403 233Q409 241 415 233L463.5 168.3L326 0H421L560.5 170.7L437 333Q431 341 421 341H399Q389 341 383 333L200 110V341H124Z",
  // X — upper-right arm
  "M596 0H691L571 158L524 95Z",
  // X — lower-right arm
  "M531 253L576 195L691 341H596Z",
] as const;

/** Brand gradient sampled from the supplied logo (left → right). */
export const BRAND_GRADIENT_STOPS = [
  { offset: 0, color: "#00A6FF" },
  { offset: 0.36, color: "#0A33FF" },
  { offset: 0.68, color: "#5A1FFF" },
  { offset: 1, color: "#C200F2" },
] as const;

export const BRAND = {
  name: "INX",
  legalName: "IDEANEST X PRIVATE LIMITED",
  tagline: "Make It Perform.",
  domain: "ideanestx.com",
} as const;

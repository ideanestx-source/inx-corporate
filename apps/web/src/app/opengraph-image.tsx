import { ImageResponse } from "next/og";

/* Site-wide share image: INX palette (night ground, logo gradient), no photos or third-party marks. */
export const alt = "INX: Make It Perform.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(80% 100% at 100% 0%, #2a1060 0%, #09090c 60%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>INX</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>Make It Perform.</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#cfcedb" }}>
            Technology consulting and engineering, architecture first.
          </div>
        </div>
        <div
          style={{
            height: 10,
            width: "100%",
            borderRadius: 10,
            background: "linear-gradient(90deg, #00a6ff, #0a33ff, #5a1fff, #c200f2)",
          }}
        />
      </div>
    ),
    size,
  );
}

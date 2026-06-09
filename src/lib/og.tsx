import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Brand colors as hex (satori does not resolve oklch). Mirrors the app's
// teal/cyan primary on a near-black surface.
const BG = "#0a0a0a";
const CYAN = "#22d3ee";
const MUTED = "#a1a1aa";

/**
 * Shared branded OG image. Used by the root opengraph-image and per-route
 * images so every share card is on-brand and generated, not hand-made.
 */
export function renderOgImage(opts: { title: string; eyebrow?: string }) {
  const { title, eyebrow } = opts;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BG,
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            background: CYAN,
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: CYAN,
              color: BG,
              fontSize: "40px",
              fontWeight: 700,
            }}
          >
            {">_"}
          </div>
          <div style={{ fontSize: "34px", color: "#fafafa", fontWeight: 600 }}>
            {siteConfig.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {eyebrow ? (
            <div
              style={{
                fontSize: "28px",
                color: CYAN,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "2px",
              }}
            >
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              fontSize: "68px",
              color: "#fafafa",
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: "1000px",
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ fontSize: "26px", color: MUTED }}>
          ox_overextended resource builder · Windows · myrp.build
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}

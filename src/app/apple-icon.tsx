import { ImageResponse } from "next/og";

// Apple touch icon for iOS home-screen bookmarks. Mirrors public/icon.svg —
// the ">_" brand mark in cyan on near-black. iOS applies its own corner mask.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#22d3ee",
          fontSize: 104,
          fontWeight: 700,
        }}
      >
        {">_"}
      </div>
    ),
    size
  );
}

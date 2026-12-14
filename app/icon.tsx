import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Dusk tokens (app/tokens.css) as hex: ImageResponse cannot read CSS variables. */
const dusk = { paper: "#151820", accent: "#a0b0f4", ink: "#f4f1ed" };

/** Favicon: two connected workflow nodes, the first one done (periwinkle). */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: dusk.paper, borderRadius: 14 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 17, height: 17, borderRadius: 5, background: dusk.accent }} />
          <div style={{ width: 11, height: 3, background: dusk.accent }} />
          <div style={{ width: 17, height: 17, borderRadius: 5, background: dusk.ink }} />
        </div>
      </div>
    ),
    { ...size },
  );
}

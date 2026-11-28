import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: two connected workflow nodes. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#16181b", borderRadius: 14 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 16, height: 16, borderRadius: 5, background: "#d4a64a" }} />
          <div style={{ width: 12, height: 3, background: "#e6c47f" }} />
          <div style={{ width: 16, height: 16, borderRadius: 5, background: "#f1ece2" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}

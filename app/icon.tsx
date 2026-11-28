import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: two connected workflow nodes. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a1424", borderRadius: 14 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 16, height: 16, borderRadius: 5, background: "#4f8cff" }} />
          <div style={{ width: 12, height: 3, background: "#8cb3ff" }} />
          <div style={{ width: 16, height: 16, borderRadius: 5, background: "#f4f6fa" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}

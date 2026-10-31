import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  const letters = siteConfig.monogram.slice(0, 2).toUpperCase();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0f1c",
          color: "#4d8dff",
          fontSize: 16,
          fontWeight: 700,
          borderRadius: 8,
          border: "1.5px solid #34426a",
        }}
      >
        {letters}
      </div>
    ),
    { ...size },
  );
}

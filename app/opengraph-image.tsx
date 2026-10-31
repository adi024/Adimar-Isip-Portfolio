import { ImageResponse } from "next/og";
import { siteMeta } from "@/lib/site-config";

export const alt = siteMeta.title;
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
          justifyContent: "center",
          padding: 80,
          background: "#060912",
          color: "#e9edf6",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#4d8dff" }}>
          Aspiring AI Automation Specialist
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, marginTop: 24, lineHeight: 1.05 }}>
          Let automation handle the busywork while you grow.
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#9aa4ba", marginTop: 32 }}>
          Workflow automation with n8n
        </div>
      </div>
    ),
    { ...size },
  );
}

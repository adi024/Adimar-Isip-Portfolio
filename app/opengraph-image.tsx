import { ImageResponse } from "next/og";
import { siteConfig, siteMeta } from "@/lib/site-config";

export const alt = siteMeta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const steps = [
  { label: "New email", color: "#5b8cff" },
  { label: "Classify", color: "#9d8cf7" },
  { label: "Draft reply", color: "#9d8cf7" },
  { label: "Approve", color: "#5fd3a0" },
  { label: "Send", color: "#e9edf6" },
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#070c1a", color: "#f2f4f8" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>{siteConfig.name}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#9ba5bb", marginTop: 8 }}>{siteConfig.professionalTitle}</div>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 700, marginTop: 40, lineHeight: 1.05, maxWidth: 980 }}>{siteConfig.headline}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {steps.map((s, i) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", borderRadius: 14, border: "2px solid #343f5c", background: "#1b1f28", fontSize: 24 }}>
                <div style={{ width: 16, height: 16, borderRadius: 5, background: s.color }} />
                {s.label}
              </div>
              {i < steps.length - 1 ? <div style={{ width: 28, height: 2, background: "#5b8cff" }} /> : null}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}

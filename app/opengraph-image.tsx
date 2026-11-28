import { ImageResponse } from "next/og";
import { siteConfig, siteMeta } from "@/lib/site-config";

export const alt = siteMeta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const steps = [
  { label: "New email", color: "#d4a64a" },
  { label: "Classify", color: "#d4a64a" },
  { label: "Draft reply", color: "#d4a64a" },
  { label: "Approve", color: "#f1ece2" },
  { label: "Send", color: "#b3ada2" },
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#16181b", color: "#f1ece2" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>{siteConfig.name}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#b3ada2", marginTop: 8 }}>{siteConfig.professionalTitle}</div>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 700, marginTop: 40, lineHeight: 1.05, maxWidth: 980 }}>{siteConfig.headline}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {steps.map((s, i) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", borderRadius: 14, border: "2px solid #3b3f45", background: "#23262b", fontSize: 24 }}>
                <div style={{ width: 16, height: 16, borderRadius: 5, background: s.color }} />
                {s.label}
              </div>
              {i < steps.length - 1 ? <div style={{ width: 28, height: 2, background: "#d4a64a" }} /> : null}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}

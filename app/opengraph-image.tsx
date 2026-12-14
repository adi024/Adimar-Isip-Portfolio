import { ImageResponse } from "next/og";
import { siteConfig, siteMeta } from "@/lib/site-config";

export const alt = siteMeta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Dusk tokens (app/tokens.css) as hex: ImageResponse cannot read CSS variables.
 *  The card mirrors the hero: n8n's light dotted canvas, dark text, a workflow mid-run. */
const day = {
  canvas: "#e7e9ee",
  dot: "#babec4",
  ink: "#151820",
  muted: "#565b64",
  card: "#fffdfb",
  rule: "#bcb6af",
  done: "#3e4999",
  person: "#b05915",
};

/** done: periwinkle, waiting on a person: apricot, not reached yet: an empty outline. */
const steps = [
  { label: "New email", state: "done" },
  { label: "Classify", state: "done" },
  { label: "Draft reply", state: "done" },
  { label: "Approve", state: "person" },
  { label: "Send", state: "next" },
] as const;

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
          padding: 72,
          backgroundColor: day.canvas,
          backgroundImage: `radial-gradient(circle at 1.5px 1.5px, ${day.dot} 1.5px, transparent 0)`,
          backgroundSize: "24px 24px",
          color: day.ink,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 600 }}>{siteConfig.name}</div>
          <div style={{ display: "flex", fontSize: 26, color: day.muted, marginTop: 8 }}>{siteConfig.professionalTitle}</div>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 600, marginTop: 40, lineHeight: 1.05, maxWidth: 980 }}>{siteConfig.headline}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {steps.map((s, i) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 20px",
                  borderRadius: 14,
                  border: `2px solid ${s.state === "person" ? day.person : day.rule}`,
                  background: day.card,
                  fontSize: 24,
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: 5,
                    background: s.state === "done" ? day.done : s.state === "person" ? day.person : "transparent",
                    border: s.state === "next" ? `2px solid ${day.rule}` : "none",
                  }}
                />
                {s.label}
              </div>
              {i < steps.length - 1 ? <div style={{ width: 28, height: 2, background: i < 3 ? day.done : day.rule }} /> : null}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}

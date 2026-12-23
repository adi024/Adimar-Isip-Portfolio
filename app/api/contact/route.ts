import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact";
import { hasBackupEmail, sendBackupEmail, type Inquiry } from "@/lib/contact-backup";

/**
 * Contact form endpoint.
 *
 * Delivery is configured with two environment variables in Vercel
 * (Project → Settings → Environment Variables). They are server-only and never sent to the browser:
 *   CONTACT_WEBHOOK_URL     the n8n production webhook URL that receives messages
 *   CONTACT_WEBHOOK_SECRET  a long random string; n8n checks it in the "x-webhook-secret" header
 *
 * Optional backup, used only when n8n can't be reached or doesn't accept the message:
 *   RESEND_API_KEY          emails the inquiry to siteConfig.email instead (see lib/contact-backup.ts)
 *
 * With neither n8n nor the backup set, the endpoint answers 503 "not_configured" and the form offers email instead.
 */

// Room for both attempts: up to 8 seconds for n8n, then up to 8 seconds for the backup email.
export const maxDuration = 30;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 3000;
// Best-effort limit per server instance. Enough to stop casual abuse of a portfolio form.
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Bots: honeypot filled, or submitted faster than a person could type. Pretend success, send nothing.
  // fillMs is measured on the visitor's device. Ignore odd values rather than blocking a real person.
  const elapsedMs = typeof body.fillMs === "number" && Number.isFinite(body.fillMs) ? body.fillMs : null;
  const tooFast = elapsedMs !== null && elapsedMs >= 0 && elapsedMs < MIN_FILL_MS;
  const trapFilled = (body.hpCheck ?? "").trim() !== "";
  if (trapFilled || tooFast) {
    // Logged without any personal details, so a filtered real visitor can be spotted in the logs.
    console.warn(`Contact form filtered as bot: ${trapFilled ? "hidden field filled" : `sent ${elapsedMs} ms after the form loaded`}`);
    return NextResponse.json({ ok: true });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "validation", errors }, { status: 422 });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const url = process.env.CONTACT_WEBHOOK_URL;
  const secret = process.env.CONTACT_WEBHOOK_SECRET;
  const webhookReady = Boolean(url && secret);
  if (!webhookReady && !hasBackupEmail()) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const inquiry: Inquiry = {
    name: body.name!.trim(),
    email: body.email!.trim(),
    projectType: body.projectType!,
    company: (body.company ?? "").trim().slice(0, 120),
    budget: body.budget ?? "",
    timeline: body.timeline ?? "",
    message: body.message!.trim(),
    submittedAt: new Date().toISOString(),
    source: "Portfolio contact form",
  };

  if (webhookReady) {
    try {
      const res = await fetch(url!, {
        method: "POST",
        headers: { "content-type": "application/json", "x-webhook-secret": secret! },
        body: JSON.stringify(inquiry),
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
      console.log("Contact delivered to n8n");
      return NextResponse.json({ ok: true });
    } catch (error) {
      console.error("Contact delivery to n8n failed:", error instanceof Error ? error.message : error);
    }
  }

  if (hasBackupEmail()) {
    try {
      await sendBackupEmail(inquiry);
      console.warn("Contact delivered by backup email");
      return NextResponse.json({ ok: true });
    } catch (error) {
      console.error("Contact backup email failed:", error instanceof Error ? error.message : error);
    }
  }

  return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
}

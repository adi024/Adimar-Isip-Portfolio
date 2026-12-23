import { siteConfig } from "@/lib/site-config";

/**
 * Backup for the contact form. Server only: import it from API routes, never from a component.
 * When n8n is off, the inquiry is emailed to siteConfig.email through Resend, so it isn't lost.
 *
 * RESEND_API_KEY must belong to a Resend account registered with siteConfig.email: without a verified domain,
 * Resend's onboarding@resend.dev sender can only deliver to the account owner's own address.
 */

export interface Inquiry {
  name: string;
  email: string;
  projectType: string;
  company: string;
  budget: string;
  timeline: string;
  message: string;
  submittedAt: string;
  source: string;
}

export function hasBackupEmail(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendBackupEmail(inquiry: Inquiry): Promise<void> {
  const name = inquiry.name.replace(/\s+/g, " ");
  const received = new Date(inquiry.submittedAt).toLocaleString("en-US", {
    timeZone: "Asia/Manila",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const text = [
    "n8n didn't accept this inquiry, so your website emailed it to you instead.",
    "It is not in your CRM table or Google Sheet, and no reply was drafted. Reply to this email to answer the visitor.",
    "",
    `Name: ${name}`,
    `Email: ${inquiry.email}`,
    `Company: ${inquiry.company || "Not given"}`,
    `Project type: ${inquiry.projectType}`,
    `Budget: ${inquiry.budget || "Not given"}`,
    `Timeline: ${inquiry.timeline || "Not given"}`,
    `Received: ${received} (PH time)`,
    "",
    "Message:",
    inquiry.message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${process.env.RESEND_API_KEY}` },
    body: JSON.stringify({
      from: "Portfolio contact form <onboarding@resend.dev>",
      to: [siteConfig.email],
      reply_to: inquiry.email,
      subject: `Website inquiry (n8n offline): ${name}, ${inquiry.projectType}`,
      text,
    }),
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}`);
}

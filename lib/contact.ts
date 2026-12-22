/** Shared by the contact form (browser) and the /api/contact route (server). */

export const projectTypes = [
  "Workflow automation (n8n)",
  "AI-powered workflow",
  "No-code / low-code solution",
  "Website development",
  "Graphic design",
  "Something else",
] as const;

export type ProjectType = (typeof projectTypes)[number];

/** A link to the contact form that opens with this project type already chosen. */
export function contactHref(type: ProjectType) {
  return `/?type=${encodeURIComponent(type)}#contact`;
}

/** Optional. The values must match the scoring rules in the n8n lead workflow. */
export const budgets = ["Under $1,000", "$1,000-$5,000", "More than $5,000", "Not sure yet"] as const;
export const timelines = ["As soon as possible", "Within 1-3 months", "Just exploring"] as const;

export interface ContactPayload {
  name: string;
  email: string;
  projectType: string;
  message: string;
  company?: string;
  budget?: string;
  timeline?: string;
  /** Honeypot. Real visitors never see or fill this field. */
  hpCheck?: string;
  /** Milliseconds between the form appearing and being sent, measured in the browser. Very fast submissions are treated as bots. */
  fillMs?: number;
}

export type ContactErrors = Partial<Record<"name" | "email" | "projectType" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(p: Partial<ContactPayload>): ContactErrors {
  const errors: ContactErrors = {};
  const name = (p.name ?? "").trim();
  const email = (p.email ?? "").trim();
  const message = (p.message ?? "").trim();

  if (name.length < 2) errors.name = "Enter your name.";
  else if (name.length > 80) errors.name = "Use 80 characters or fewer.";

  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = "Enter a valid email address, like name@company.com.";

  if (!projectTypes.includes(p.projectType as ProjectType)) errors.projectType = "Choose a project type.";

  if (p.budget && !budgets.includes(p.budget as (typeof budgets)[number])) errors.projectType = errors.projectType ?? "Choose a budget from the list.";
  if (p.timeline && !timelines.includes(p.timeline as (typeof timelines)[number])) errors.projectType = errors.projectType ?? "Choose a timeline from the list.";

  if (message.length < 10) errors.message = "Tell me a little more: at least 10 characters.";
  else if (message.length > 3000) errors.message = "Keep the message under 3,000 characters.";

  return errors;
}

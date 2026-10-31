/**
 * ============================================================
 *  EDIT THIS FILE to personalise the whole portfolio.
 * ============================================================
 * Any value that starts with "REPLACE_" is treated as "not set yet":
 * the matching button or link is shown as disabled (or hidden in the
 * footer) instead of becoming a broken or misleading public link.
 */

export interface ProfileImage {
  /** Path inside /public, for example "/profile.jpg" */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SiteConfig {
  name: string;
  /** 1 to 3 letters shown in the logo and favicon */
  monogram: string;
  professionalTitle: string;
  tagline: string;
  email: string;
  linkedinUrl: string;
  /** International format, for example "+639171234567" */
  whatsappNumber: string;
  /** Optional. Leave empty to hide. */
  location: string;
  availabilityMessage: string;
  /** Optional. Set to an object to show your photo in the About section. */
  profileImage: ProfileImage | null;
}

export const siteConfig: SiteConfig = {
  name: "Adimar Isip",
  monogram: "AI",
  professionalTitle: "AI Automation Specialist | Workflow Automation with n8n",
  tagline: "Learning, building, and automating.",
  email: "isipadimar024@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/adimar-isip-3b36b835a/",
  whatsappNumber: "+639948520468",
  location: "",
  availabilityMessage: "Open to entry-level automation roles and small automation projects.",
  profileImage: { src: "/profile.jpg", alt: "Portrait of Adimar Isip", width: 640, height: 640 },
};

export const siteMeta = {
  title: "AI Automation Portfolio | Workflow Automation with n8n",
  description:
    "Portfolio of an aspiring AI automation specialist learning n8n workflow automation, API integrations, and AI-powered workflows through hands-on demonstration projects.",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

/* ---------- helpers (no need to edit below) ---------- */

const PLACEHOLDER_PREFIX = "REPLACE_";

export function isConfigured(value: string | null | undefined): value is string {
  return Boolean(value && value.trim() !== "" && !value.startsWith(PLACEHOLDER_PREFIX));
}

/** mailto link, or undefined while the email is still a placeholder or invalid. */
export function getEmailHref(): string | undefined {
  const email = siteConfig.email.trim();
  const looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!isConfigured(email) || !looksValid) return undefined;
  return `mailto:${email}?subject=${encodeURIComponent("Automation enquiry")}`;
}

/** WhatsApp chat link (wa.me), or undefined while the number is a placeholder or too short. */
export function getWhatsAppHref(): string | undefined {
  if (!isConfigured(siteConfig.whatsappNumber)) return undefined;
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  return digits.length >= 8 ? `https://wa.me/${digits}` : undefined;
}

/** https link, or undefined while the URL is still a placeholder or not http(s). */
export function getExternalHref(url: string): string | undefined {
  const trimmed = url.trim();
  return isConfigured(trimmed) && /^https?:\/\//i.test(trimmed) ? trimmed : undefined;
}

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

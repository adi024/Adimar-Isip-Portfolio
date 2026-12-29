/**
 * ============================================================
 *  EDIT THIS FILE to update your personal details everywhere.
 * ============================================================
 * Any value that starts with "REPLACE_" (or is empty) is treated as "not set yet":
 * the matching link is hidden instead of becoming a broken public link.
 */

export interface ProfileImage {
  /** Path inside /public, for example "/profile.jpg" */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const siteConfig = {
  name: "Adimar Isip",
  professionalTitle: "AI Automation & Web Specialist | n8n Backend Workflows & Next.js | Design & Motion Graphics",
  headline: "Let automation handle the busywork while you grow.",
  intro:
    "I build n8n workflows, AI-assisted processes and websites that take repetitive work off small teams: sorting emails, routing website leads and keeping records up to date. I also design social media graphics and direct short motion graphics.",
  email: "isipadimar024@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/adimar-isip-3b36b835a/",
  /** International format, for example "+639171234567" */
  whatsappNumber: "+639948520468",
  /** The CV, a PDF inside /public. Replace that file to update it. Leave empty to hide every CV link. */
  cvPath: "/Adimar-Isip-CV.pdf",
  /** Optional. Leave empty to hide. */
  githubUrl: "",
  /** Optional. Shown in the contact section. Leave empty to hide. */
  location: "",
  availability: "Open to full-time roles and freelance projects.",
  profileImage: {
    src: "/profile.jpg",
    alt: "Portrait of Adimar Isip",
    width: 640,
    height: 640,
  } as ProfileImage | null,
  /** The larger portrait in the About section. The hero avatar keeps profileImage. */
  aboutImage: {
    src: "/about-photo.jpg",
    alt: "Adimar Isip in a dark suit, fastening a shirt cuff",
    width: 1080,
    height: 1080,
  } as ProfileImage | null,
};

export const siteMeta = {
  title: "Adimar Isip | AI Automation & Web Specialist | n8n Backend Workflows & Next.js | Design & Motion Graphics",
  shortTitle: "Adimar Isip",
  description:
    "n8n workflow automation, websites with backend automation, graphic design and motion graphics for small businesses. See working workflows, interactive demos, live websites, short films and design samples by Adimar Isip.",
};

export const navItems = [
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Demos", href: "/#demos" },
  { label: "Websites", href: "/#websites" },
  { label: "Motion graphics", href: "/#motion" },
  { label: "Design", href: "/#design" },
  { label: "About", href: "/#about" },
] as const;

/* ---------- helpers (no need to edit below) ---------- */

const PLACEHOLDER_PREFIX = "REPLACE_";

export function isConfigured(value: string | null | undefined): value is string {
  return Boolean(value && value.trim() !== "" && !value.startsWith(PLACEHOLDER_PREFIX));
}

export function getEmailHref(subject = "Project inquiry"): string | undefined {
  const email = siteConfig.email.trim();
  if (!isConfigured(email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return undefined;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export function getWhatsAppHref(): string | undefined {
  if (!isConfigured(siteConfig.whatsappNumber)) return undefined;
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  return digits.length >= 8 ? `https://wa.me/${digits}` : undefined;
}

export function getCvHref(): string | undefined {
  return isConfigured(siteConfig.cvPath) ? siteConfig.cvPath : undefined;
}

export function getExternalHref(url: string | undefined): string | undefined {
  const trimmed = (url ?? "").trim();
  return isConfigured(trimmed) && /^https?:\/\//i.test(trimmed) ? trimmed : undefined;
}

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

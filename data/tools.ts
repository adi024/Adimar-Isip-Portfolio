/**
 * Tools and technologies.
 * "used"     = tools you already use. Most appear in a project on this site.
 * "learning" = actively learning; not yet used in a published project.
 * Only list tools you have actually used or are learning.
 *
 * LOGOS: each tool has a `slug`. Save the tool's official logo (from the brand's own press or
 * brand-assets page) as public/logos/<slug>.svg (or .png) and it replaces the generic icon
 * automatically. Until then a matching icon from the `icon` list below is shown.
 */

export type ToolLevel = "used" | "learning";

/** Generic icon shown when no logo file exists. Names map to Lucide icons in components/Tools.tsx. */
export type ToolIcon =
  | "workflow"
  | "webhook"
  | "database"
  | "crm"
  | "ai"
  | "agent"
  | "mail"
  | "sheet"
  | "calendar"
  | "chat"
  | "site"
  | "code"
  | "style"
  | "deploy"
  | "server"
  | "git"
  | "design"
  | "image"
  | "store"
  | "clock"
  | "icons"
  | "api"
  | "notes"
  | "message";

export interface Tool {
  name: string;
  /** File name (without extension) for the logo in public/logos/. */
  slug: string;
  icon: ToolIcon;
  level: ToolLevel;
  /** Optional short note, for example where it was used. */
  note?: string;
}

export interface ToolGroup {
  title: string;
  tools: Tool[];
}

export const toolGroups: ToolGroup[] = [
  {
    title: "Automation",
    tools: [
      { name: "n8n", slug: "n8n", icon: "workflow", level: "used", note: "Self-hosted and Cloud" },
      { name: "Webhooks", slug: "webhooks", icon: "webhook", level: "used" },
      { name: "REST APIs", slug: "rest-apis", icon: "api", level: "used" },
      { name: "n8n Data Tables", slug: "n8n-data-tables", icon: "database", level: "used" },
      { name: "Make", slug: "make", icon: "workflow", level: "learning" },
      { name: "GoHighLevel", slug: "gohighlevel", icon: "crm", level: "learning" },
    ],
  },
  {
    title: "AI",
    tools: [
      { name: "OpenAI", slug: "openai", icon: "ai", level: "used", note: "Used in my Telegram assistant and AI Email Manager" },
      { name: "Google Gemini", slug: "google-gemini", icon: "ai", level: "used", note: "Lead replies, inquiry triage, email sorting and drafting" },
      { name: "Claude", slug: "claude", icon: "ai", level: "used", note: "Planning and building" },
      { name: "Claude Code", slug: "claude-code", icon: "code", level: "used", note: "AI-assisted coding for my Next.js builds, including this site, and the 3D airport hiring posts" },
      { name: "n8n AI Agent", slug: "n8n-ai-agent", icon: "agent", level: "used" },
    ],
  },
  {
    title: "Apps I integrate",
    tools: [
      { name: "Gmail", slug: "gmail", icon: "mail", level: "used" },
      { name: "Google Sheets", slug: "google-sheets", icon: "sheet", level: "used" },
      { name: "Google Calendar", slug: "google-calendar", icon: "calendar", level: "used" },
      { name: "Telegram Bot", slug: "telegram", icon: "chat", level: "used" },
      { name: "Notion", slug: "notion", icon: "notes", level: "learning" },
      { name: "Slack", slug: "slack", icon: "message", level: "learning" },
      { name: "Discord", slug: "discord", icon: "message", level: "learning" },
    ],
  },
  {
    title: "Website development",
    tools: [
      { name: "Webflow", slug: "webflow", icon: "site", level: "used" },
      { name: "Next.js", slug: "nextjs", icon: "code", level: "used", note: "Used through AI-assisted coding" },
      { name: "React", slug: "react", icon: "code", level: "used", note: "Used through AI-assisted coding" },
      { name: "TypeScript", slug: "typescript", icon: "code", level: "used", note: "Used through AI-assisted coding" },
      { name: "Tailwind CSS", slug: "tailwindcss", icon: "style", level: "used" },
      { name: "HTML & CSS", slug: "html-css", icon: "code", level: "used" },
      { name: "JavaScript", slug: "javascript", icon: "code", level: "used", note: "Used through AI-assisted coding" },
      { name: "Three.js", slug: "threejs", icon: "code", level: "used", note: "3D builds on my furniture assembly site and my airport hiring posts, through AI-assisted coding" },
      { name: "GSAP", slug: "gsap", icon: "code", level: "used", note: "Scroll animation on my furniture assembly site, through AI-assisted coding" },
      { name: "Shopify", slug: "shopify", icon: "store", level: "learning" },
    ],
  },
  {
    title: "Deployment & hosting",
    tools: [
      { name: "Vercel", slug: "vercel", icon: "deploy", level: "used" },
      { name: "Railway", slug: "railway", icon: "server", level: "used", note: "Hosts my n8n instance" },
      { name: "GitHub", slug: "github", icon: "git", level: "used" },
    ],
  },
  {
    title: "Design",
    tools: [
      { name: "Canva", slug: "canva", icon: "design", level: "used" },
      { name: "Figma", slug: "figma", icon: "design", level: "used" },
      { name: "Adobe Firefly", slug: "adobe-firefly", icon: "image", level: "used" },
      { name: "Blender", slug: "blender", icon: "design", level: "used", note: "Opening film of my furniture assembly site, through AI-assisted coding" },
    ],
  },
];

/** Names used in project tool lists that differ from the names above. */
const projectToolAliases: Record<string, ToolIcon> = {
  "n8n (self-hosted)": "workflow",
  "n8n cloud": "workflow",
  webhook: "webhook",
  "ai agent": "agent",
  "telegram bot": "chat",
  telegram: "chat",
  "openai (first version)": "ai",
  "schedule trigger": "clock",
  "lucide icons": "icons",
  "webflow cms": "database",
  "ai-assisted coding": "agent",
};

/** Finds the icon (and logo slug) for a tool name as written in a project's tool list. */
export function findTool(name: string): { icon: ToolIcon; slug?: string } {
  const key = name.trim().toLowerCase();
  for (const group of toolGroups) {
    const tool = group.tools.find((t) => t.name.toLowerCase() === key);
    if (tool) return { icon: tool.icon, slug: tool.slug };
  }
  return { icon: projectToolAliases[key] ?? "code" };
}

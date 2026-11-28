/**
 * Tools and technologies.
 * "used"     = used in at least one project on this site.
 * "learning" = actively learning; not yet used in a published project.
 * Only list tools you have actually used or are learning.
 */

export type ToolLevel = "used" | "learning";

export interface Tool {
  name: string;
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
      { name: "n8n", level: "used", note: "Self-hosted and Cloud" },
      { name: "Webhooks", level: "used" },
      { name: "n8n Data Tables", level: "used" },
      { name: "Make", level: "learning" },
      { name: "GoHighLevel", level: "learning" },
    ],
  },
  {
    title: "AI",
    tools: [
      { name: "OpenAI", level: "used", note: "Email classification and drafting" },
      { name: "Google Gemini", level: "used", note: "Lead triage" },
      { name: "Claude", level: "used", note: "Planning and building" },
      { name: "n8n AI Agent", level: "used" },
    ],
  },
  {
    title: "Apps I integrate",
    tools: [
      { name: "Gmail", level: "used" },
      { name: "Google Sheets", level: "used" },
      { name: "Google Calendar", level: "used" },
      { name: "Telegram", level: "used" },
    ],
  },
  {
    title: "Website development",
    tools: [
      { name: "Webflow", level: "used" },
      { name: "Next.js", level: "used" },
      { name: "TypeScript", level: "used" },
      { name: "Tailwind CSS", level: "used" },
      { name: "HTML & CSS", level: "used" },
      { name: "JavaScript", level: "used" },
    ],
  },
  {
    title: "Deployment & hosting",
    tools: [
      { name: "Vercel", level: "used" },
      { name: "Railway", level: "used", note: "Hosts my n8n instance" },
      { name: "GitHub", level: "used" },
    ],
  },
  {
    title: "Design",
    tools: [{ name: "Canva", level: "used" }],
  },
];

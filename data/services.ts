/** Services shown in the Services section. The first one is shown largest. */

export interface Service {
  id: string;
  title: string;
  /** What the client gets, in one or two sentences. */
  value: string;
  includes: string[];
  /** Slugs from data/projects.ts that show this service in practice. */
  proof: string[];
  /** Other places on the site that show it, such as the design gallery. */
  links?: { label: string; href: string }[];
}

export const services: Service[] = [
  {
    id: "automation",
    title: "AI automation & workflow development",
    value:
      "I connect the apps you already use so routine work runs on its own: new leads recorded, emails sorted, the right people notified. AI does the reading and drafting, and a person approves anything important.",
    includes: [
      "n8n workflows mapped to how your team works",
      "Forms, sheets, email, calendar and chat connected",
      "AI steps that sort, score, summarise and draft",
      "Lead capture, follow-ups and reminders",
      "Alerts when something needs you or fails",
      "Troubleshooting and improving existing workflows",
    ],
    proof: ["ai-email-manager", "brightkey-inquiry-automation", "lead-capture-ai-reply", "telegram-personal-assistant"],
  },
  {
    id: "websites",
    title: "Websites & backend automation",
    value:
      "A fast site that explains what you do and turns visitors into inquiries. Behind it, an n8n workflow saves and scores each inquiry, logs it and prepares a reply.",
    includes: [
      "Business websites and landing pages",
      "Next.js sites built with Claude Code",
      "Webflow sites",
      "Backend automation behind your forms",
      "Launch and hosting on Vercel",
    ],
    proof: ["brightkey-properties-website", "sample-furniture-assembly"],
  },
  {
    id: "design",
    title: "Graphic design & motion graphics",
    value:
      "Consistent visuals for your launches and social channels, plus short films that explain your business in under a minute.",
    includes: [
      "Social media graphics",
      "Promo and hiring posts",
      "Marketing visuals for launches",
      "Short motion graphics and promo films",
    ],
    proof: [],
    links: [
      { label: "Design gallery", href: "/#design" },
      { label: "Motion graphics", href: "/#motion" },
    ],
  },
];

/** Services shown in the Services section. The first one is shown largest. */

export interface Service {
  id: string;
  title: string;
  /** What the client gets, in one or two sentences. */
  value: string;
  includes: string[];
  /** Slugs from data/projects.ts that show this service in practice. */
  proof: string[];
}

export const services: Service[] = [
  {
    id: "automation",
    title: "AI automation & workflow development",
    value:
      "I connect the apps you already use so routine work runs on its own: new leads recorded, emails sorted, the right people notified, with AI handling the reading and drafting and a person approving anything important. Most of it is built without a long development project, so a process can be improved this month rather than next year.",
    includes: [
      "Automated business processes in n8n",
      "App integrations and data syncing",
      "AI-powered steps: classifying, summarising, drafting",
      "Automated notifications and reports",
      "Troubleshooting and improving existing workflows",
      "Business process automation",
      "Workflow design and mapping",
      "Connecting forms, sheets, email and chat apps",
      "Simple internal tools on no-code platforms",
    ],
    proof: ["ai-email-manager", "brightkey-inquiry-automation", "lead-capture-ai-reply", "telegram-personal-assistant"],
  },
  {
    id: "websites",
    title: "Website development",
    value:
      "A fast, responsive site that explains what you do and turns visitors into inquiries, with the contact form wired straight into your follow-up process.",
    includes: [
      "Responsive websites in Webflow",
      "Next.js sites built with Claude Code",
      "Backend automation in n8n behind your forms",
      "Deployment and hosting on Vercel",
      "Landing pages and business websites",
    ],
    proof: ["brightkey-properties-website", "sample-furniture-assembly"],
  },
  {
    id: "design",
    title: "Graphic design & motion graphics",
    value:
      "Consistent visuals for your launches and social channels, made quickly with AI-assisted tools and finished by hand, plus short films that explain your business.",
    includes: [
      "Social media graphics",
      "Promotional materials",
      "Marketing visuals",
      "Short motion graphics and promo films",
      "AI-assisted visual content",
    ],
    proof: [],
  },
];

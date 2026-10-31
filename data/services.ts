import type { IconKey } from "@/lib/icons";

export interface Service {
  title: string;
  description: string;
  focus: string;
  icon: IconKey;
}

export const services: Service[] = [
  {
    title: "Workflow Automation",
    description:
      "Connecting applications and automating repetitive business tasks using tools such as n8n.",
    focus: "Practicing triggers, actions, and conditional logic.",
    icon: "workflow",
  },
  {
    title: "Data Synchronization",
    description:
      "Moving and organizing information between supported applications, spreadsheets, and APIs.",
    focus: "Learning to map fields between sheets, apps, and JSON data.",
    icon: "arrowsSync",
  },
  {
    title: "Email and Notification Automation",
    description:
      "Creating workflows for notifications, customer communications, and follow-up processes.",
    focus: "Exploring notification flows and follow-up drafts with human approval.",
    icon: "mail",
  },
  {
    title: "AI-Powered Workflow Experiments",
    description:
      "Exploring ways to integrate AI into workflows for classification, information extraction, and draft generation.",
    focus: "Experimenting with review safeguards so AI output is checked first.",
    icon: "sparkles",
  },
];

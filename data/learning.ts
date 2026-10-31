import type { IconKey } from "@/lib/icons";

/** Add or reword entries as you learn. Do not list courses or certificates unless you have really completed them. */
export interface LearningArea {
  title: string;
  description: string;
  icon: IconKey;
}

export const learningAreas: LearningArea[] = [
  {
    title: "n8n workflow design",
    description: "Structuring workflows with clear triggers, steps, and outputs.",
    icon: "workflow",
  },
  {
    title: "APIs and webhooks",
    description: "Understanding how applications exchange data and trigger each other.",
    icon: "webhook",
  },
  {
    title: "JSON and data transformation",
    description: "Reshaping data so every step receives what it expects.",
    icon: "braces",
  },
  {
    title: "Error handling and workflow reliability",
    description: "Planning for failures, retries, and unexpected input.",
    icon: "shieldCheck",
  },
  {
    title: "AI integrations",
    description: "Exploring where AI models fit, and where a person should stay in the loop.",
    icon: "bot",
  },
  {
    title: "Documentation and testing",
    description: "Writing down how a workflow works and checking it with realistic cases.",
    icon: "clipboardCheck",
  },
];

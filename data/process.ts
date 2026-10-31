import type { IconKey } from "@/lib/icons";

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: IconKey;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "Identify the repetitive task, its business purpose, the applications involved, and the desired outcome.",
    icon: "compass",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Map the workflow, determine triggers and actions, identify required data, and plan error handling.",
    icon: "pencilRuler",
  },
  {
    number: "03",
    title: "Build and Test",
    description:
      "Implement the workflow, test normal and edge cases, and verify that data is handled correctly.",
    icon: "flask",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "Document the workflow, review its reliability, and identify opportunities for improvement.",
    icon: "refresh",
  },
];

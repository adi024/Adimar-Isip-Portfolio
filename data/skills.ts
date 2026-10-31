import type { IconKey } from "@/lib/icons";
import { projects } from "./projects";

/**
 * SKILLS DATA
 * -----------
 * `level` is the honest baseline: "Learning" or "Practicing".
 * "Applied in Demo Projects" is never typed by hand. It appears
 * automatically only when a project listed in `appliedIn` has the
 * status "completed-demo" in data/projects.ts.
 * Adjust the baseline levels so they describe where you really are.
 */

export type BaseLevel = "Learning" | "Practicing";
export type SkillLevel = BaseLevel | "Applied in Demo Projects";

export interface Skill {
  name: string;
  level: BaseLevel;
  appliedIn?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
  skills: Skill[];
}

const ALL = projects.map((project) => project.slug);
const ORDERS = ["ecommerce-order-processing"];
const LEADS = ["lead-capture-follow-up"];
const AI = ["ai-customer-inquiry-assistant"];

export function resolveLevel(skill: Skill): SkillLevel {
  const applied = skill.appliedIn?.some((slug) =>
    projects.some((project) => project.slug === slug && project.status === "completed-demo"),
  );
  return applied ? "Applied in Demo Projects" : skill.level;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    description: "Building blocks of an n8n workflow.",
    icon: "workflow",
    skills: [
      { name: "n8n fundamentals", level: "Practicing", appliedIn: ALL },
      { name: "Workflow triggers and actions", level: "Practicing", appliedIn: ALL },
      { name: "Conditional logic", level: "Practicing", appliedIn: [...ORDERS, ...AI] },
      { name: "Data mapping and transformation", level: "Learning", appliedIn: ALL },
    ],
  },
  {
    id: "apis-integrations",
    title: "APIs and Integrations",
    description: "How applications exchange data.",
    icon: "cable",
    skills: [
      { name: "REST API fundamentals", level: "Learning" },
      { name: "HTTP requests", level: "Learning" },
      { name: "JSON fundamentals", level: "Practicing", appliedIn: ALL },
      { name: "Webhooks", level: "Learning", appliedIn: [...ORDERS, ...LEADS] },
      { name: "Authentication concepts", level: "Learning" },
    ],
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    description: "Where AI fits inside a workflow, and where people stay in control.",
    icon: "sparkles",
    skills: [
      { name: "Understanding LLM integrations", level: "Learning", appliedIn: AI },
      { name: "AI-assisted workflow concepts", level: "Learning", appliedIn: AI },
      { name: "Prompt design fundamentals", level: "Learning", appliedIn: AI },
      { name: "AI workflow experimentation", level: "Learning", appliedIn: AI },
    ],
  },
  {
    id: "business-process",
    title: "Business Process Automation",
    description: "Turning everyday tasks into dependable workflows.",
    icon: "listChecks",
    skills: [
      { name: "Identifying repetitive tasks", level: "Practicing", appliedIn: ALL },
      { name: "Workflow planning", level: "Practicing", appliedIn: ALL },
      { name: "Data handling", level: "Learning", appliedIn: ALL },
      { name: "Error handling fundamentals", level: "Learning", appliedIn: ALL },
      { name: "Workflow testing and documentation", level: "Learning", appliedIn: ALL },
    ],
  },
  {
    id: "tools-exploring",
    title: "Tools I Am Exploring",
    description: "Tools used in my learning projects.",
    icon: "wrench",
    skills: [
      { name: "n8n", level: "Practicing", appliedIn: ALL },
      { name: "Google Sheets", level: "Learning", appliedIn: [...ORDERS, ...LEADS, ...AI] },
      { name: "Shopify integrations", level: "Learning", appliedIn: ORDERS },
      { name: "Email automation", level: "Learning", appliedIn: [...ORDERS, ...LEADS] },
    ],
  },
];

export const levelDescriptions: { level: SkillLevel; text: string }[] = [
  { level: "Learning", text: "Studying the concepts through courses and tutorials." },
  { level: "Practicing", text: "Working with it hands-on in n8n." },
  {
    level: "Applied in Demo Projects",
    text: "Used in a demo project that is built and marked complete.",
  },
];

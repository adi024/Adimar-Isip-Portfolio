import type { IconKey } from "@/lib/icons";

/**
 * PROJECT DATA
 * ------------
 * To add a project, copy one object below and give it a new `slug`.
 * To update a project once you have really built it:
 *   1. Change `status` to "completed-demo".
 *   2. Fill in `evidence` (screenshot, notes, demo link).
 *   3. Review the wording so it describes what you actually built.
 * Skill labels in data/skills.ts upgrade automatically when a linked
 * project becomes "completed-demo".
 */

export type ProjectStatus = "planned-demo" | "in-development" | "completed-demo";
export type StepKind = "trigger" | "process" | "ai" | "decision" | "action" | "human";
export type StepControl = "automated" | "human";

export interface WorkflowStep {
  id: string;
  kind: StepKind;
  title: string;
  detail: string;
  icon: IconKey;
  control: StepControl;
}

export interface ProjectEvidence {
  demoUrl?: string;
  notesUrl?: string;
  repoUrl?: string;
  /** Put the image in /public/projects and reference it like "/projects/order-flow.png" */
  screenshot?: { src: string; alt: string; width: number; height: number };
  implementationNotes?: string[];
}

export interface Project {
  slug: string;
  title: string;
  status: ProjectStatus;
  summary: string;
  problem: string;
  solution: string;
  tools: string[];
  steps: WorkflowStep[];
  breakdown: {
    trigger: string;
    processing: string[];
    outputs: string[];
  };
  oversight?: { automated: string[]; human: string[] };
  safeguards?: string[];
  errorHandling: string[];
  learningGoals: string[];
  evidence?: ProjectEvidence;
}

export const statusOrder: ProjectStatus[] = ["planned-demo", "in-development", "completed-demo"];

export const statusMeta: Record<ProjectStatus, { label: string; statement: string }> = {
  "planned-demo": {
    label: "Planned Demo",
    statement:
      "This is a proposed workflow. It has not been built or tested yet, and no results are claimed.",
  },
  "in-development": {
    label: "In Development",
    statement: "This workflow is currently being built. Details may change as I test it.",
  },
  "completed-demo": {
    label: "Completed Demo",
    statement:
      "This is a demonstration workflow that I built and tested myself. It is not a client project.",
  },
};

export const projects: Project[] = [
  {
    slug: "ecommerce-order-processing",
    title: "E-commerce Order Processing Automation",
    status: "planned-demo",
    summary:
      "Turn each new online order into a tracked spreadsheet row and a notification email, without copying data by hand.",
    problem:
      "Manually transferring new online orders into tracking spreadsheets and sending notifications creates repetitive work. Copying by hand also makes typos and missed orders more likely.",
    solution:
      "A workflow that listens for new Shopify order events, checks and extracts the order details, adds a row to a Google Sheet, and sends an order notification email.",
    tools: ["n8n", "Shopify", "Google Sheets", "Email (SMTP or Gmail node)"],
    steps: [
      {
        id: "order-event",
        kind: "trigger",
        title: "Shopify order event",
        detail: "A new order starts the workflow.",
        icon: "shoppingBag",
        control: "automated",
      },
      {
        id: "validate-extract",
        kind: "process",
        title: "Validate and extract",
        detail: "Check required fields and pull out the order details.",
        icon: "filter",
        control: "automated",
      },
      {
        id: "add-row",
        kind: "action",
        title: "Add row to Google Sheets",
        detail: "Write the order into the tracking sheet.",
        icon: "table",
        control: "automated",
      },
      {
        id: "send-email",
        kind: "action",
        title: "Send notification email",
        detail: "Email a short summary of the new order.",
        icon: "mail",
        control: "automated",
      },
    ],
    breakdown: {
      trigger:
        "A Shopify order event, such as a new order being created, starts the workflow. It would be received through n8n's Shopify trigger or a webhook.",
      processing: [
        "Confirm the payload contains the fields the workflow needs",
        "Extract the order ID, line items, totals, and customer contact details",
        "Map the extracted values to the spreadsheet's columns",
        "Check whether the order ID is already in the sheet",
      ],
      outputs: [
        "A new row in the Google Sheets order tracker",
        "A notification email summarising the order",
      ],
    },
    errorHandling: [
      "Stop and flag orders with missing or malformed fields instead of writing partial rows",
      "Use the order ID to avoid duplicate rows if the same event arrives twice",
      "Send a failure alert from a separate n8n error workflow when a step fails",
      "Retry temporary failures such as rate limits, and record what could not be processed",
      "Test with sample payloads covering multiple items, missing fields, and special characters",
    ],
    learningGoals: [
      "Reading webhook and event payloads",
      "Mapping JSON fields to spreadsheet columns",
      "Designing for duplicates and retries",
      "Setting up n8n error workflows",
    ],
  },
  {
    slug: "lead-capture-follow-up",
    title: "Automated Lead Capture and Follow-Up",
    status: "planned-demo",
    summary:
      "Collect form leads in one place, notify the team, and prepare a follow-up that a person approves before it goes out.",
    problem:
      "Small businesses may receive leads through forms and need a consistent way to organise and follow up with them. Without one, leads can sit in an inbox or get answered late.",
    solution:
      "A workflow that takes each form submission, validates the lead's details, saves the lead to a spreadsheet or CRM, notifies the team, and prepares a follow-up draft for a person to approve.",
    tools: ["n8n", "A form tool with webhook support", "Google Sheets or a CRM", "Email"],
    steps: [
      {
        id: "form-submission",
        kind: "trigger",
        title: "Form submission",
        detail: "A new lead submits the form.",
        icon: "clipboardList",
        control: "automated",
      },
      {
        id: "validate-lead",
        kind: "process",
        title: "Validate lead details",
        detail: "Check required fields and the email format.",
        icon: "filter",
        control: "automated",
      },
      {
        id: "save-lead",
        kind: "action",
        title: "Save the lead",
        detail: "Add it to a spreadsheet or CRM.",
        icon: "database",
        control: "automated",
      },
      {
        id: "notify-team",
        kind: "action",
        title: "Send a notification",
        detail: "Tell the team a new lead arrived.",
        icon: "bell",
        control: "automated",
      },
      {
        id: "prepare-follow-up",
        kind: "human",
        title: "Prepare follow-up",
        detail: "Draft a message. A person approves it before sending.",
        icon: "userCheck",
        control: "human",
      },
    ],
    breakdown: {
      trigger:
        "A form submission, delivered to n8n through a webhook, starts the workflow each time a new lead comes in.",
      processing: [
        "Check that required fields are present and the email address looks valid",
        "Tidy the data, for example trimming spaces and standardising names",
        "Check whether the lead's email is already saved",
        "Fill a follow-up message template with the lead's details",
      ],
      outputs: [
        "A saved lead record in a spreadsheet or CRM",
        "An internal notification with the lead's details",
        "A draft follow-up message waiting for approval",
      ],
    },
    oversight: {
      automated: [
        "Receive the form submission",
        "Validate and clean the lead details",
        "Save the lead record",
        "Send the internal notification",
        "Prepare a draft follow-up from a template",
      ],
      human: [
        "Review the lead and the draft message",
        "Edit the draft where it needs a personal touch",
        "Approve and send the follow-up",
        "Decide how to handle incomplete or unusual leads",
      ],
    },
    safeguards: [
      "No follow-up is sent automatically in the first version",
      "Leads that fail validation go to a review list instead of being discarded",
      "Only the information needed for follow-up is stored",
    ],
    errorHandling: [
      "Flag submissions with missing or invalid contact details",
      "Check the email address before saving to avoid duplicate leads",
      "Alert me when saving or notifying fails",
      "Test with incomplete, duplicate, and spam-like submissions",
    ],
    learningGoals: [
      "Receiving form data through a webhook",
      "Validating and cleaning input data",
      "Designing clear human approval points",
      "Choosing between a spreadsheet and a CRM for lead storage",
    ],
  },
  {
    slug: "ai-customer-inquiry-assistant",
    title: "AI-Powered Customer Inquiry Assistant",
    status: "planned-demo",
    summary:
      "Sort incoming customer questions, draft replies with an AI model, and send anything uncertain or sensitive to a person.",
    problem:
      "Businesses repeatedly answer similar customer questions and may need help organising incoming inquiries. Answering each one from scratch takes time, but an unchecked automatic reply can do harm.",
    solution:
      "A workflow that classifies each incoming inquiry, uses an AI model to draft a response, and flags uncertain or sensitive cases for human review. In the first version, nothing is sent without a person's approval.",
    tools: [
      "n8n",
      "An inbox or form as the inquiry source",
      "An AI model through n8n's AI nodes (provider to be chosen)",
      "Google Sheets for a review queue",
    ],
    steps: [
      {
        id: "inquiry",
        kind: "trigger",
        title: "Incoming inquiry",
        detail: "A customer message arrives.",
        icon: "inbox",
        control: "automated",
      },
      {
        id: "classify",
        kind: "process",
        title: "Classify the message",
        detail: "Label the topic and flag sensitive subjects.",
        icon: "tags",
        control: "automated",
      },
      {
        id: "draft",
        kind: "ai",
        title: "Draft a response",
        detail: "An AI model drafts a reply from approved information.",
        icon: "sparkles",
        control: "automated",
      },
      {
        id: "check",
        kind: "decision",
        title: "Check confidence",
        detail: "Route uncertain or sensitive cases away from the quick path.",
        icon: "gitBranch",
        control: "automated",
      },
      {
        id: "review",
        kind: "human",
        title: "Human review",
        detail: "A person approves, edits, or rejects the draft.",
        icon: "userCheck",
        control: "human",
      },
    ],
    breakdown: {
      trigger:
        "A new customer inquiry, from an inbox or a form, starts the workflow. The source would be chosen to match whatever a business already uses.",
      processing: [
        "Classify the message by topic, such as a shipping question or a product question",
        "Flag sensitive categories, such as complaints, refunds, billing disputes, or legal matters",
        "Give the AI model only the question and a limited set of approved information",
        "Ask the model to say when it does not know, and check its confidence before routing",
      ],
      outputs: [
        "A draft response that is ready for a person to review",
        "A review queue entry for uncertain or sensitive messages",
        "A log of each inquiry, its label, and the decision made",
      ],
    },
    oversight: {
      automated: [
        "Receive and log the inquiry",
        "Classify the topic and flag sensitive subjects",
        "Draft a response with the AI model",
        "Route the draft to the right review path",
      ],
      human: [
        "Approve, edit, or reject every draft in the first version",
        "Handle every sensitive or uncertain case personally",
        "Decide when a topic is safe enough to automate further",
      ],
    },
    safeguards: [
      "Drafts are never sent automatically in the first version",
      "Sensitive categories always go to a person, whatever the AI's confidence",
      "The model works only from approved information and must admit when it does not know",
      "Personal data sent to the model is kept to what the task needs",
      "Credentials stay inside n8n and are never stored in this website's code",
    ],
    errorHandling: [
      "If the AI step fails or times out, send the inquiry to the review queue rather than dropping it",
      "Treat unclear classification results as uncertain",
      "Alert me when the workflow fails so inquiries are not silently lost",
      "Test with vague, off-topic, angry, and misleading messages before trusting any draft",
    ],
    learningGoals: [
      "Prompt design for classification and drafting",
      "Using confidence checks and routing logic",
      "Designing human-in-the-loop review",
      "Handling AI failures and unexpected output",
    ],
  },
];

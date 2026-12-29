/**
 * ============================================================
 *  PROJECTS: edit this file to add or update your work.
 * ============================================================
 * Every project page, card, diagram and demo is built from this list.
 *
 * Status rules (keep them honest):
 *  - "live"    : running for real and verified (for example, real webhook runs succeeded).
 *  - "paused"  : ran for real and verified, but its server is switched off for now.
 *  - "tested"  : built and test-run successfully, but not switched on.
 *  - "built"   : built, but not re-verified on the current setup.
 *  - "concept" : an idea that has not been built yet.
 *
 * Never add credentials, webhook URLs, chat IDs or private sheet links here.
 * This file is published to visitors.
 */

export type ProjectStatus = "live" | "paused" | "tested" | "built" | "concept";

/**
 * Is my n8n server (Railway) running? Set to true when it is back online and checked:
 * the workflows that depend on it then show "Live" again everywhere on the site.
 */
const n8nOnline = false;
const n8nStatus: ProjectStatus = n8nOnline ? "live" : "paused";
export type ProjectKind = "automation" | "website";

/** What a step in a workflow diagram is. Controls its colour and icon. */
export type NodeKind = "trigger" | "app" | "ai" | "logic" | "human" | "output";

export interface FlowNode {
  label: string;
  detail: string;
  kind: NodeKind;
  /** Optional label on the path into this node, for example "Needs a reply". */
  branch?: string;
}

/**
 * A workflow diagram is a list of stages, left to right.
 * A stage with one node is a single step. A stage with several nodes is a split:
 * the workflow takes one of those paths, or calls several tools.
 */
export type FlowStage = FlowNode[];

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Screenshot {
  /** Path inside /public */
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** A screenshot of the real thing (n8n canvas, inbox, Telegram) shown on the project page. */
export interface GalleryShot extends Screenshot {
  caption: string;
  /** Optional screen recording (mp4 in /public). `src` is then its poster frame. */
  video?: string;
  /** Recording length shown on the tile, e.g. "0:34". */
  duration?: string;
  /** Widest the tile may be, in pixels, for a small screenshot that would blur if stretched. */
  maxWidth?: number;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** One plain sentence explaining the status. Shown next to the badge. */
  statusNote: string;
  /** Card text: one or two sentences. */
  summary: string;
  overview: string;
  problem: string;
  /** How it works, as short paragraphs in order. */
  solution: string[];
  flow?: FlowStage[];
  flowCaption?: string;
  /** Short facts used in the demos section. */
  trigger?: string;
  output?: string;
  tools: string[];
  features: string[];
  benefits: string[];
  links: ProjectLink[];
  /** Optional line shown under the link buttons, e.g. what happens when someone uses them. */
  linksNote?: string;
  screenshot?: Screenshot;
  /** Screenshots of the real workflow and its results, shown on the project page. */
  gallery?: GalleryShot[];
  /** Which interactive simulation belongs to this project, if any. */
  demo?: "email-triage" | "lead-triage" | "lead-capture" | "appointments";
}

export const projects: Project[] = [
  {
    slug: "lead-capture-ai-reply",
    title: "Lead capture with AI reply and approval",
    category: "Automation · n8n · AI",
    kind: "automation",
    status: n8nStatus,
    statusNote:
      "Built for this site's contact form. Tested on 29 Nov 2026 through the form itself: the inquiry was scored and saved, Gemini drafted the reply, I approved it on Telegram and Gmail delivered it. The rewrite, reject, no-decision and AI-failure paths were tested too. On 14 Dec 2026 I added a monthly Google Sheet log and tested it the same day.",
    summary:
      "Scores each website lead, has an AI agent choose how to reply and write the email, then waits for my approval on Telegram before anything is sent.",
    overview:
      "A workflow for the first minutes after someone fills in a contact form. It checks the request is genuine, scores the lead, stores it in a CRM table and a monthly Google Sheet, and asks a Gemini agent to decide on a reply strategy and write the email. The draft comes to my phone on Telegram, where I can edit and send it, ask the AI to rewrite it, or reject it.",
    problem:
      "Small businesses lose leads when nobody replies quickly. Writing a thoughtful first reply takes time, but letting an AI email strangers on its own is risky.",
    solution: [
      "A contact form posts each lead to an n8n webhook with a shared secret. Requests without it get a 401 and stop there. The contact form on this site is connected to it.",
      "The lead is cleaned up (trimmed, email lowercased, lengths capped) and checked for a name and a valid email. Bad submissions get a 422 and are never stored.",
      "A transparent rule set scores the lead from 0 to 100 from budget, timeline, company name, message detail and service. The lead is saved to an n8n data table that works like a simple CRM, and the website gets its confirmation straight away.",
      "A Gemini agent reads the inquiry and picks a strategy: propose a call, ask questions first, or flag it as not a fit (spam, sales pitches, tests). It writes the reply and one sentence explaining its choice. It is told never to quote prices or dates and to ignore instructions hidden in the visitor's message. If the AI fails, a template reply is used instead.",
      "The lead also gets a row in a Google Sheet, on a tab for the current month. The workflow creates that tab, with its headers, when the month's first lead arrives. Each row starts as Awaiting review, so anyone can see every lead and where it stands without opening n8n.",
      "The draft and the AI's reasoning arrive on Telegram. A Review button opens a form with the reply already filled in: I can edit it and send, ask the AI to rewrite it from a short instruction (the new version comes back for review), or reject it.",
      "Only Send emails the visitor, through Gmail. The lead row records the AI's strategy and whether the reply was sent, rejected or left without a decision, and the sheet's Status updates itself to Replied, Send failed, Rejected or No decision. After a reply, I mark the row Call booked, Won or Lost from a dropdown. If any step errors, the workflow emails me.",
    ],
    flow: [
      [{ kind: "trigger", label: "Form submitted", detail: "Webhook with shared secret" }],
      [
        { kind: "logic", label: "Clean and check", detail: "Name and valid email", branch: "Valid" },
        { kind: "output", label: "Reject", detail: "401 or 422, nothing saved", branch: "Invalid" },
      ],
      [{ kind: "logic", label: "Score 0 to 100", detail: "Budget, timeline, details" }],
      [{ kind: "app", label: "Save to CRM table", detail: "Upsert by email" }],
      [{ kind: "ai", label: "AI agent drafts reply", detail: "Picks a strategy, writes the email" }],
      [{ kind: "app", label: "Log in Google Sheet", detail: "Monthly tab, status updates itself" }],
      [{ kind: "human", label: "Review on Telegram", detail: "Edit, rewrite or reject" }],
      [
        { kind: "app", label: "Send via Gmail", detail: "Sheet marked Replied", branch: "Send" },
        { kind: "ai", label: "Rewrite with AI", detail: "Back to review", branch: "Rewrite" },
        { kind: "output", label: "Close lead", detail: "Nothing sent", branch: "Reject" },
      ],
    ],
    flowCaption: "Nothing reaches the visitor until I choose Send. Rewrites go back to step 7, and if I make no decision within 3 days, nothing is sent.",
    trigger: "A visitor submits the contact form.",
    output: "A scored lead in the CRM table and the month's Google Sheet, and an AI-written reply that is only sent after my approval.",
    tools: ["n8n (self-hosted)", "Webhook", "n8n Data Tables", "Google Sheets", "AI Agent", "Google Gemini", "Telegram", "Gmail"],
    features: [
      "Shared-secret check and input validation before anything is stored",
      "Transparent 0 to 100 lead score with hot, warm and cold tiers",
      "AI agent that chooses a reply strategy and explains why",
      "Human approval on Telegram: send with edits, rewrite with AI, or reject",
      "A monthly Google Sheet log whose status updates itself after every decision",
      "Template fallback and a failure alert email, so a lead is never lost",
    ],
    benefits: [
      "Every lead gets a considered reply within minutes, from my phone",
      "Spam and off-topic inquiries are flagged before I spend time on them",
      "Every lead and where it stands is in one Google Sheet, easy to check or share",
      "The AI saves writing time, but a person approves every email",
    ],
    links: [{ label: "Try it with the contact form", href: "/#contact" }],
    linksNote: "This sends a real message to me. You'll get a reply once I've reviewed the AI's draft.",
    gallery: [
      {
        src: "/shots/lead-capture-ai-reply/n8n-canvas-sheet-log.jpg",
        alt: "The Portfolio Leads: AI Reply with Approval workflow in the n8n editor with every node shown: webhook and validation, Score and save, the Gemini reply agent, Log to Google Sheet, Telegram review, and the send, rewrite, reject and expiry branches with their sheet status updates, plus the failure alert.",
        width: 2400,
        height: 1318,
        caption:
          "The full workflow in my n8n editor, updated on 14 Dec 2026 with the Google Sheet log: intake and checks, scoring and saving, the Gemini reply agent, the monthly sheet log, the Telegram review loop with AI rewrites, and the send, reject and no-decision branches that update the sheet's status, plus the failure alert.",
      },
      {
        src: "/shots/lead-capture-ai-reply/google-sheet-log.jpg",
        alt: "The Portfolio Leads Google Sheet, December tab, with the Received and Name columns frozen and the view on Score, Tier, AI suggestion, Why this suggestion, Message, Status, Status updated and Lead ID. Three test leads, scored 90 Hot, 90 Hot and 65 Warm, all with Status Rejected.",
        width: 3200,
        height: 344,
        caption:
          "The Google Sheet the workflow writes to, on its December tab, scrolled past the contact details to the score and status columns. The rows are my own test leads. The newest, PL-164, was logged by the workflow on 14 Dec. I rejected each draft because these were demo inquiries, not real clients, and I keep my records clean. Rejecting one marks its row Rejected.",
      },
      {
        src: "/shots/lead-capture-ai-reply/telegram-review-demo-poster.jpg",
        video: "/shots/lead-capture-ai-reply/telegram-review-demo.mp4",
        duration: "0:34",
        alt: "Screen recording on a phone: the lead and Gemini's draft arrive in Telegram, the Review draft form opens, and the reply is sent.",
        width: 576,
        height: 1296,
        caption:
          "Recorded on my phone after a test inquiry from this site's contact form: the lead and Gemini's draft arrive in Telegram, I review it in the form and choose Send. The approval link and my n8n address are blurred.",
      },
      {
        src: "/shots/lead-capture-ai-reply/reply-received.jpg",
        alt: "Gmail on a phone showing the approved reply, subject Automating Appointment Requests for Santos Dental Clinic, proposing a short introductory call.",
        width: 880,
        height: 1360,
        caption: "The approved reply as it arrived by Gmail. The test inquiry used my own address, so the reply landed in my inbox.",
      },
    ],
    demo: "lead-capture",
  },
  {
    slug: "appointment-reminders",
    title: "Appointment reminders",
    category: "Automation · n8n",
    kind: "automation",
    status: "tested",
    statusNote:
      "Built on my self-hosted n8n and tested on 5 Dec 2026 with sample bookings sent straight into the webhook. Bookings with a wrong secret or a bad email were rejected, valid ones were saved and confirmed by email, and the 24-hour and 1-hour reminders each went out once, with no repeats on a second check. In this demo every email goes to my own inbox. No booking form is connected to it yet, and it is switched off.",
    summary:
      "Saves each booking, confirms it straight away, and sends reminders 24 hours and 1 hour before, each exactly once.",
    overview:
      "A reminder system for any business that runs on appointments: salons, clinics, consultants, tutors. It is built to receive bookings from a website or booking form, store them in a bookings table, and send an instant confirmation. A check every 15 minutes sends the 24-hour and 1-hour reminders and records each one so nobody is reminded twice.",
    problem:
      "No-shows cost small businesses time and money, and reminding every customer by hand is easy to forget on a busy day.",
    solution: [
      "A booking form posts to an n8n webhook with a shared secret. Requests without it get a 401. (No live booking form is connected to this demo yet.)",
      "The booking is cleaned up and checked: a name, a valid email and a start time in the future. Anything else gets a 422 and is not saved.",
      "Valid bookings are saved to a bookings table with status booked, then the form gets an instant reply and the customer gets a confirmation email with the date and time in Manila time.",
      "Every 15 minutes the workflow looks for bookings between 1 and 24 hours away that haven't had their 24-hour reminder, sends it, and marks it as sent.",
      "A second branch does the same for bookings starting within the hour. If someone books less than an hour ahead, they get only the 1-hour reminder.",
      "Setting a booking to cancelled or done stops all reminders for it.",
    ],
    flow: [
      [{ kind: "trigger", label: "Booking received", detail: "Webhook with shared secret" }],
      [
        { kind: "logic", label: "Check booking", detail: "Name, email, future time", branch: "Valid" },
        { kind: "output", label: "Reject", detail: "401 or 422, nothing saved", branch: "Invalid" },
      ],
      [{ kind: "app", label: "Save booking", detail: "Bookings table, status: booked" }],
      [{ kind: "app", label: "Send confirmation", detail: "Date and time by email" }],
      [{ kind: "trigger", label: "Every 15 minutes", detail: "Scheduled check" }],
      [
        { kind: "app", label: "24-hour reminder", detail: "Once, 1 to 24 hours before" },
        { kind: "app", label: "1-hour reminder", detail: "Once, within the last hour" },
      ],
    ],
    flowCaption:
      "Two triggers in one workflow. In this demo every customer email goes to my own inbox, with the real recipient in the subject line.",
    trigger: "A customer books an appointment through a website or booking form.",
    output: "A stored booking, an instant confirmation, and two timed reminders.",
    tools: ["n8n (self-hosted)", "Webhook", "n8n Data Tables", "Gmail", "Schedule Trigger"],
    features: [
      "Rejects bookings in the past or with missing details",
      "Confirmation email straight away, with the time shown in Manila time",
      "24-hour and 1-hour reminders, each sent exactly once",
      "Late bookings skip straight to the 1-hour reminder",
      "Cancelled or completed bookings stop all reminders",
    ],
    benefits: ["Fewer no-shows", "No manual reminder calls or messages", "Customers always know when and where to come"],
    gallery: [
      {
        src: "/shots/appointment-reminders/n8n-canvas.jpg",
        alt: "The Demo: Appointment Reminders workflow in n8n: New Booking Webhook, Valid Secret?, Normalize Booking, Valid Booking?, Respond 401 and Respond 422, a Save and confirm group (Save Booking, Respond OK, Send Booking Confirmation), and an Every 15 Minutes trigger feeding 24-hour and 1-hour reminder groups that get bookings, send a Gmail reminder and mark it as sent.",
        width: 1072,
        height: 593,
        caption:
          "The workflow on my self-hosted n8n. Top: bookings come in through a secured webhook, are checked, saved and confirmed by email. Bottom: every 15 minutes it sends the 24-hour and 1-hour reminders and marks each as sent so nobody gets it twice.",
      },
      {
        src: "/shots/appointment-reminders/confirmation-email.jpg",
        alt: "Booking confirmation email from Booking Demo, subject \"[DEMO to dana@example.com] Booking confirmed: Haircut\": Haircut on Monday, 7 December at 2:00 PM Manila time with Jamie, with a note that reminders come 24 hours and 1 hour before.",
        width: 845,
        height: 396,
        maxWidth: 845,
        caption:
          "The confirmation sent the moment a test booking came in on 5 Dec, with the service, time and staff member. In this demo it lands in my own inbox, with the customer's address in the subject.",
      },
      {
        src: "/shots/appointment-reminders/reminder-1h-email.jpg",
        alt: "One-hour reminder email from Booking Demo, subject \"[DEMO to nico@example.com] See you in an hour: Consultation\": the consultation starts at 8:00 AM Manila time with Sam, and asks the customer to reply if they are running late.",
        width: 794,
        height: 279,
        maxWidth: 794,
        caption:
          "The 1-hour reminder from the same test, sent by the 15-minute check for a booking at 8:00 AM. A second check straight after sent nothing, so no one gets the same reminder twice.",
      },
    ],
    links: [],
    demo: "appointments",
  },
  {
    slug: "ai-email-manager",
    title: "AI Email Manager with Telegram approval",
    category: "AI automation · n8n",
    kind: "automation",
    status: n8nStatus,
    statusNote:
      "Built for my own inbox. Tested end to end on 29 Nov 2026 with a real email: Gemini labelled it Work-Business (high priority), chose not to guess my availability and asked me on Telegram instead. From my one-line instruction it wrote the reply, and Approve & Send answered in the original Gmail thread.",
    summary:
      "Sorts incoming Gmail into eight labelled categories, drafts replies with AI, and sends nothing until I approve it on Telegram.",
    overview:
      "A single n8n workflow of about 60 nodes that reads each new email, decides what it is and how urgent it is, labels it in Gmail, and prepares a reply when one is needed. Every draft goes to Telegram first, with Approve & Send, Reject and Edit buttons.",
    problem:
      "A busy inbox mixes job offers, invoices, newsletters and scams. Sorting it by hand eats time every day, and fully automatic AI replies are risky: one wrong answer to a client, or any answer to a phishing email, can do real damage.",
    solution: [
      "A Gmail trigger checks the inbox every minute. Emails that are already in the log are skipped, so nothing is processed twice.",
      "A Google Gemini model returns a structured result: one of eight categories, a priority, a short summary, and whether a real person expects a reply. The prompt treats the email as untrusted text, so instructions hidden inside an email are ignored.",
      "The workflow applies the matching Gmail label and stars high-priority emails.",
      "When a reply is needed, a second AI step reads the thread and writes a draft. If it does not have the facts to answer safely, it writes nothing and flags the email for manual review instead.",
      "The draft arrives on Telegram. Only my account can act on it. I can approve, reject, or reply with an instruction such as “make it shorter” and the AI rewrites the draft.",
      "Gmail sends the reply in the original thread only after approval. Every status change is logged, and a failure anywhere sends me an alert.",
    ],
    flow: [
      [{ kind: "trigger", label: "New email", detail: "Gmail, checked every minute" }],
      [{ kind: "logic", label: "Skip duplicates", detail: "Checks the email log" }],
      [{ kind: "ai", label: "Classify", detail: "Category, priority, summary, reply needed?" }],
      [{ kind: "app", label: "Label in Gmail", detail: "Category label, star if urgent" }],
      [
        { kind: "ai", label: "Draft a reply", detail: "Reads the thread, or flags for review", branch: "Reply needed" },
        { kind: "output", label: "Log only", detail: "Newsletters, receipts, spam", branch: "No reply" },
      ],
      [{ kind: "human", label: "Approve on Telegram", detail: "Approve & Send, Reject or Edit" }],
      [{ kind: "output", label: "Send reply", detail: "Gmail, in the original thread" }],
    ],
    flowCaption:
      "Simplified from the real workflow. The full version also has the Telegram edit loop, where I tell the AI how to rewrite a reply, and an error alert.",
    trigger: "A new email arrives in Gmail.",
    output: "A labelled inbox, plus reply drafts waiting on Telegram for approval.",
    tools: ["n8n (self-hosted)", "Gmail", "Google Gemini", "OpenAI (first version)", "Telegram Bot", "n8n Data Tables"],
    features: [
      "Eight categories with a fixed tie-break order, so every email gets exactly one label",
      "Draft replies grounded in the thread, with rules against inventing dates, prices or commitments",
      "A manual-review path when the AI is not confident",
      "Approve, reject or edit from Telegram, including AI rewrites from a short instruction",
      "Duplicate protection and a status log: pending, sent, rejected, manual review",
      "Failure alerts on Telegram",
    ],
    benefits: [
      "Less time spent sorting email by hand",
      "Faster replies without giving up control of what gets sent",
      "Suspicious emails are labelled and never answered automatically",
    ],
    links: [],
    gallery: [
      {
        src: "/shots/ai-email-manager/n8n-canvas.jpg",
        alt: "The AI Email Manager workflow on the n8n canvas, with the inbox processor, Telegram approval handler, AI reply section and error alert grouped into labelled blocks.",
        width: 950,
        height: 500,
        caption:
          "The workflow on my self-hosted n8n: the inbox processor (top), the Telegram approval handler (middle), replies the AI writes from my instructions (bottom) and the error alert.",
      },
      {
        src: "/shots/ai-email-manager/gmail-labels.jpg",
        alt: "Gmail inbox on a phone showing emails tagged with the workflow's labels, such as Finance-Receipts, Promotions-Marketing, Job-Applications and Spam-Suspicious.",
        width: 880,
        height: 1713,
        caption: "My Gmail after the workflow ran: every email gets one of the eight AI labels. One sender's name is blurred for privacy.",
      },
      {
        src: "/shots/ai-email-manager/telegram-approval.jpg",
        alt: "Telegram chat with the Email Manager bot: a manual review alert for a client inquiry, my instruction that I am free on Tuesday, the AI-written reply with Approve & Send, Reject and Edit Reply buttons, and the confirmation that the reply was sent.",
        width: 528,
        height: 1876,
        caption:
          "The approval loop on Telegram: the AI asks instead of guessing my availability, writes the reply from my one-line instruction, and sends it only after I tap Approve & Send.",
      },
      {
        src: "/shots/ai-email-manager/gmail-reply-thread.jpg",
        alt: "Gmail thread: a test inquiry from Jamie Cruz asking for a call about automating invoice reminders, followed by the reply from Adimar Isip offering a call on Tuesday. The sidebar shows the AI labels such as Finance-Receipts and Job-Applications.",
        width: 1192,
        height: 430,
        caption:
          "The result in Gmail: a test inquiry I sent from my second account, and the reply the AI wrote from my one-line Telegram instruction, sent in the same thread after I tapped Approve & Send. The sidebar shows the AI labels.",
      },
    ],
    demo: "email-triage",
  },
  {
    slug: "brightkey-inquiry-automation",
    title: "Website inquiry automation with AI triage",
    category: "AI automation · n8n + website",
    kind: "automation",
    status: n8nStatus,
    statusNote:
      "Built for the Brightkey demo website, a fictional business I built for this portfolio. Tested on 29 Nov 2026: a submission from the live site was saved, logged to Google Sheets and emailed to the advisor, and in a test run Gemini rated a viewing request hot (85/100) and turned \"this Saturday\" into a date. If the AI step ever fails, keyword rules take over so no lead is lost.",
    summary:
      "Every inquiry on the Brightkey site is saved, scored by an AI agent, logged to a monthly Google Sheet and sent to the right advisor with a suggested reply.",
    overview:
      "The inquiry and viewing-request forms on the Brightkey Properties demo site post to an n8n webhook. The workflow checks the request is genuine, saves it and confirms to the site, then a Gemini agent reads the inquiry and returns an intent, urgency, lead score, summary and suggested reply. If the AI step fails, keyword rules take over so no lead is dropped. Brightkey is a fictional business I built for this portfolio.",
    problem:
      "Website forms often land in an inbox nobody checks. When inquiries pile up, advisors also need to know which visitors are ready to buy, and reading and sorting every message by hand slows down the replies that matter most.",
    solution: [
      "The website sends each submission to an n8n webhook with a shared secret in the request header. Requests without it get a 401 and stop there.",
      "Valid inquiries are saved to a data table (contact details, property, assigned advisor, preferred date, viewing mode) and the website gets its confirmation straight away, before any AI work starts.",
      "A Gemini-powered agent classifies the intent (viewing, price, financing, availability, general or spam), rates urgency as hot, warm or cold, and gives a lead score with a one-line reason. It looks up earlier inquiries from the same email address to spot repeat leads, and turns phrases like \"this Saturday\" into a real date.",
      "If the AI result is missing or invalid, keyword rules produce the same fields, so the workflow keeps going.",
      "Each inquiry is added to a Google Sheet. A new tab with headers is created automatically each month.",
      "Spam stops there. Real leads trigger an email to the assigned advisor, with the urgency and score in the subject line, a summary and a reply draft to edit before sending.",
    ],
    flow: [
      [{ kind: "trigger", label: "Form submitted", detail: "Brightkey website to n8n webhook" }],
      [
        { kind: "app", label: "Check and save", detail: "Secret check, data table, confirm to site", branch: "Valid" },
        { kind: "output", label: "Reject", detail: "Returns 401", branch: "Invalid" },
      ],
      [{ kind: "ai", label: "AI triage", detail: "Intent, urgency, score, reply" }],
      [{ kind: "logic", label: "Check or fall back", detail: "Keyword rules if the AI fails" }],
      [{ kind: "app", label: "Log to Google Sheets", detail: "One tab per month" }],
      [
        { kind: "app", label: "Email the advisor", detail: "Score, summary, suggested reply", branch: "Real lead" },
        { kind: "output", label: "Logged only", detail: "No email sent", branch: "Spam" },
      ],
    ],
    flowCaption: "Simplified from the 19-node workflow.",
    trigger: "A visitor submits the inquiry or viewing form on the website.",
    output: "A stored, scored lead in Google Sheets and a prioritised email to the advisor.",
    tools: ["n8n (self-hosted)", "Webhook", "n8n Data Tables", "AI Agent", "Google Gemini", "Google Sheets", "Gmail", "Next.js", "Vercel"],
    features: [
      "Shared-secret check on every request",
      "The website is answered before the AI runs, so visitors are not kept waiting",
      "Structured AI output checked against allowed values before it is used",
      "Rule-based fallback, so the workflow never stops because of the AI step",
      "Repeat-lead detection using a lookup tool the agent can call",
      "Automatic monthly tabs with headers in Google Sheets",
      "Spam filtered out before anyone is notified",
    ],
    benefits: [
      "No inquiry is lost in an unchecked inbox",
      "Advisors reply to hot leads first",
      "Each lead arrives with a summary and a reply draft, which saves writing time",
      "A clean monthly record of every inquiry for reporting",
    ],
    links: [{ label: n8nOnline ? "Try the live form" : "See the inquiry form", href: "https://brightkey-properties.vercel.app/#contact" }],
    gallery: [
      {
        src: "/shots/brightkey-inquiry-automation/n8n-canvas.jpg",
        alt: "The Brightkey Website Inquiries (AI) workflow in n8n: webhook and secret check, save and respond, an AI Triage Agent with a Gemini chat model, previous-inquiries tool and output parser, rule fallback, monthly Google Sheet tab steps, and the advisor email for real leads.",
        width: 896,
        height: 546,
        caption:
          "The full 19-node workflow on my self-hosted n8n: the secure webhook saves the inquiry and answers the site first, then the AI Triage Agent (Gemini, with a lookup of previous inquiries) scores it, rules take over if the AI fails, the lead is logged to this month's Google Sheet tab, and real leads go to the assigned advisor.",
      },
      {
        src: "/shots/brightkey-inquiry-automation/advisor-email.jpg",
        alt: "The advisor alert email for a hot lead: subject line with HOT and a score of 90/100, an AI summary, the urgency and lead score with the reason, the visitor's contact details, the property and viewing date, the visitor's message, and a suggested reply.",
        width: 916,
        height: 463,
        caption:
          "The alert the advisor gets for a hot lead: the AI's summary, score and reason, the visitor's details and message, and a suggested reply to edit before sending. A test inquiry with made-up details; in this demo the alerts arrive in my own inbox.",
      },
      {
        src: "/shots/brightkey-inquiry-automation/sheet-log.jpg",
        alt: "The December tab of the Brightkey Website Inquiries Google Sheet with four logged test leads, each with an intent, a colour-coded urgency of Hot, Warm or Cold, and a score.",
        width: 1363,
        height: 252,
        caption:
          "Every inquiry is logged to this month's Google Sheet tab with its intent, urgency (Hot, Warm or Cold) and a score from 0 to 100. These four are test leads with made-up contact details.",
      },
    ],
    demo: "lead-triage",
  },
  {
    slug: "telegram-personal-assistant",
    title: "Telegram personal assistant",
    category: "AI automation · n8n",
    kind: "automation",
    status: "tested",
    statusNote:
      "Ran live on my n8n Cloud account and worked as expected. It has since been moved to my self-hosted n8n, where it is switched off.",
    summary:
      "A Telegram chatbot that sends and labels Gmail emails, finds contacts in a Google Sheet and manages Google Calendar.",
    overview:
      "A personal assistant I message on Telegram by text or voice. It emails contacts stored in a Google Sheet, labels emails to keep the inbox organised, deletes emails after asking me to confirm, and schedules or removes calendar appointments.",
    problem:
      "Small admin jobs, like sending a quick email or booking an appointment, mean switching between several apps on the phone.",
    solution: [
      "A Telegram bot is the trigger. It accepts text and voice messages.",
      "An AI agent works out what was asked and picks the right tool.",
      "Recipient names are matched to email addresses from a Google Sheet, so I can say a name instead of typing an address.",
      "Gmail actions cover sending, labelling and deleting. Deleting always asks for confirmation first.",
      "Google Calendar actions cover creating and deleting appointments.",
    ],
    flow: [
      [{ kind: "trigger", label: "Telegram message", detail: "Text or voice" }],
      [{ kind: "ai", label: "AI agent", detail: "Understands the request" }],
      [
        { kind: "app", label: "Gmail", detail: "Send, label, delete (confirmed)" },
        { kind: "app", label: "Google Sheets", detail: "Look up contacts" },
        { kind: "app", label: "Google Calendar", detail: "Schedule or delete events" },
      ],
      [{ kind: "output", label: "Reply on Telegram", detail: "Confirms what was done" }],
    ],
    flowCaption: "Overview of the tools the agent can use.",
    tools: ["n8n Cloud", "Telegram Bot", "AI Agent", "OpenAI", "Gmail", "Google Sheets", "Google Calendar"],
    features: [
      "Text and voice requests",
      "Contacts managed in a simple Google Sheet",
      "Confirmation step before deleting an email",
      "Calendar scheduling and deletion from chat",
    ],
    benefits: ["Routine admin done from one chat on the phone", "Fewer app switches during the day"],
    gallery: [
      {
        src: "/shots/telegram-personal-assistant/n8n-canvas.jpg",
        alt: "The Telegram Gmail and Calendar Assistant workflow in n8n: Telegram Trigger, Is Voice Message?, Download Voice Message, Transcribe Voice, Prepare Message, a Personal Assistant Agent with an OpenAI chat model, conversation memory and eleven Gmail, Google Sheets and Google Calendar tools, and Send Reply.",
        width: 1125,
        height: 583,
        caption:
          "The workflow in my self-hosted n8n, moved over from my n8n Cloud trial where it ran live. A Telegram message (text, or voice transcribed with OpenAI) goes to an AI agent with memory and Gmail, Google Sheets and Google Calendar tools, and the answer comes back on Telegram. It's switched off for now.",
      },
    ],
    links: [],
  },
  {
    slug: "brightkey-properties-website",
    title: "Brightkey Properties real estate website",
    category: "Website · Next.js · Claude Code",
    kind: "website",
    status: "live",
    statusNote: "Live demo site for a fictional Metro Manila agency. Redesigned in December 2026.",
    summary:
      "A real estate site with 14 listings, search filters, a map, a tower that builds itself as you scroll and an inquiry form connected to n8n.",
    overview:
      "A demo website for a property agency, built in Next.js with Claude Code and deployed on Vercel. I planned the structure, content and features and tested everything; the code itself was written with Claude Code. It opens on drone video of a city skyline, and scrolling builds a tower out of eight of the listings, one floor at a time. Visitors can search by location, type and budget, compare places by real size, and send an inquiry to an n8n workflow.",
    problem:
      "Property buyers want to compare listings quickly, get a feel for how big a place really is, and reach the right agent without hunting for contact details.",
    solution: [
      "I planned the homepage around the questions buyers ask: what is for sale, how big it is, where it is and who to talk to.",
      "Listings live in one data file. The search, the map, the size comparison and the listing counts all read from it, so they always agree.",
      "The animations show real information. The tower outlines each listing's actual floor area, and the photos are sized to match the places they show.",
      "Every listing shows price, floor area and parking up front, so properties can be compared on the same terms.",
      "The inquiry and viewing forms post to an n8n workflow that saves each lead, has an AI agent triage it, logs it to Google Sheets and emails the right agent.",
      "For visitors who ask their device for less motion, the video and the entrance animations stay still.",
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Lucide icons", "Claude Code", "Vercel", "n8n"],
    features: [
      "Drone video on the first screen, with a pause button",
      "Search by location, property type and budget, plus status and bedroom filters on the listings page",
      "A tower that goes up floor by floor as you scroll, with eight floors that open real listing pages",
      "A size slider that compares the visitor's own place with all 14 listings",
      "A map of six districts that opens the matching listings",
      "Listing pages with a photo viewer, mortgage calculator, viewing requests and a save button",
      "Inquiry and viewing-request forms with a hidden spam trap, connected to n8n",
    ],
    benefits: [
      "Buyers find suitable listings in a few clicks",
      "Buyers can picture the size of a place before booking a viewing",
      "Each inquiry goes to the agent who handles that listing, already scored",
    ],
    links: [
      { label: "Visit the live site", href: "https://brightkey-properties.vercel.app" },
      { label: "Watch the Brightkey films", href: "/#brightkey-films" },
    ],
    screenshot: {
      src: "/screenshots/brightkey-properties.jpg",
      alt: "Brightkey Properties homepage: the headline Condos, houses and offices for sale across Metro Manila over a city skyline, with a property search bar below",
      width: 2160,
      height: 1350,
    },
    gallery: [
      {
        src: "/shots/brightkey-properties-website/tower.jpg",
        alt: "A drawn tower going up under a crane, with offices at the bottom, homes above and a list of eight listings beside it, one of them highlighted in gold.",
        width: 2160,
        height: 1350,
        caption:
          "Scrolling builds this tower one floor at a time. The gold outlines are the real floor areas of eight listings, and each one opens its listing page. The tower is imagined, and the site says so.",
      },
      {
        src: "/shots/brightkey-properties-website/to-scale.jpg",
        alt: "Listing photos in very different sizes, the largest a 1,500 sqm warehouse, each with a gold square in the corner, and a slider asking How big is your place now.",
        width: 2160,
        height: 1350,
        caption:
          "Every photo is drawn to the size of the place it shows. The slider sets the visitor's own floor area, which appears as a gold square on each photo.",
      },
      {
        src: "/shots/brightkey-properties-website/map.jpg",
        alt: "Six districts listed beside a simplified map of Metro Manila with a pin for each of the 14 listings and a photo card for a retail space in BGC.",
        width: 2160,
        height: 1350,
        caption:
          "Six districts with their lowest prices, next to a simplified map with a pin for every listing. Choosing a district opens its listings.",
      },
      {
        src: "/shots/brightkey-properties-website/listing.jpg",
        alt: "The Sky Residences Penthouse page: price, price per square metre, Save and Share buttons, and four interior photos.",
        width: 2160,
        height: 1350,
        caption:
          "The top of a listing page: price, price per square metre, save and share buttons, and a photo viewer.",
      },
      {
        src: "/shots/brightkey-properties-website/property-details.jpg",
        alt: "About this property: a short description, bedrooms, bathrooms, floor area, parking, year built and listing ID, a bar chart of floor areas with this listing in orange, and the agent's contact card above a viewing form.",
        width: 2160,
        height: 1230,
        caption:
          "About the property: the key facts, a chart that places its floor area among all 14 listings, and the agent's contact details with a viewing request form.",
      },
      {
        src: "/shots/brightkey-properties-website/amenities-map.jpg",
        alt: "Six amenities with check marks, a street map with a pin in Bonifacio Global City, the address and a Google Maps link, beside a mortgage calculator.",
        width: 2160,
        height: 1350,
        caption:
          "Amenities and location: a street map with a pin, the address, and links to Google Maps and nearby listings. The mortgage calculator sits alongside.",
      },
      {
        src: "/shots/brightkey-properties-website/phone.jpg",
        alt: "Three phone screens side by side: the homepage with its search form, the finished tower at dusk with lit windows, and the listing photos drawn to scale with the size slider.",
        width: 2160,
        height: 1350,
        caption: "On a phone: the search on the first screen, the finished tower at dusk, and the size comparison.",
      },
    ],
  },
  {
    slug: "sample-furniture-assembly",
    title: "Sample Furniture Assembly Co.",
    category: "Website · Next.js and 3D",
    kind: "website",
    status: "live",
    statusNote: "Live concept site for a fictional company. The quote form is in demo mode, so nothing is saved or sent.",
    summary:
      "A website for a crew that builds the saunas, pergolas and sheds people buy online, with an opening film and five interactive 3D builds.",
    overview:
      "A concept site for a made-up U.S. company that puts together saunas, pergolas, gazebos, sheds and playsets for homeowners and retailers. It opens with a six-second film of a pergola being built, and visitors can watch all five products go together in 3D. I set the direction and reviewed the work; the code, 3D builds and film were made with Claude Code.",
    problem:
      "Large outdoor products arrive as boxes of parts. Buyers don't know what the job involves, what to prepare, or who to call.",
    solution: [
      "The first screen says what the company does and shows it: a short film, made in Blender, of parts on a lawn becoming a finished pergola at dusk.",
      "Each of the five products has its own page with the crew's steps, a 3D build, what to have ready, a sample job and its own questions.",
      "The 3D builds are drawn live in the browser with Three.js, so visitors can pause them, turn them and go through them step by step.",
      "Six city pages give different advice on weather, ground and permits.",
      "One quote form asks who you are first, then changes its questions for a homeowner or a retailer, while a job sheet fills in beside it.",
      "All text lives in content files, so adding a product or a city creates its page.",
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "GSAP", "Blender", "Vercel", "Claude Code"],
    features: [
      "Opening film made in Blender, with desktop and phone versions",
      "Five interactive 3D builds that can be paused, turned and explored",
      "A quote form that changes for homeowners and retailers, with a live job sheet",
      "Product and city pages created from content files",
      "Still pictures for visitors who ask their device for less motion",
      "Accessibility score of 100 in Lighthouse on the pages tested",
    ],
    benefits: [
      "Shows what the service does without much reading",
      "Answers early worries about the base, the gate, the electrician and permits",
      "Quote requests arrive with the product, ZIP code and details the crew needs",
      "Homeowners and retailers each get their own path",
    ],
    links: [{ label: "Visit the live site", href: "https://sample-furniture-assembly.vercel.app" }],
    screenshot: {
      src: "/screenshots/sample-furniture-assembly.jpg",
      alt: "Sample Furniture Assembly Co. homepage: the headline You bought it. We'll build it. beside a finished wooden pergola with string lights at dusk, with a free quote button",
      width: 2160,
      height: 1350,
    },
    gallery: [
      {
        src: "/shots/sample-furniture-assembly/sauna.jpg",
        alt: "A 3D barrel sauna on a gravel pad with its inside showing, two crew members beside it, playback controls below and six build steps listed on the right.",
        width: 2160,
        height: 1350,
        caption:
          "The sauna build, finished, with Look inside switched on. Visitors can play it, drag the slider or turn it, and the steps on the right follow along.",
      },
      {
        src: "/shots/sample-furniture-assembly/gazebo.jpg",
        alt: "A 3D gazebo pulled apart into layers above its slab: roof panels, roof frame, beams and posts, with six build steps listed on the right.",
        width: 2160,
        height: 1350,
        caption:
          "Take it apart pulls the gazebo into its layers, so a buyer can see what goes into the job.",
      },
      {
        src: "/shots/sample-furniture-assembly/pergola.jpg",
        alt: "A pergola shown as a line drawing with its measurements on a patio slab, with six build steps listed on the right.",
        width: 2160,
        height: 1350,
        caption:
          "The pergola starts as a drawing with its measurements, then becomes lumber.",
      },
      {
        src: "/shots/sample-furniture-assembly/shed.jpg",
        alt: "A 3D shed with its roof lifted to show the inside, a mower at the door and two crew members, with six build steps listed on the right.",
        width: 2160,
        height: 1350,
        caption:
          "The shed with the roof lifted to show what fits inside.",
      },
      {
        src: "/shots/sample-furniture-assembly/quote-form.jpg",
        alt: "The quote form with Homeowner and Sauna selected and a made-up name and ZIP code filled in, next to a Crew copy job sheet showing the same details.",
        width: 2160,
        height: 1350,
        caption:
          "The job sheet fills in beside the form as the visitor types, and a ZIP code in one of the sample cities is recognized. The details here are made up.",
      },
      {
        src: "/shots/sample-furniture-assembly/city-page.jpg",
        alt: "The Denver page: a large Denver, CO heading, a note about spring snow on roofs, a free quote button and a photo of snow-covered houses.",
        width: 2160,
        height: 1350,
        caption:
          "One of six city pages, each with its own notes on weather, timing and permits.",
      },
      {
        src: "/shots/sample-furniture-assembly/phone.jpg",
        alt: "Three phone screens side by side: the homepage with the finished pergola at dusk, the 3D sauna build, and the quote form.",
        width: 2160,
        height: 1350,
        caption:
          "On a phone: the opening film, a 3D build and the quote form.",
      },
    ],
  },
];

/** Ideas I plan to build next. Shown separately and clearly marked as not built. */
export const nextBuilds: { title: string; detail: string; points?: string[] }[] = [
  {
    title: "Multi-agent operations assistant",
    detail:
      "One Telegram chat for email, calendar, contacts and data. A main agent works out what each message needs and hands the job to the right specialist agent.",
    points: [
      "Email agent: reads, drafts, updates and labels Gmail",
      "Calendar agent: books, updates and deletes events",
      "Contacts agent: finds and updates contacts",
      "Data entry agent: adds and updates rows in a set spreadsheet",
    ],
  },
  { title: "GoHighLevel CRM sync", detail: "The lead capture workflow sending contacts and tasks into GoHighLevel." },
  { title: "Invoice follow-ups", detail: "Polite reminders for unpaid invoices on a set schedule." },
  { title: "Review requests", detail: "A review request sent after a job is marked complete." },
];

export const automationProjects = projects.filter((p) => p.kind === "automation");
export const websiteProjects = projects.filter((p) => p.kind === "website");

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

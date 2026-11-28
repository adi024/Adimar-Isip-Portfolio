"use client";

import { Check, Pencil, Star, X } from "lucide-react";
import { useId, useState } from "react";
import { FlowIcon } from "@/components/FlowIcon";

/**
 * Browser-only simulation of the AI Email Manager.
 * The real workflow uses a Google Gemini model; this uses keyword rules that follow
 * the same categories, tie-break order and reply rules. Nothing leaves the page.
 */

type Category =
  | "Spam / Suspicious"
  | "Job Applications"
  | "Finance / Receipts"
  | "Important / Urgent"
  | "Work / Business"
  | "Personal"
  | "Promotions / Marketing"
  | "General / Others";

const labelNames: Record<Category, string> = {
  "Work / Business": "Work-Business",
  "Job Applications": "Job-Applications",
  "Important / Urgent": "Important-Urgent",
  Personal: "Personal",
  "Promotions / Marketing": "Promotions-Marketing",
  "Finance / Receipts": "Finance-Receipts",
  "Spam / Suspicious": "Spam-Suspicious",
  "General / Others": "General-Others",
};

// Same tie-break order as the real workflow's prompt.
const rules: { category: Category; words: string[] }[] = [
  {
    category: "Spam / Suspicious",
    words: ["verify your password", "confirm your password", "account will be suspended", "gift card", "you have won", "wire transfer", "lottery", "click here to claim"],
  },
  { category: "Job Applications", words: ["interview", "your application", "recruiter", "the position", "the role", "hiring", "job offer"] },
  { category: "Finance / Receipts", words: ["receipt", "invoice", "payment", "billing", "charged", "statement", "subscription"] },
  { category: "Important / Urgent", words: ["urgent", "asap", "immediately", "deadline", "action required"] },
  { category: "Work / Business", words: ["project", "proposal", "quote", "client", "automate", "workflow", "business", "meeting"] },
  { category: "Personal", words: ["mom", "dad", "family", "birthday", "dinner", "weekend"] },
  { category: "Promotions / Marketing", words: ["% off", "sale", "discount", "unsubscribe", "newsletter", "limited time", "deal"] },
];

const noReplyCategories: Category[] = ["Spam / Suspicious", "Promotions / Marketing", "Finance / Receipts"];

interface Sample {
  id: string;
  name: string;
  from: string;
  subject: string;
  body: string;
}

const samples: Sample[] = [
  {
    id: "recruiter",
    name: "Recruiter",
    from: "Maria Lopez",
    subject: "Interview invitation: Automation Assistant role",
    body: "Hi, thank you for your application. We'd like to invite you to a 30-minute video interview. Are you available this Thursday or Friday afternoon?",
  },
  {
    id: "client",
    name: "Client inquiry",
    from: "James Carter",
    subject: "Can you automate our order emails?",
    body: "We run a small online shop and send every order confirmation by hand. Could you build a workflow for this, and what would you need from us to get started?",
  },
  {
    id: "phishing",
    name: "Phishing",
    from: "Security Team",
    subject: "Your account will be suspended",
    body: "Unusual activity detected. Verify your password within 24 hours or your account will be suspended. Click here to claim your access back.",
  },
  {
    id: "promo",
    name: "Newsletter",
    from: "Toolbox Weekly",
    subject: "Black Friday: 40% off all plans",
    body: "Our biggest sale of the year is here. Get 40% off every plan for a limited time. Unsubscribe at any time.",
  },
  {
    id: "receipt",
    name: "Receipt",
    from: "Cloud Hosting",
    subject: "Your payment receipt",
    body: "Thanks for your payment. Your receipt for this month's subscription is attached for your records.",
  },
];

interface Result {
  category: Category;
  priority: "High" | "Medium" | "Low";
  label: string;
  summary: string;
  needsReply: boolean;
  draft: string;
  firstName: string;
}

function classify(from: string, subject: string, body: string): Result {
  const text = `${subject} ${body}`.toLowerCase();
  const category = rules.find((r) => r.words.some((w) => text.includes(w)))?.category ?? "General / Others";

  let priority: Result["priority"] = "Medium";
  if (/(interview|deadline|urgent|asap|today|within 24 hours|due)/.test(text)) priority = "High";
  if (category === "Promotions / Marketing" || category === "Finance / Receipts") priority = "Low";
  if (category === "Spam / Suspicious") priority = "Low";

  const asksSomething = /\?/.test(body) || /(could you|can you|please let me know|are you available)/.test(text);
  const needsReply = asksSomething && !noReplyCategories.includes(category);

  const firstSentence = body.split(/(?<=[.!?])\s/)[0] ?? body;
  const summary = `${from || "The sender"}: ${firstSentence.length > 140 ? firstSentence.slice(0, 137) + "..." : firstSentence}`;
  const firstName = (from.trim().split(/\s+/)[0] || "there").replace(/[^\p{L}'-]/gu, "") || "there";

  const draft =
    category === "Job Applications"
      ? `Hi ${firstName},\n\nThank you for the invitation. I'm glad to hear from you. I'll check my schedule and confirm a time shortly.\n\nBest regards,\nAdimar Isip`
      : `Hi ${firstName},\n\nThank you for reaching out. I've read your message and will review the details and get back to you shortly.\n\nBest regards,\nAdimar Isip`;

  return { category, priority, label: labelNames[category], summary, needsReply, draft, firstName };
}

export function EmailTriageSim() {
  const ids = useId();
  const [sampleId, setSampleId] = useState(samples[0].id);
  const [from, setFrom] = useState(samples[0].from);
  const [subject, setSubject] = useState(samples[0].subject);
  const [body, setBody] = useState(samples[0].body);
  const [result, setResult] = useState<Result | null>(null);
  const [runKey, setRunKey] = useState(0);
  const [action, setAction] = useState<"approved" | "rejected" | "edit" | null>(null);

  const pick = (s: Sample) => {
    setSampleId(s.id);
    setFrom(s.from);
    setSubject(s.subject);
    setBody(s.body);
    setResult(null);
    setAction(null);
  };

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    setResult(classify(from.slice(0, 60), subject.slice(0, 160), body.slice(0, 1200)));
    setAction(null);
    setRunKey((k) => k + 1);
  };

  return (
    <div className="rounded-2xl border border-line bg-navy-900 p-5 sm:p-6">
      <p className="text-sm text-muted">
        <span className="font-semibold text-fg">Simulation.</span> Runs in your browser with simple keyword rules in
        place of the AI model. Nothing is sent anywhere.
      </p>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium">Pick a sample email, or edit it</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {samples.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => pick(s)}
              aria-pressed={sampleId === s.id}
              className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                sampleId === s.id ? "border-accent bg-accent/15 text-fg" : "border-line-strong text-muted hover:text-fg"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </fieldset>

      <form onSubmit={run} className="mt-5 space-y-3">
        <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
          <Field id={`${ids}-from`} label="From">
            <input id={`${ids}-from`} value={from} maxLength={60} onChange={(e) => { setFrom(e.target.value); setSampleId(""); }} className={inputCls} />
          </Field>
          <Field id={`${ids}-subject`} label="Subject">
            <input id={`${ids}-subject`} value={subject} maxLength={160} onChange={(e) => { setSubject(e.target.value); setSampleId(""); }} className={inputCls} />
          </Field>
        </div>
        <Field id={`${ids}-body`} label="Email">
          <textarea id={`${ids}-body`} value={body} rows={4} maxLength={1200} required onChange={(e) => { setBody(e.target.value); setSampleId(""); }} className={`${inputCls} resize-y`} />
        </Field>
        <button type="submit" className="rounded-lg bg-accent px-5 py-2.5 text-[0.95rem] font-semibold text-navy-950 hover:bg-accent-soft">
          Run the workflow
        </button>
      </form>

      <div aria-live="polite" className="mt-6">
        {result ? (
          <ol key={runKey} className="space-y-3">
            <Step i={0} kind="ai" title="Classified">
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                <dt className="text-muted">Category</dt>
                <dd className="font-medium">{result.category}</dd>
                <dt className="text-muted">Priority</dt>
                <dd className="font-medium">{result.priority}</dd>
                <dt className="text-muted">Summary</dt>
                <dd>{result.summary}</dd>
              </dl>
            </Step>
            <Step i={1} kind="app" title="Labelled in Gmail">
              <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                <span className="rounded-md bg-white/10 px-2 py-0.5 font-medium">{result.label}</span>
                {result.priority === "High" ? (
                  <span className="inline-flex items-center gap-1 text-accent-soft">
                    <Star className="size-3.5" aria-hidden="true" /> Starred
                  </span>
                ) : null}
              </p>
            </Step>
            {result.needsReply ? (
              <Step i={2} kind="human" title="Draft sent to Telegram for approval">
                <div className="mt-3 rounded-xl border border-line-strong bg-panel-900 p-4 text-sm">
                  <p className="whitespace-pre-line leading-relaxed">{result.draft}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <TgButton onClick={() => setAction("approved")} icon={<Check className="size-3.5" />}>Approve &amp; Send</TgButton>
                    <TgButton onClick={() => setAction("rejected")} icon={<X className="size-3.5" />}>Reject</TgButton>
                    <TgButton onClick={() => setAction("edit")} icon={<Pencil className="size-3.5" />}>Edit Reply</TgButton>
                  </div>
                  {action ? (
                    <p className="mt-3 text-muted" role="status">
                      {action === "approved" && "In the real workflow, Gmail now sends this reply in the original thread. (Nothing was sent: this is a simulation.)"}
                      {action === "rejected" && "Draft rejected. Nothing is sent."}
                      {action === "edit" && "The bot asks what to change. You can type the full reply, or an instruction like “make it shorter”, and the AI rewrites it for approval again."}
                    </p>
                  ) : null}
                </div>
              </Step>
            ) : (
              <Step i={2} kind="output" title="Logged, no reply needed">
                <p className="mt-2 text-sm text-muted">
                  {result.category === "Spam / Suspicious"
                    ? "Suspicious emails are never answered automatically."
                    : "Newsletters, receipts and automated messages are labelled and logged only."}
                </p>
              </Step>
            )}
          </ol>
        ) : (
          <p className="text-sm text-subtle">Press “Run the workflow” to see each step.</p>
        )}
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-line-strong bg-navy-950 px-3 py-2 text-[0.95rem] text-fg placeholder:text-subtle focus:border-accent focus:outline-none";

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

function Step({ i, kind, title, children }: { i: number; kind: "ai" | "app" | "human" | "output"; title: string; children: React.ReactNode }) {
  return (
    <li className="sim-step flex gap-3 rounded-xl border border-line bg-panel-800 p-4" style={{ ["--i" as string]: i }}>
      <FlowIcon kind={kind} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{title}</p>
        {children}
      </div>
    </li>
  );
}

function TgButton({ children, icon, onClick }: { children: React.ReactNode; icon: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-navy-800 px-3 py-1.5 text-sm font-medium hover:border-accent"
    >
      <span aria-hidden="true">{icon}</span>
      {children}
    </button>
  );
}

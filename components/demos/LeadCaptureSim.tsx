"use client";

import { useId, useState } from "react";
import { FlowIcon } from "@/components/FlowIcon";

/**
 * Browser-only simulation of the "Lead capture with AI reply and approval" workflow.
 * scoreLead() uses the same rules as the workflow's "Score Lead" and "Assign Tier" nodes.
 * pickStrategy() is a few simple rules standing in for the Gemini agent, so the demo works
 * without calling an AI. Nothing leaves the page.
 */

const budgets = ["Under $1,000", "$1,000-$5,000", "More than $5,000", "Not sure yet"] as const;
const timelines = ["As soon as possible", "Within 1-3 months", "Just exploring"] as const;
const services = ["Workflow automation", "AI-powered workflow", "Website development", "Graphic design", ""] as const;

const budgetPoints: Record<string, number> = { "More than $5,000": 30, "$1,000-$5,000": 20, "Under $1,000": 5 };
const timelinePoints: Record<string, number> = { "As soon as possible": 25, "Within 1-3 months": 15, "Just exploring": 0 };

interface Lead {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}

type Result =
  | { ok: false; reason: string }
  | { ok: true; score: number; tier: "hot" | "warm" | "cold"; reasons: string[]; firstName: string };

type Strategy = "propose_call" | "ask_questions" | "not_a_fit";

const strategyLabel: Record<Strategy, string> = {
  propose_call: "Propose a call",
  ask_questions: "Ask questions first",
  not_a_fit: "Not a fit, consider rejecting",
};

/** Stand-in for the AI agent's decision. The real workflow asks Gemini. */
function pickStrategy(lead: Lead, tier: "hot" | "warm" | "cold"): { strategy: Strategy; reason: string } {
  const msg = lead.message.toLowerCase();
  if (/(backlink|seo services|guest post|crypto|test message|\btest\b)/.test(msg)) {
    return { strategy: "not_a_fit", reason: "The message reads like a sales pitch or a test rather than a project." };
  }
  if (tier === "hot" && lead.message.trim().length >= 40) {
    return { strategy: "propose_call", reason: "Clear request, a real budget and a near timeline, so a short call is the next step." };
  }
  return { strategy: "ask_questions", reason: "The request fits, but more detail is needed before suggesting an approach." };
}

function draftFor(strategy: Strategy, firstName: string, service: string): string {
  const about = service ? ` about ${service.toLowerCase()}` : "";
  if (strategy === "propose_call") {
    return `Hi ${firstName},\n\nThanks for getting in touch${about}. From your message, this sounds like a good fit for an automated workflow, so your team spends less time copying details by hand.\n\nCould you reply with two or three times that suit you for a short call this week?\n\nBest regards,\nAdimar Isip`;
  }
  if (strategy === "ask_questions") {
    return `Hi ${firstName},\n\nThanks for getting in touch${about}. Before I suggest an approach, could you tell me which tools you use today, how often the task happens, and when you would like it running?\n\nBest regards,\nAdimar Isip`;
  }
  return `Hi ${firstName},\n\nThanks for your message. I focus on automation and website projects, so I will pass on this one.\n\nBest regards,\nAdimar Isip`;
}

function scoreLead(raw: Lead): Result {
  const name = raw.name.trim().slice(0, 80);
  const email = raw.email.trim().toLowerCase();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { ok: false, reason: "Rejected with 422: a name and a valid email are required. Nothing was saved." };
  }
  const reasons = ["Base score: +20"];
  let score = 20;
  const b = budgetPoints[raw.budget] ?? 0;
  if (b) reasons.push(`Budget ${raw.budget}: +${b}`);
  score += b;
  const t = timelinePoints[raw.timeline] ?? 0;
  if (t) reasons.push(`Timeline "${raw.timeline}": +${t}`);
  score += t;
  if (raw.company.trim()) { score += 10; reasons.push("Company name given: +10"); }
  if (raw.message.trim().length >= 40) { score += 10; reasons.push("Detailed message (40+ characters): +10"); }
  if (raw.service) { score += 5; reasons.push("Service chosen: +5"); }
  const tier = score >= 70 ? "hot" : score >= 45 ? "warm" : "cold";
  return { ok: true, score, tier, reasons, firstName: name.split(/\s+/)[0] };
}

const tierStyle = { hot: "bg-accent text-accent-ink", warm: "bg-accent/15 text-accent-soft", cold: "bg-fg/10 text-muted" } as const;

export function LeadCaptureSim() {
  const ids = useId();
  const [lead, setLead] = useState<Lead>({
    name: "Maria Santos",
    email: "maria@example.com",
    company: "Santos Bakery",
    service: "Workflow automation",
    budget: "$1,000-$5,000",
    timeline: "As soon as possible",
    message: "We take orders by phone and copy them into a spreadsheet by hand. Can this be automated?",
  });
  const [result, setResult] = useState<Result | null>(null);
  const [runKey, setRunKey] = useState(0);
  const [decision, setDecision] = useState<"send" | "rewrite" | "reject" | null>(null);
  const set = <K extends keyof Lead>(k: K, v: Lead[K]) => setLead((p) => ({ ...p, [k]: v }));

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(scoreLead(lead));
    setDecision(null);
    setRunKey((k) => k + 1);
  };

  return (
    <div className="rounded-2xl border border-line bg-navy-900 p-5 sm:p-6">
      <p className="text-sm text-muted">
        <span className="font-medium text-fg">Simulation.</span> Uses the same scoring rules as the workflow. A few
        simple rules stand in for the Gemini agent here. Nothing is saved or sent.
      </p>

      <form onSubmit={run} className="mt-5 grid gap-3 sm:grid-cols-2">
        <Field id={`${ids}-name`} label="Name">
          <input id={`${ids}-name`} value={lead.name} maxLength={80} onChange={(e) => set("name", e.target.value)} className={inputCls} />
        </Field>
        <Field id={`${ids}-email`} label="Email">
          <input id={`${ids}-email`} value={lead.email} maxLength={120} onChange={(e) => set("email", e.target.value)} className={inputCls} />
        </Field>
        <Field id={`${ids}-company`} label="Company (optional)">
          <input id={`${ids}-company`} value={lead.company} maxLength={120} onChange={(e) => set("company", e.target.value)} className={inputCls} />
        </Field>
        <Field id={`${ids}-service`} label="Service">
          <select id={`${ids}-service`} value={lead.service} onChange={(e) => set("service", e.target.value)} className={inputCls}>
            {services.map((s) => (
              <option key={s} value={s}>{s || "Not sure"}</option>
            ))}
          </select>
        </Field>
        <Field id={`${ids}-budget`} label="Budget">
          <select id={`${ids}-budget`} value={lead.budget} onChange={(e) => set("budget", e.target.value)} className={inputCls}>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
        <Field id={`${ids}-timeline`} label="Timeline">
          <select id={`${ids}-timeline`} value={lead.timeline} onChange={(e) => set("timeline", e.target.value)} className={inputCls}>
            {timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id={`${ids}-msg`} label="Message">
            <textarea id={`${ids}-msg`} rows={3} value={lead.message} maxLength={1000} onChange={(e) => set("message", e.target.value)} className={`${inputCls} resize-y`} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className="rounded-lg bg-accent px-5 py-2.5 text-[0.95rem] font-medium text-accent-ink hover:bg-accent-soft">
            Submit the lead
          </button>
        </div>
      </form>

      <div aria-live="polite" className="mt-6">
        {result === null ? (
          <p className="text-sm text-subtle">Try a bigger budget, a vague message, a sales pitch, or an invalid email, then submit.</p>
        ) : !result.ok ? (
          <ol key={runKey}>
            <Step i={0} kind="output" title="Lead rejected">
              <p className="mt-1 text-sm text-muted">{result.reason}</p>
            </Step>
          </ol>
        ) : (
          <ol key={runKey} className="space-y-3">
            <Step i={0} kind="logic" title="Scored">
              <div className="mt-3 flex items-baseline justify-between">
                <span className={`rounded-md px-2 py-0.5 text-sm font-medium capitalize ${tierStyle[result.tier]}`}>{result.tier}</span>
                <span className="font-display text-2xl font-medium">
                  {result.score}
                  <span className="text-base text-muted">/100</span>
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-fg/10" role="img" aria-label={`Lead score ${result.score} out of 100`}>
                <div className="h-full rounded-full bg-accent" style={{ width: `${result.score}%` }} />
              </div>
              <ul className="mt-2 text-xs text-subtle">
                {result.reasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </Step>
            <Step i={1} kind="app" title="Saved to the CRM table and the Google Sheet">
              <p className="mt-1 text-sm text-muted">Stage: new. Sheet status: Awaiting review.</p>
            </Step>
            <AiAndReview key={runKey} lead={lead} result={result} decision={decision} onDecide={setDecision} />
          </ol>
        )}
      </div>
    </div>
  );
}

function AiAndReview({
  lead,
  result,
  decision,
  onDecide,
}: {
  lead: Lead;
  result: Extract<Result, { ok: true }>;
  decision: "send" | "rewrite" | "reject" | null;
  onDecide: (d: "send" | "rewrite" | "reject") => void;
}) {
  const { strategy, reason } = pickStrategy(lead, result.tier);
  const draft = draftFor(strategy, result.firstName, lead.service);
  const outcome = {
    send: "Sent through Gmail. The lead is marked contacted and the sheet says Replied.",
    rewrite: "In the real workflow, Gemini rewrites the draft from your instruction and sends version 2 back to Telegram. That step needs the AI, so it is not simulated here.",
    reject: "Nothing was sent. The lead is marked closed and the sheet says Rejected.",
  } as const;
  return (
    <>
      <Step i={2} kind="ai" title="AI agent picks a strategy">
        <p className="mt-1 text-sm font-medium">{strategyLabel[strategy]}</p>
        <p className="mt-1 text-sm text-muted">{reason}</p>
      </Step>
      <Step i={3} kind="human" title="Draft sent to Telegram for review">
        <div className="mt-3 whitespace-pre-line rounded-xl border border-line-strong bg-panel-900 p-4 text-sm leading-relaxed">{draft}</div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Review decision">
          {(
            [
              ["send", "Send this reply"],
              ["rewrite", "Rewrite with AI"],
              ["reject", "Reject"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => onDecide(value)}
              aria-pressed={decision === value}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${
                decision === value ? "border-accent bg-accent text-accent-ink" : "border-line-strong text-fg hover:border-accent"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted" aria-live="polite">
          {decision ? outcome[decision] : "Nothing reaches the visitor until you choose Send."}
        </p>
      </Step>
    </>
  );
}

const inputCls =
  "w-full rounded-lg border border-field bg-navy-950 px-3 py-2 text-[0.95rem] text-fg placeholder:text-subtle focus:border-accent focus:outline-none";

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

function Step({ i, kind, title, children }: { i: number; kind: "logic" | "app" | "human" | "output" | "trigger" | "ai"; title: string; children: React.ReactNode }) {
  return (
    <li className="sim-step flex gap-3 rounded-xl border border-line bg-panel-800 p-4" style={{ ["--i" as string]: i }}>
      <FlowIcon kind={kind} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="font-medium">{title}</p>
        {children}
      </div>
    </li>
  );
}

"use client";

import { useId, useState } from "react";
import { FlowIcon } from "@/components/FlowIcon";

/**
 * Browser-only simulation of the "Lead capture and follow-up" workflow.
 * scoreLead() uses the same rules as the workflow's "Score Lead" and "Assign Tier" nodes.
 * Nothing leaves the page.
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
  | { ok: true; score: number; tier: "hot" | "warm" | "cold"; reasons: string[]; firstName: string; due: string };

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
  const due = new Date(Date.now() + 2 * 86400000).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
  return { ok: true, score, tier, reasons, firstName: name.split(/\s+/)[0], due };
}

const tierStyle = { hot: "bg-accent text-navy-950", warm: "bg-accent/15 text-accent-soft", cold: "bg-white/10 text-muted" } as const;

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
  const set = <K extends keyof Lead>(k: K, v: Lead[K]) => setLead((p) => ({ ...p, [k]: v }));

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(scoreLead(lead));
    setRunKey((k) => k + 1);
  };

  return (
    <div className="rounded-2xl border border-line bg-navy-900 p-5 sm:p-6">
      <p className="text-sm text-muted">
        <span className="font-semibold text-fg">Simulation.</span> Uses the same scoring rules as the workflow. Nothing
        is saved or sent.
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
          <button type="submit" className="rounded-lg bg-accent px-5 py-2.5 text-[0.95rem] font-semibold text-navy-950 hover:bg-accent-soft">
            Submit the lead
          </button>
        </div>
      </form>

      <div aria-live="polite" className="mt-6">
        {result === null ? (
          <p className="text-sm text-subtle">Try a bigger budget, a vague message, or an invalid email, then submit.</p>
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
                <span className={`rounded-md px-2 py-0.5 text-sm font-semibold capitalize ${tierStyle[result.tier]}`}>{result.tier}</span>
                <span className="font-display text-2xl font-semibold">
                  {result.score}
                  <span className="text-base text-muted">/100</span>
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`Lead score ${result.score} out of 100`}>
                <div className="h-full rounded-full bg-accent" style={{ width: `${result.score}%` }} />
              </div>
              <ul className="mt-2 text-xs text-subtle">
                {result.reasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </Step>
            <Step i={1} kind="app" title="Saved to the CRM table">
              <p className="mt-1 text-sm text-muted">Stage: new · Follow-up due {result.due}</p>
            </Step>
            <Step i={2} kind="app" title="Alert sent to me">
              <p className="mt-1 text-sm font-medium">
                [{result.tier.toUpperCase()} · {result.score}/100] New lead: {lead.name.trim()}
              </p>
            </Step>
            <Step i={3} kind="human" title="Welcome email saved as a draft">
              <div className="mt-3 rounded-xl border border-line-strong bg-panel-900 p-4 text-sm leading-relaxed">
                <p>Hi {result.firstName},</p>
                <p className="mt-2">
                  Thank you for getting in touch{lead.service ? ` about ${lead.service.toLowerCase()}` : ""}. I have read your message and
                  will reply with a few questions and a suggested approach.
                </p>
                <p className="mt-2">
                  {result.tier === "hot"
                    ? "If it helps, you can reply with two or three times that suit you for a short call this week."
                    : "If you have any examples of the task you want to automate, feel free to send them over."}
                </p>
                <p className="mt-2">Best regards,<br />Adimar Isip</p>
              </div>
            </Step>
            <Step i={4} kind="trigger" title="Reminder if nobody replies">
              <p className="mt-1 text-sm text-muted">If this lead is still marked new on {result.due}, the 09:00 check emails me once.</p>
            </Step>
          </ol>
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

function Step({ i, kind, title, children }: { i: number; kind: "logic" | "app" | "human" | "output" | "trigger"; title: string; children: React.ReactNode }) {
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

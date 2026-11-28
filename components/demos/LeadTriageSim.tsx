"use client";

import { useId, useState } from "react";
import { FlowIcon } from "@/components/FlowIcon";

/**
 * Browser-only simulation of the AI lead triage workflow.
 * scoreWithRules() is the same logic as the workflow's "fall back to rules" step,
 * which runs when the Gemini step is unavailable. Nothing leaves the page.
 */

const properties = [
  "General inquiry",
  "Sky Residences Penthouse",
  "Rockwell Designer Loft",
  "Vista Residences 2-Bedroom",
  "BF Homes Family House",
  "BGC High Street Retail Space",
  "Sucat Logistics Warehouse",
];

interface Inputs {
  name: string;
  phone: string;
  type: "inquiry" | "viewing_request";
  property: string;
  preferredDate: string;
  message: string;
}

interface Triage {
  intent: string;
  urgency: "hot" | "warm" | "cold";
  score: number;
  summary: string;
  reply: string;
  reasons: string[];
}

function scoreWithRules(f: Inputs): Triage {
  const propertyTitle = f.property === "General inquiry" ? "" : f.property;
  const text = ((f.message || "") + " " + (f.type || "")).toLowerCase();
  const has = (...words: string[]) => words.some((w) => text.includes(w));

  let intent = f.type === "viewing_request" ? "viewing_request" : "general";
  if (has("price", "how much", "magkano", "discount", "negotiat")) intent = "price_question";
  if (has("loan", "financing", "mortgage", "pag-ibig", "down payment", "installment")) intent = "financing_question";
  if (has("available", "still for sale", "availability")) intent = "availability_question";
  if (has("viagra", "casino", "crypto", "seo service", "http://", "https://")) intent = "spam";

  const reasons: string[] = ["Base score: 30"];
  let score = 30;
  if (f.type === "viewing_request") { score += 30; reasons.push("Viewing request: +30"); }
  if (f.preferredDate) { score += 10; reasons.push("Preferred date given: +10"); }
  if (f.phone.trim()) { score += 10; reasons.push("Phone number given: +10"); }
  if (propertyTitle) { score += 10; reasons.push("Specific property chosen: +10"); }
  if (intent === "spam") { score = 5; reasons.splice(0, reasons.length, "Spam signals found: score set to 5"); }
  const urgency = intent === "spam" ? "cold" : score >= 70 ? "hot" : score >= 50 ? "warm" : "cold";

  const name = f.name.trim() || "Visitor";
  const about = propertyTitle ? " about " + propertyTitle : "";
  return {
    intent,
    urgency,
    score,
    summary: name + " sent a " + String(f.type).replace("_", " ") + about + ".",
    reply: "Hi " + name + ", thank you for your interest" + about + ". I will confirm the next steps by email shortly.",
    reasons,
  };
}

const urgencyStyle: Record<Triage["urgency"], string> = {
  hot: "bg-accent text-navy-950",
  warm: "bg-accent/15 text-accent-soft",
  cold: "bg-white/10 text-muted",
};

export function LeadTriageSim() {
  const ids = useId();
  const [f, setF] = useState<Inputs>({
    name: "Ana Cruz",
    phone: "",
    type: "viewing_request",
    property: "Rockwell Designer Loft",
    preferredDate: "",
    message: "Hi! Is this unit still available? I'd like to see it this weekend.",
  });
  const [result, setResult] = useState<Triage | null>(null);
  const [runKey, setRunKey] = useState(0);
  const set = <K extends keyof Inputs>(k: K, v: Inputs[K]) => setF((prev) => ({ ...prev, [k]: v }));

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(scoreWithRules({ ...f, name: f.name.slice(0, 60), message: f.message.slice(0, 1000) }));
    setRunKey((k) => k + 1);
  };

  return (
    <div className="rounded-2xl border border-line bg-navy-900 p-5 sm:p-6">
      <p className="text-sm text-muted">
        <span className="font-semibold text-fg">Simulation.</span> Uses the same scoring rules as the workflow&apos;s
        fallback step. The real workflow asks Gemini first. Nothing is sent anywhere.
      </p>

      <form onSubmit={run} className="mt-5 grid gap-3 sm:grid-cols-2">
        <Field id={`${ids}-name`} label="Name">
          <input id={`${ids}-name`} value={f.name} maxLength={60} onChange={(e) => set("name", e.target.value)} className={inputCls} />
        </Field>
        <Field id={`${ids}-phone`} label="Phone (optional)">
          <input id={`${ids}-phone`} value={f.phone} maxLength={20} inputMode="tel" placeholder="+63 917 000 0000" onChange={(e) => set("phone", e.target.value)} className={inputCls} />
        </Field>
        <Field id={`${ids}-type`} label="Inquiry type">
          <select id={`${ids}-type`} value={f.type} onChange={(e) => set("type", e.target.value as Inputs["type"])} className={inputCls}>
            <option value="inquiry">General inquiry</option>
            <option value="viewing_request">Viewing request</option>
          </select>
        </Field>
        <Field id={`${ids}-property`} label="Property">
          <select id={`${ids}-property`} value={f.property} onChange={(e) => set("property", e.target.value)} className={inputCls}>
            {properties.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </Field>
        <Field id={`${ids}-date`} label="Preferred viewing date (optional)">
          <input id={`${ids}-date`} type="date" value={f.preferredDate} onChange={(e) => set("preferredDate", e.target.value)} className={inputCls} />
        </Field>
        <div className="sm:col-span-2">
          <Field id={`${ids}-msg`} label="Message">
            <textarea id={`${ids}-msg`} rows={3} value={f.message} maxLength={1000} onChange={(e) => set("message", e.target.value)} className={`${inputCls} resize-y`} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className="rounded-lg bg-accent px-5 py-2.5 text-[0.95rem] font-semibold text-navy-950 hover:bg-accent-soft">
            Score this lead
          </button>
        </div>
      </form>

      <div aria-live="polite" className="mt-6">
        {result ? (
          <ol key={runKey} className="space-y-3">
            <Step i={0} kind="logic" title="Triage result">
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className={`rounded-md px-2 py-0.5 text-sm font-semibold capitalize ${urgencyStyle[result.urgency]}`}>{result.urgency}</span>
                <span className="text-sm text-muted">Intent: {result.intent.replace(/_/g, " ")}</span>
              </div>
              <div className="mt-3">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-muted">Lead score</span>
                  <span className="font-display text-2xl font-semibold">{result.score}<span className="text-base text-muted">/100</span></span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`Lead score ${result.score} out of 100`}>
                  <div className="h-full rounded-full bg-accent" style={{ width: `${result.score}%` }} />
                </div>
                <ul className="mt-2 text-xs text-subtle">
                  {result.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </Step>
            <Step i={1} kind="app" title="Row added to this month's Google Sheet tab">
              <p className="mt-1 text-sm text-muted">{result.summary}</p>
            </Step>
            {result.intent === "spam" ? (
              <Step i={2} kind="output" title="Marked as spam, nobody notified">
                <p className="mt-1 text-sm text-muted">The inquiry stays in the log for reference.</p>
              </Step>
            ) : (
              <Step i={2} kind="app" title="Email to the advisor">
                <div className="mt-3 rounded-xl border border-line-strong bg-panel-900 p-4 text-sm">
                  <p className="font-semibold">
                    [{result.urgency.toUpperCase()} · {result.score}/100] {f.name.trim() || "Visitor"} · {f.property}
                  </p>
                  <p className="mt-3 text-muted">Suggested reply (edit before sending)</p>
                  <p className="mt-1">{result.reply}</p>
                </div>
              </Step>
            )}
          </ol>
        ) : (
          <p className="text-sm text-subtle">Change the details, then press “Score this lead”. Try adding a phone number or a link.</p>
        )}
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-line-strong bg-navy-950 px-3 py-2 text-[0.95rem] text-fg placeholder:text-subtle focus:border-accent focus:outline-none [color-scheme:dark]";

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

function Step({ i, kind, title, children }: { i: number; kind: "logic" | "app" | "output"; title: string; children: React.ReactNode }) {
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

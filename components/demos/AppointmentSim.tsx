"use client";

import { useId, useState } from "react";
import { FlowIcon } from "@/components/FlowIcon";

/**
 * Browser-only simulation of the "Appointment reminders" workflow.
 * The timing follows the workflow: a check every 15 minutes sends the 24-hour reminder to bookings
 * 1 to 24 hours away, and the 1-hour reminder to bookings starting within the hour, each once.
 * Nothing leaves the page.
 */

const HOUR = 3600000;
const CHECK = 15 * 60000;

function nextCheckAfter(t: number) {
  return Math.ceil(t / CHECK) * CHECK;
}

function toLocalInput(d: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const fmt = (t: number) =>
  new Date(t).toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

interface Plan {
  start: number;
  first: string;
  events: { at: string; title: string; detail: string; kind: "app" | "output" }[];
}

function plan(name: string, service: string, startInput: string, now: number): Plan | string {
  const start = new Date(startInput).getTime();
  if (!name.trim()) return "Rejected with 422: a name is required. Nothing was saved.";
  if (Number.isNaN(start) || start <= now) return "Rejected with 422: the start time must be in the future. Nothing was saved.";

  const first = name.trim().split(/\s+/)[0];
  const events: Plan["events"] = [
    { at: "Right away", title: "Confirmation email", detail: `Hi ${first}, your ${service.toLowerCase()} is confirmed for ${fmt(start)}.`, kind: "app" },
  ];
  const until = start - now;
  if (until > HOUR) {
    const at24 = until <= 24 * HOUR ? nextCheckAfter(now) : nextCheckAfter(start - 24 * HOUR);
    events.push({
      at: until <= 24 * HOUR ? `Next check, ${fmt(at24)}` : fmt(at24),
      title: "24-hour reminder",
      detail: `A friendly reminder of your ${service.toLowerCase()} on ${fmt(start)}.`,
      kind: "app",
    });
    const at1 = nextCheckAfter(start - HOUR);
    events.push({ at: fmt(at1), title: "1-hour reminder", detail: "See you in an hour. Running late? Just reply to this email.", kind: "app" });
  } else {
    events.push({ at: "Skipped", title: "24-hour reminder", detail: "Booked less than an hour ahead, so only the 1-hour reminder is sent.", kind: "output" });
    events.push({ at: `Next check, ${fmt(nextCheckAfter(now))}`, title: "1-hour reminder", detail: "See you soon. Running late? Just reply to this email.", kind: "app" });
  }
  return { start, first, events };
}

export function AppointmentSim() {
  const ids = useId();
  const [name, setName] = useState("Ana Reyes");
  const [service, setService] = useState("Haircut and colour");
  const [start, setStart] = useState(() => toLocalInput(new Date(Date.now() + 2 * 86400000 + 3 * HOUR)));
  const [result, setResult] = useState<Plan | string | null>(null);
  const [runKey, setRunKey] = useState(0);

  const quick = (hours: number) => setStart(toLocalInput(new Date(Date.now() + hours * HOUR)));

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(plan(name.slice(0, 80), service, start, Date.now()));
    setRunKey((k) => k + 1);
  };

  return (
    <div className="rounded-2xl border border-line bg-navy-900 p-5 sm:p-6">
      <p className="text-sm text-muted">
        <span className="font-semibold text-fg">Simulation.</span> Shows what the workflow would send and when, using its
        15-minute check. Nothing is saved or sent.
      </p>

      <form onSubmit={run} className="mt-5 grid gap-3 sm:grid-cols-2">
        <Field id={`${ids}-name`} label="Customer name">
          <input id={`${ids}-name`} value={name} maxLength={80} onChange={(e) => setName(e.target.value)} className={inputCls} />
        </Field>
        <Field id={`${ids}-service`} label="Service">
          <select id={`${ids}-service`} value={service} onChange={(e) => setService(e.target.value)} className={inputCls}>
            <option>Haircut and colour</option>
            <option>Dental check-up</option>
            <option>Consultation</option>
            <option>Massage</option>
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id={`${ids}-start`} label="Appointment time">
            <input id={`${ids}-start`} type="datetime-local" value={start} onChange={(e) => setStart(e.target.value)} className={`${inputCls} [color-scheme:dark]`} />
          </Field>
          <div className="mt-2 flex flex-wrap gap-2 text-sm">
            <span className="text-subtle">Try:</span>
            {[
              { label: "In 3 days", h: 72 },
              { label: "In 5 hours", h: 5 },
              { label: "In 40 minutes", h: 40 / 60 },
              { label: "Yesterday", h: -24 },
            ].map((q) => (
              <button key={q.label} type="button" onClick={() => quick(q.h)} className="rounded-md border border-line-strong px-2.5 py-1 text-muted hover:text-fg">
                {q.label}
              </button>
            ))}
          </div>
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className="rounded-lg bg-accent px-5 py-2.5 text-[0.95rem] font-semibold text-navy-950 hover:bg-accent-soft">
            Book the appointment
          </button>
        </div>
      </form>

      <div aria-live="polite" className="mt-6">
        {result === null ? (
          <p className="text-sm text-subtle">Pick a time, then book it to see the confirmation and reminder schedule.</p>
        ) : typeof result === "string" ? (
          <ol key={runKey}>
            <Step i={0} kind="output" title="Booking rejected" at="">
              <p className="mt-1 text-sm text-muted">{result}</p>
            </Step>
          </ol>
        ) : (
          <ol key={runKey} className="space-y-3">
            <Step i={0} kind="logic" title="Saved to the bookings table" at="Right away">
              <p className="mt-1 text-sm text-muted">Status: booked · {fmt(result.start)}</p>
            </Step>
            {result.events.map((ev, i) => (
              <Step key={ev.title} i={i + 1} kind={ev.kind} title={ev.title} at={ev.at}>
                <p className="mt-1 text-sm text-muted">{ev.detail}</p>
              </Step>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-line-strong bg-navy-950 px-3 py-2 text-[0.95rem] text-fg focus:border-accent focus:outline-none";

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

function Step({ i, kind, title, at, children }: { i: number; kind: "logic" | "app" | "output"; title: string; at: string; children: React.ReactNode }) {
  return (
    <li className="sim-step flex gap-3 rounded-xl border border-line bg-panel-800 p-4" style={{ ["--i" as string]: i }}>
      <FlowIcon kind={kind} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <p className="font-semibold">{title}</p>
          {at ? <p className="text-xs text-accent-soft">{at}</p> : null}
        </div>
        {children}
      </div>
    </li>
  );
}

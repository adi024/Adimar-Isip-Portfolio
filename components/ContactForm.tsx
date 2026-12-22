"use client";

import { useEffect, useRef, useState } from "react";
import { budgets, projectTypes, timelines, validateContact, type ContactErrors, type ProjectType } from "@/lib/contact";
import { siteConfig } from "@/lib/site-config";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string }
  | { kind: "fallback" };

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", company: "", projectType: "", budget: "", timeline: "", message: "", hpCheck: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const startedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    // Project pages link here with the matching project type, so it is already chosen.
    const type = new URLSearchParams(window.location.search).get("type");
    if (projectTypes.includes(type as ProjectType)) setValues((v) => (v.projectType ? v : { ...v, projectType: type! }));
  }, []);

  useEffect(() => {
    if (state.kind === "sent" || state.kind === "error" || state.kind === "fallback") statusRef.current?.focus();
  }, [state.kind]);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k as keyof ContactErrors]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const mailto = () => {
    const body = `Name: ${values.name}\nProject type: ${values.projectType}\n\n${values.message}`;
    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Project inquiry: ${values.projectType || "General"}`)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // Time spent on the form, measured on this device only, so a wrong device clock does not matter.
        body: JSON.stringify({ ...values, fillMs: Date.now() - startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ContactErrors };
      if (res.ok && data.ok) {
        setState({ kind: "sent" });
        setValues({ name: "", email: "", company: "", projectType: "", budget: "", timeline: "", message: "", hpCheck: "" });
        return;
      }
      if (data.error === "not_configured") return setState({ kind: "fallback" });
      if (data.error === "validation" && data.errors) {
        setErrors(data.errors);
        return setState({ kind: "idle" });
      }
      if (data.error === "rate_limited") {
        return setState({ kind: "error", message: "Too many messages from this connection. Wait a few minutes, or email me directly." });
      }
      setState({ kind: "error", message: "Your message wasn't sent because of a server problem. Try again, or email me directly." });
    } catch {
      setState({ kind: "error", message: "Your message wasn't sent: check your internet connection and try again." });
    }
  };

  if (state.kind === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[var(--radius-card)] border border-accent/50 bg-accent/10 p-6">
        <p className="text-lg font-medium">Message sent</p>
        <p className="mt-2 text-muted">Thanks for getting in touch. I&apos;ll reply to the email address you gave.</p>
        <button type="button" onClick={() => setState({ kind: "idle" })} className="mt-4 text-sm font-medium text-accent-soft underline-offset-4 hover:underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate data-glow className="space-y-4 rounded-[var(--radius-card)] border border-line bg-panel-900 p-5 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="contact-name" label="Name" error={errors.name}>
          <input id="contact-name" name="name" autoComplete="name" value={values.name} onChange={set("name")} maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} className={inputCls} />
        </Field>
        <Field id="contact-email" label="Email" error={errors.email}>
          <input id="contact-email" name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} maxLength={120} aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} className={inputCls} />
        </Field>
      </div>
      <Field id="contact-company" label="Company (optional)">
        <input id="contact-company" name="company" autoComplete="organization" value={values.company} onChange={set("company")} maxLength={120} className={inputCls} />
      </Field>
      <Field id="contact-projectType" label="Project type" error={errors.projectType}>
        <select id="contact-projectType" name="projectType" value={values.projectType} onChange={set("projectType")} aria-invalid={!!errors.projectType} aria-describedby={errors.projectType ? "contact-projectType-error" : undefined} className={inputCls}>
          <option value="" disabled>
            Choose one
          </option>
          {projectTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="contact-budget" label="Budget (optional)">
          <select id="contact-budget" name="budget" value={values.budget} onChange={set("budget")} className={inputCls}>
            <option value="">Prefer not to say</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
        <Field id="contact-timeline" label="Timeline (optional)">
          <select id="contact-timeline" name="timeline" value={values.timeline} onChange={set("timeline")} className={inputCls}>
            <option value="">Not decided</option>
            {timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="contact-message" label="Message" error={errors.message} hint="What takes up your team's time today, and what would you like to happen instead?">
        <textarea id="contact-message" name="message" rows={5} value={values.message} onChange={set("message")} maxLength={3000} aria-invalid={!!errors.message} aria-describedby={`contact-message-hint${errors.message ? " contact-message-error" : ""}`} className={`${inputCls} resize-y`} />
      </Field>

      {/* Honeypot: hidden from people and screen readers. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-hp-check">Leave this field empty</label>
        <input id="contact-hp-check" name="hp_check_7f3" type="text" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-form-type="other" value={values.hpCheck} onChange={set("hpCheck")} />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" disabled={state.kind === "sending"} className="min-h-11 rounded-full bg-accent px-6 py-2.5 text-[0.95rem] font-medium text-accent-ink transition-colors duration-[var(--dur-short)] hover:bg-accent-hi disabled:cursor-wait disabled:opacity-70">
          {state.kind === "sending" ? "Sending message..." : "Send message"}
        </button>
      </div>

      {state.kind === "error" ? (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-xl border border-error/40 bg-error/10 p-4 text-sm">
          <p>{state.message}</p>
          <a href={mailto()} className="mt-2 inline-block font-medium text-accent-soft underline-offset-4 hover:underline">
            Email {siteConfig.email}
          </a>
        </div>
      ) : null}
      {state.kind === "fallback" ? (
        <div ref={statusRef} tabIndex={-1} role="status" className="rounded-xl border border-line-strong bg-panel-800 p-4 text-sm">
          <p>The form isn&apos;t connected to my inbox yet, so nothing was sent. Your message is ready to go by email instead.</p>
          <a href={mailto()} className="mt-3 inline-flex rounded-full bg-accent px-4 py-2 font-medium text-accent-ink hover:bg-accent-hi">
            Open it in your email app
          </a>
        </div>
      ) : null}
    </form>
  );
}

const inputCls =
  "w-full rounded-lg border border-field bg-navy-950 px-3.5 py-2.5 text-fg placeholder:text-subtle focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-accent aria-[invalid=true]:border-error";

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="-mt-0.5 mb-2 text-sm text-subtle">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

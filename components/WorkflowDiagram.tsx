import { ArrowDown, ArrowRight, Bot, UserCheck } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { StepKind, WorkflowStep } from "@/data/projects";

const kindStyles: Record<StepKind, { label: string; border: string; chip: string }> = {
  trigger: { label: "Trigger", border: "border-accent/40", chip: "bg-accent/15 text-accent" },
  process: { label: "Process data", border: "border-sky-400/35", chip: "bg-sky-400/15 text-sky-300" },
  ai: { label: "AI step", border: "border-violet/45", chip: "bg-violet/15 text-violet" },
  decision: { label: "Logic check", border: "border-line-strong", chip: "bg-fg/10 text-fg" },
  action: { label: "Action", border: "border-teal/40", chip: "bg-teal/15 text-teal" },
  human: { label: "Human review", border: "border-amber/55", chip: "bg-amber/15 text-amber" },
};

export function WorkflowDiagram({ steps, label }: { steps: WorkflowStep[]; label: string }) {
  return (
    <div>
      <ol aria-label={label} className="flex flex-col lg:flex-row lg:items-stretch">
        {steps.map((step, index) => {
          const kind = kindStyles[step.kind];
          const isHuman = step.control === "human";
          return (
            <li key={step.id} className="flex flex-col lg:min-w-0 lg:flex-1 lg:flex-row lg:items-stretch">
              <div
                className={`flex-1 rounded-xl border bg-ink-800/80 p-4 lg:min-w-0 ${kind.border} ${
                  isHuman ? "border-dashed" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${kind.chip}`}>
                    <Icon name={step.icon} className="size-4" />
                  </span>
                  <span className="text-xs font-medium text-muted">{kind.label}</span>
                </div>
                <p className="mt-3 text-sm font-semibold leading-snug">{step.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{step.detail}</p>
                <p
                  className={`mt-3 inline-flex items-center gap-1.5 text-xs ${
                    isHuman ? "text-amber" : "text-muted"
                  }`}
                >
                  {isHuman ? (
                    <UserCheck className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Bot className="size-3.5" aria-hidden="true" />
                  )}
                  {isHuman ? "Needs human approval" : "Automated"}
                </p>
              </div>
              {index < steps.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center py-1.5 text-line-strong lg:w-7 lg:px-0 lg:py-0"
                >
                  <ArrowDown className="size-4 lg:hidden" />
                  <ArrowRight className="hidden size-4 lg:block" />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
      <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="h-3 w-5 rounded-sm border border-line-strong" />
          Automated step
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="h-3 w-5 rounded-sm border border-dashed border-amber/60" />
          Step that needs a person
        </span>
      </p>
    </div>
  );
}

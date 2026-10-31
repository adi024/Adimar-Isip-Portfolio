import Image from "next/image";
import { ExternalLink, Hammer, Info, CircleCheck, UserCheck, Bot, X } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { WorkflowDiagram } from "@/components/WorkflowDiagram";
import { statusMeta, statusOrder, type Project, type ProjectStatus } from "@/data/projects";

const bannerStyle: Record<ProjectStatus, string> = {
  "planned-demo": "border-amber/30 bg-amber/5 text-amber",
  "in-development": "border-accent/30 bg-accent/5 text-accent",
  "completed-demo": "border-teal/30 bg-teal/5 text-teal",
};

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h4 className="text-sm font-semibold tracking-tight text-fg">{children}</h4>;
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const meta = statusMeta[project.status];
  const built = project.status === "completed-demo";
  const evidence = project.evidence;
  const hasEvidence = Boolean(
    evidence &&
      (evidence.demoUrl ||
        evidence.notesUrl ||
        evidence.repoUrl ||
        evidence.screenshot ||
        evidence.implementationNotes?.length),
  );
  const currentIndex = statusOrder.indexOf(project.status);

  return (
    <article className="panel-in rounded-3xl border border-line-strong bg-ink-900/80 p-6 sm:p-10">
      <header className="flex items-start justify-between gap-4">
        <div>
          <StatusBadge status={project.status} />
          <h3
            id="project-detail-title"
            className="mt-3 text-balance text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {project.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-line-strong px-3 py-2 text-sm text-muted transition hover:bg-ink-800 hover:text-fg"
        >
          <X className="size-4" aria-hidden="true" />
          Close<span className="sr-only"> project details</span>
        </button>
      </header>

      <p className={`mt-6 flex gap-3 rounded-xl border p-4 text-sm leading-relaxed ${bannerStyle[project.status]}`}>
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-semibold">{meta.label}.</strong> {meta.statement}
        </span>
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <SubHeading>Business problem</SubHeading>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.problem}</p>
        </div>
        <div>
          <SubHeading>{built ? "Solution" : "Proposed solution"}</SubHeading>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.solution}</p>
        </div>
      </div>

      <div className="mt-10">
        <SubHeading>{built ? "Workflow diagram" : "Proposed workflow diagram"}</SubHeading>
        <div className="mt-4 rounded-2xl border border-line bg-ink-950/60 p-4 sm:p-6">
          <WorkflowDiagram steps={project.steps} label={`${project.title} workflow steps`} />
        </div>
      </div>

      <div className="mt-10">
        <SubHeading>Tools involved</SubHeading>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <li key={tool} className="rounded-lg border border-line bg-ink-800/70 px-3 py-1.5 text-sm">
              {tool}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-line bg-ink-800/40 p-5">
          <SubHeading>Trigger</SubHeading>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.breakdown.trigger}</p>
        </div>
        <div className="rounded-2xl border border-line bg-ink-800/40 p-5">
          <SubHeading>Processing steps</SubHeading>
          <BulletList items={project.breakdown.processing} />
        </div>
        <div className="rounded-2xl border border-line bg-ink-800/40 p-5">
          <SubHeading>Outputs</SubHeading>
          <BulletList items={project.breakdown.outputs} />
        </div>
      </div>

      {project.oversight ? (
        <div className="mt-10">
          <SubHeading>What is automated and what needs a person</SubHeading>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-ink-800/40 p-5">
              <p className="flex items-center gap-2 text-sm font-medium">
                <Bot className="size-4 text-accent" aria-hidden="true" />
                Automated
              </p>
              <BulletList items={project.oversight.automated} />
            </div>
            <div className="rounded-2xl border border-dashed border-amber/50 bg-amber/5 p-5">
              <p className="flex items-center gap-2 text-sm font-medium">
                <UserCheck className="size-4 text-amber" aria-hidden="true" />
                Needs human approval
              </p>
              <BulletList items={project.oversight.human} />
            </div>
          </div>
        </div>
      ) : null}

      {project.safeguards ? (
        <div className="mt-10">
          <SubHeading>Safeguards</SubHeading>
          <BulletList items={project.safeguards} />
        </div>
      ) : null}

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <SubHeading>Error-handling considerations</SubHeading>
          <BulletList items={project.errorHandling} />
        </div>
        <div>
          <SubHeading>{built ? "What I learned" : "What I'm aiming to learn"}</SubHeading>
          <BulletList items={project.learningGoals} />
        </div>
      </div>

      <div className="mt-10 border-t border-line pt-8">
        <SubHeading>Project status</SubHeading>
        <ol className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-6">
          {statusOrder.map((status, index) => {
            const state = index < currentIndex ? "done" : index === currentIndex ? "current" : "next";
            return (
              <li
                key={status}
                aria-current={state === "current" ? "step" : undefined}
                className={`flex items-center gap-2 text-sm ${
                  state === "next" ? "text-muted/70" : state === "current" ? "text-fg" : "text-muted"
                }`}
              >
                {state === "done" ? (
                  <CircleCheck className="size-4 text-teal" aria-hidden="true" />
                ) : state === "current" ? (
                  <Hammer className="size-4 text-accent" aria-hidden="true" />
                ) : (
                  <span aria-hidden="true" className="size-4 rounded-full border border-line-strong" />
                )}
                {statusMeta[status].label}
                {state === "current" ? <span className="sr-only"> (current status)</span> : null}
              </li>
            );
          })}
        </ol>

        {hasEvidence && evidence ? (
          <div className="mt-6 space-y-5">
            {evidence.screenshot ? (
              <Image
                src={evidence.screenshot.src}
                alt={evidence.screenshot.alt}
                width={evidence.screenshot.width}
                height={evidence.screenshot.height}
                className="h-auto w-full rounded-xl border border-line"
              />
            ) : null}
            {evidence.implementationNotes?.length ? (
              <div>
                <SubHeading>Implementation notes</SubHeading>
                <BulletList items={evidence.implementationNotes} />
              </div>
            ) : null}
            <ul className="flex flex-wrap gap-3">
              {(
                [
                  ["Demo", evidence.demoUrl],
                  ["Notes", evidence.notesUrl],
                  ["Repository", evidence.repoUrl],
                ] as const
              ).map(([label, url]) =>
                url ? (
                  <li key={label}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-3 py-2 text-sm transition hover:border-accent/60 hover:bg-ink-800"
                    >
                      {label}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        ) : (
          <p className="mt-6 text-sm leading-relaxed text-muted">
            A workflow screenshot, implementation notes, and a demo link will be added here once
            this workflow has been built and tested.
          </p>
        )}
      </div>
    </article>
  );
}

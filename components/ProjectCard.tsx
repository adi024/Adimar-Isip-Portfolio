import { ChevronDown } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  expanded: boolean;
  onToggle: (slug: string) => void;
}

export function ProjectCard({ project, expanded, onToggle }: ProjectCardProps) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border bg-ink-900/80 p-6 transition-colors duration-200 ${
        expanded ? "border-accent/60" : "border-line hover:border-line-strong"
      }`}
    >
      <StatusBadge status={project.status} />
      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>

      <div aria-hidden="true" className="mt-5 flex flex-wrap items-center gap-1.5">
        {project.steps.map((step, index) => (
          <span key={step.id} className="flex items-center gap-1.5">
            <span className="grid size-8 place-items-center rounded-lg border border-line-strong bg-ink-800 text-muted">
              <Icon name={step.icon} className="size-4" />
            </span>
            {index < project.steps.length - 1 ? <span className="h-px w-3 bg-line-strong" /> : null}
          </span>
        ))}
      </div>
      <p className="sr-only">
        Workflow steps: {project.steps.map((step) => step.title).join(", then ")}.
      </p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.tools.slice(0, 3).map((tool) => (
          <li key={tool} className="rounded-md border border-line px-2 py-1 text-xs text-muted">
            {tool}
          </li>
        ))}
      </ul>

      <button
        type="button"
        id={`view-${project.slug}`}
        onClick={() => onToggle(project.slug)}
        aria-expanded={expanded}
        aria-controls="project-detail"
        className="mt-6 inline-flex items-center justify-center gap-2 self-start rounded-xl border border-line-strong bg-ink-800 px-4 py-2.5 text-sm font-medium transition hover:border-accent/60 hover:bg-ink-700"
      >
        {expanded ? "Hide Project" : "View Project"}
        <span className="sr-only">: {project.title}</span>
        <ChevronDown
          className={`size-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
    </article>
  );
}

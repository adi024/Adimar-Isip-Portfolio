import Link from "next/link";
import { FlowIcon } from "@/components/FlowIcon";
import { Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { nextBuilds, projects, type Project } from "@/data/projects";

export function FeaturedProjects() {
  const [lead, ...rest] = projects;
  return (
    <Section
      id="projects"
      title="Featured projects"
      intro="Workflows and websites I have built. Each one shows its real status, so you can see what is running today and what is built but not switched on yet."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <LeadCard project={lead} />
        {rest.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <div className="mt-14 rounded-2xl border border-dashed border-line-strong p-6 sm:p-8">
        <h3 className="text-xl font-semibold">Next builds</h3>
        <p className="mt-1 text-muted">Ideas I plan to build next. None of these exist yet.</p>
        <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {nextBuilds.map((idea) => (
            <li key={idea.title}>
              <p className="font-semibold">{idea.title}</p>
              <p className="text-sm text-muted">{idea.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function CardShell({ project, className = "", children }: { project: Project; className?: string; children?: React.ReactNode }) {
  return (
    <article
      className={`group relative flex flex-col rounded-2xl border border-line bg-navy-900 p-6 transition-colors hover:border-line-strong ${className}`}
    >
      <p className="text-sm text-subtle">{project.category}</p>
      <h3 className="mt-2 text-xl font-semibold leading-snug">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
      {children}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <StatusBadge status={project.status} />
        <span className="text-sm font-medium text-accent-soft group-hover:underline group-hover:underline-offset-4">
          View project
        </span>
      </div>
    </article>
  );
}

function LeadCard({ project }: { project: Project }) {
  const steps = (project.flow ?? []).map((stage) => stage[0]).slice(0, 7);
  return (
    <CardShell project={project} className="md:col-span-2 lg:col-span-3 lg:p-8">
      {steps.length > 0 ? (
        <ol className="mt-6 flex flex-wrap items-center gap-2" aria-label="Main workflow steps">
          {steps.map((node, i) => (
            <li key={node.label} className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-panel-800 py-1.5 pl-1.5 pr-3 text-sm">
                <FlowIcon kind={node.kind} size="sm" />
                {node.label}
              </span>
              {i < steps.length - 1 ? <span className="h-px w-3 bg-line-strong" aria-hidden="true" /> : null}
            </li>
          ))}
        </ol>
      ) : null}
      <p className="mt-6 text-sm text-subtle">{project.tools.join(", ")}</p>
      <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
        {project.features.slice(0, 5).map((f) => (
          <li key={f} className="flex gap-3 text-sm leading-snug text-muted">
            <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
    </CardShell>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <CardShell project={project}>
      <p className="mt-4 text-sm text-subtle">{project.tools.slice(0, 4).join(", ")}</p>
    </CardShell>
  );
}

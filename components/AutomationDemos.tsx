import Link from "next/link";
import { FlowDiagram } from "@/components/FlowDiagram";
import { EmailTriageSim } from "@/components/demos/EmailTriageSim";
import { LeadTriageSim } from "@/components/demos/LeadTriageSim";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { automationProjects } from "@/data/projects";

const sims = {
  "email-triage": EmailTriageSim,
  "lead-triage": LeadTriageSim,
} as const;

export function AutomationDemos() {
  const withDemo = automationProjects.filter((p) => p.demo && p.flow);
  return (
    <section id="demos" aria-labelledby="demos-heading" className="border-y border-line bg-navy-900/60 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <header className="max-w-2xl">
          <h2 id="demos-heading" className="text-balance text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">
            Try the workflows
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">
            Each diagram is drawn from the real n8n workflow. Next to it is a safe simulation with sample data: you see
            the same steps and results, but nothing connects to my accounts.
          </p>
        </header>

        <div className="mt-14 space-y-20">
          {withDemo.map((project) => {
            const Sim = sims[project.demo!];
            return (
              <article key={project.slug} aria-labelledby={`demo-${project.slug}`} className="grid gap-8 lg:grid-cols-2 lg:gap-10">
                <div>
                  <h3 id={`demo-${project.slug}`} className="text-2xl font-semibold">
                    {project.title}
                  </h3>
                  <div className="mt-2 flex flex-col gap-1">
                    <StatusBadge status={project.status} />
                    <p className="text-sm text-subtle">{project.statusNote}</p>
                  </div>
                  <dl className="mt-6 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[7rem_1fr]">
                    <dt className="text-muted">Use case</dt>
                    <dd>{project.problem.split(". ")[0]}.</dd>
                    <dt className="text-muted">Trigger</dt>
                    <dd>{project.trigger}</dd>
                    <dt className="text-muted">Result</dt>
                    <dd>{project.output}</dd>
                    <dt className="text-muted">Tools</dt>
                    <dd>{project.tools.join(", ")}</dd>
                  </dl>
                  <div className="mt-6">
                    <FlowDiagram stages={project.flow!} title={`${project.title} workflow`} caption={project.flowCaption} />
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-5 inline-block font-medium text-accent-soft underline-offset-4 hover:underline"
                  >
                    Read the full breakdown
                  </Link>
                </div>
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <Sim />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

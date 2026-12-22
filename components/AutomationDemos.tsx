import Link from "next/link";
import { FlowDiagram } from "@/components/FlowDiagram";
import { demoComponents } from "@/components/demos";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { automationProjects } from "@/data/projects";

/** The one demo that runs on the home page. The others run on their own project pages. */
const homeDemoSlug = "lead-capture-ai-reply";

export function AutomationDemos() {
  const withDemo = automationProjects.filter((p) => p.demo && p.flow);
  const main = withDemo.find((p) => p.slug === homeDemoSlug) ?? withDemo[0];
  const others = withDemo.filter((p) => p !== main);
  const Sim = demoComponents[main.demo!];
  return (
    <section id="demos" aria-labelledby="demos-heading" className="well day-canvas border-y border-line py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <header className="max-w-2xl">
          <h2 id="demos-heading" data-reveal="rise" className="text-balance text-3xl font-medium sm:text-[length:var(--text-section)] sm:leading-[1.06]">
            Try the workflows
          </h2>
          <p data-reveal="rise" style={{ ["--i" as string]: 1 }} className="mt-4 text-pretty text-lg leading-relaxed text-muted">
            Each demo is a safe simulation with sample data: you see the same steps and results as the real n8n
            workflow, but nothing connects to my accounts.
          </p>
        </header>

        {/* On a phone the demo comes straight after its title, then the details. On wide screens the details and diagram sit beside it. */}
        <article aria-labelledby={`demo-${main.slug}`} className="mt-14 grid gap-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-6">
          <div>
            <h3 id={`demo-${main.slug}`} className="text-2xl font-medium">
              {main.title}
            </h3>
            <div className="mt-2">
              <StatusBadge status={main.status} />
            </div>
          </div>
          <div className="lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start" data-demo={main.demo}>
            <Sim />
          </div>
          <div>
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[7rem_1fr]">
              <dt className="text-muted">Use case</dt>
              <dd>{main.problem.split(". ")[0].replace(/\.$/, "")}.</dd>
              <dt className="text-muted">Trigger</dt>
              <dd>{main.trigger}</dd>
              <dt className="text-muted">Result</dt>
              <dd>{main.output}</dd>
              <dt className="text-muted">Tools</dt>
              <dd>{main.tools.join(", ")}</dd>
            </dl>
            <div className="mt-6 hidden lg:block">
              <FlowDiagram stages={main.flow!} title={`${main.title} workflow`} caption={main.flowCaption} />
            </div>
            <Link
              href={`/projects/${main.slug}`}
              className="mt-3 inline-flex min-h-11 items-center font-medium text-accent-soft underline-offset-4 hover:underline"
            >
              See how it works, step by step
            </Link>
          </div>
        </article>

        {others.length > 0 ? (
          <div className="mt-16 lg:mt-20">
            <h3 className="text-2xl font-medium">More demos to try</h3>
            <ul className="mt-5 border-b border-line">
              {others.map((p, i) => (
                <li key={p.slug} data-reveal="wire" style={{ ["--i" as string]: i }} className="wire-top">
                  <Link
                    href={`/projects/${p.slug}#try`}
                    className="group grid gap-x-8 gap-y-2 py-5 lg:grid-cols-[1fr_1.3fr_auto] lg:items-center"
                  >
                    <span>
                      <span className="block font-medium">{p.title}</span>
                      <StatusBadge status={p.status} />
                    </span>
                    <span className="text-sm leading-relaxed text-muted">{p.summary}</span>
                    <span className="font-medium text-accent-soft underline-offset-4 group-hover:underline">Try this demo</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

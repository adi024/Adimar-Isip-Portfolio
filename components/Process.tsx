import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <Section
      id="process"
      title="From Repetitive Tasks to Reliable Workflows"
      intro="How I approach an automation, from the first conversation to the last review."
    >
      <ol className="grid gap-0 md:grid-cols-4 md:gap-6">
        {processSteps.map((step) => (
          <li
            key={step.number}
            className="group relative pb-10 pl-14 last:pb-0 md:pb-0 md:pl-0 md:pt-14"
          >
            {/* connecting line: vertical on mobile, horizontal from md */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-5 top-10 w-px bg-line-strong group-last:hidden md:hidden"
            />
            <span
              aria-hidden="true"
              className="absolute -right-6 left-12 top-5 hidden h-px bg-line-strong group-last:hidden md:block"
            />
            <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-accent/50 bg-ink-900 text-sm font-semibold text-accent">
              {step.number}
            </span>

            <div className="reveal rounded-2xl border border-line bg-ink-900/70 p-5">
              <Icon name={step.icon} className="size-5 text-violet" />
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

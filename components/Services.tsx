import { Info } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { Section } from "@/components/ui/Section";
import { services } from "@/data/services";

export function Services() {
  return (
    <Section
      id="services"
      title="Automation Solutions I'm Building Toward"
      intro="These are the kinds of automation work I'm learning to deliver. Each is an area of focus and a developing capability, not a finished service."
      className="border-y border-line/60 bg-ink-900/40"
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <li key={service.title} className="reveal">
            <article className="h-full rounded-2xl border border-line bg-ink-900/80 p-6 transition-colors duration-200 hover:border-line-strong sm:p-8">
              <span className="grid size-11 place-items-center rounded-xl border border-line-strong bg-ink-800 text-accent">
                <Icon name={service.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
              <p className="mt-5 border-t border-line pt-4 text-sm text-muted">{service.focus}</p>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-6 rounded-2xl border border-line bg-ink-900/60 p-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex max-w-2xl gap-3 text-sm leading-relaxed text-muted">
          <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
          <span>
            Any project depends on the business requirements, the integrations available, and
            appropriate testing before a workflow is relied on.
          </span>
        </p>
        <LinkButton href="#contact" className="shrink-0">
          Start a Conversation
        </LinkButton>
      </div>
    </Section>
  );
}

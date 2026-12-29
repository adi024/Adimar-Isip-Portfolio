import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { getProject } from "@/data/projects";
import { services } from "@/data/services";

export function Services() {
  return (
    <Section
      id="services"
      className="tone-indigo"
      title="What I can do for your business"
      intro="Automation is my main focus. Websites, design and motion graphics support it, so your site, your visuals and your follow-up process work together."
    >
      <ul className="border-b border-line">
        {services.map((service, index) => {
          const proof = [
            ...service.proof
              .map(getProject)
              .filter((p) => p !== undefined)
              .map((p) => ({ label: p.title, href: `/projects/${p.slug}` })),
            ...(service.links ?? []),
          ];
          return (
            <li key={service.id} data-reveal="wire" className="wire-top grid gap-6 py-10 md:grid-cols-[3rem_1.15fr_1fr] md:gap-10">
              <span className="num font-display text-lg text-subtle" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3
                  className={`font-display font-medium tracking-[-0.02em] ${index === 0 ? "text-[2rem] leading-tight sm:text-[2.6rem]" : "text-[length:var(--text-title)]"}`}
                >
                  {service.title}
                </h3>
                <p className="mt-3 max-w-[58ch] leading-relaxed text-muted">{service.value}</p>
                {proof.length > 0 ? (
                  <p className="mt-4 text-sm text-subtle">
                    See it in practice:{" "}
                    {proof.map((p, i) => (
                      <span key={p.href}>
                        <Link
                          href={p.href}
                          className="text-accent-soft underline-offset-4 hover:underline"
                        >
                          {p.label}
                        </Link>
                        {i < proof.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                ) : null}
              </div>
              <ul className="space-y-2.5 self-center">
                {service.includes.map((item, i) => (
                  <li key={item} style={{ ["--i" as string]: i }} className="wire-item pl-3 leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

import { Check } from "lucide-react";
import Image from "next/image";
import { FlowIcon } from "@/components/FlowIcon";
import { HeroFlow } from "@/components/HeroFlow";
import { HeroStage } from "@/components/HeroStage";
import { ToolRibbon } from "@/components/ToolRibbon";
import { LinkButton } from "@/components/ui/LinkButton";
import { getProject } from "@/data/projects";
import { siteConfig } from "@/lib/site-config";

/** The workflow shown on the glass: the real lead capture flow, mid-run, waiting on the one step a person owns. */
const runSlug = "lead-capture-ai-reply";

export function Hero() {
  const photo = siteConfig.profileImage;
  const project = getProject(runSlug);
  // One node per stage: the path a good lead takes.
  const steps = (project?.flow ?? []).map((stage) => stage[0]);
  const waitingAt = steps.findIndex((s) => s.kind === "human");
  const lede = siteConfig.intro.split(/(?<=\.)\s+/)[0];

  return (
    <HeroStage className="well relative isolate -mt-16 overflow-clip border-b border-line">
      {/* n8n's light canvas with two real workflows running on it, softer behind the text. Shifts a little away from the pointer. */}
      <div className="hero-canvas absolute inset-0 -z-30" aria-hidden="true" />
      <div className="hero-flow absolute inset-0 -z-20" aria-hidden="true">
        <HeroFlow />
      </div>

      <div className="mx-auto grid min-h-[max(44rem,100svh)] w-full max-w-6xl items-center gap-12 px-5 pb-28 pt-48 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-36 lg:pt-32">
        <div className="lg:col-span-6">
          <div className="rise flex items-center gap-3" style={{ ["--i" as string]: 0 }}>
            {photo ? (
              <Image
                src={photo.src}
                alt=""
                width={48}
                height={48}
                priority
                className="size-12 rounded-full object-cover object-top ring-2 ring-fg/10"
              />
            ) : null}
            <div className="leading-tight">
              <p className="font-medium">{siteConfig.name}</p>
              <p className="text-sm text-muted">{siteConfig.professionalTitle}</p>
            </div>
          </div>
          <h1
            id="hero-heading"
            className="rise mt-8 max-w-[16ch] text-[clamp(2.75rem,3.6vw+1rem,4.5rem)] leading-[1.03]"
            style={{ ["--i" as string]: 1 }}
          >
            {siteConfig.headline}
          </h1>
          <p className="rise mt-6 max-w-[44ch] text-pretty text-lg leading-relaxed text-muted" style={{ ["--i" as string]: 2 }}>
            {lede}
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ ["--i" as string]: 3 }}>
            <LinkButton href="/#contact">Let&apos;s Work Together</LinkButton>
            <LinkButton href="/#projects" variant="secondary" className="!bg-panel-900 hover:!bg-navy-900">
              Explore My Projects
            </LinkButton>
          </div>
        </div>

        {project ? (
          <figure className="hero-glass glass relative rounded-[var(--radius-card)] p-5 text-fg sm:p-6 lg:col-span-6 lg:col-start-7 lg:mt-10 xl:col-span-5 xl:col-start-8">
            <figcaption className="flex items-start justify-between gap-4">
              <span>
                <span className="block font-medium">A lead, mid-run</span>
                <span className="block text-sm text-subtle">{project.title}</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-fg/10 px-2.5 py-1 text-xs text-muted">
                <span className={`size-1.5 rounded-full ${project.status === "live" ? "bg-accent" : "bg-accent-2"}`} aria-hidden="true" />
                {project.status === "live" ? "Live" : "Example run"}
              </span>
            </figcaption>

            <ol className="mt-5 divide-y divide-fg/[0.07] border-y border-fg/[0.07]">
              {steps.map((step, i) => {
                const done = i < waitingAt;
                const open = i === waitingAt;
                return (
                  <li
                    key={step.label}
                    className={`run-row flex items-center gap-3 py-2.5 ${i > waitingAt ? "opacity-45" : ""}`}
                    style={{ ["--i" as string]: i }}
                  >
                    <FlowIcon kind={step.kind} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{step.label}</span>
                      <span className="block truncate text-xs text-subtle">{step.detail}</span>
                    </span>
                    {done ? (
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-accent">
                        <Check className="size-3.5" strokeWidth={2} aria-hidden="true" />
                        Done
                      </span>
                    ) : open ? (
                      <span className="inline-flex shrink-0 items-center gap-2 text-xs text-accent-2">
                        <span className="open-dot size-1.5 rounded-full bg-accent-2" aria-hidden="true" />
                        Waiting for me
                      </span>
                    ) : (
                      <span className="shrink-0 text-xs text-subtle">After approval</span>
                    )}
                  </li>
                );
              })}
            </ol>

            {project.flowCaption ? (
              <p className="mt-4 rounded-[var(--radius-inner)] border border-accent-2/25 bg-accent-2/[0.07] px-3.5 py-2.5 text-sm leading-snug text-fg/90">
                {project.flowCaption.split(". ")[0]}.
              </p>
            ) : null}
          </figure>
        ) : null}
      </div>

      <ToolRibbon />
    </HeroStage>
  );
}

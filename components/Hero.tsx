import Image from "next/image";
import { LinkButton } from "@/components/ui/LinkButton";
import { siteConfig } from "@/lib/site-config";
import { WorkflowVisual } from "@/components/WorkflowVisual";

const learningTools = [
  "n8n",
  "Webhooks",
  "REST APIs",
  "JSON",
  "Google Sheets",
  "Shopify",
  "Email automation",
  "LLM integrations",
];

export function Hero() {
  const { profileImage, name, professionalTitle, monogram } = siteConfig;

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-glow absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28 lg:pt-24">
        <div>
          <div className="rise flex items-center gap-5">
            {profileImage ? (
              <Image
                src={profileImage.src}
                alt={profileImage.alt}
                width={profileImage.width}
                height={profileImage.height}
                priority
                className="size-32 shrink-0 rounded-2xl border border-line-strong object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="grid size-32 shrink-0 place-items-center rounded-2xl border border-line-strong bg-ink-800 text-4xl font-semibold text-accent"
              >
                {monogram.slice(0, 3)}
              </div>
            )}
            <div>
              <p className="text-xl font-semibold tracking-tight">{name}</p>
              <p className="mt-1 max-w-[16rem] text-sm leading-snug text-muted">{professionalTitle}</p>
            </div>
          </div>

          <p className="rise rise-1 mt-8 inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink-900/70 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-accent">
            <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-accent" />
            Aspiring AI Automation Specialist
          </p>

          <h1
            id="hero-heading"
            className="rise rise-2 mt-6 text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]"
          >
            <span className="block">Let automation handle the busywork</span>
            <span className="block bg-gradient-to-r from-accent to-violet bg-clip-text text-transparent">
              while you grow.
            </span>
          </h1>

          <p className="rise rise-3 mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">
            I design and build automation workflows that connect tools, streamline repetitive tasks,
            and help businesses work more efficiently. I&apos;m developing my skills in n8n, APIs,
            webhooks, and AI-powered automation through hands-on projects.
          </p>

          <div className="rise rise-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="#projects">Explore My Projects</LinkButton>
            <LinkButton href="#contact" variant="secondary">
              Let&apos;s Connect
            </LinkButton>
          </div>

          <div className="rise rise-4 mt-10">
            <p className="text-sm text-muted">Tools and concepts I&apos;m learning and exploring</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {learningTools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-lg border border-line bg-ink-900/70 px-3 py-1.5 text-sm text-fg/90"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rise rise-visual">
          <WorkflowVisual />
        </div>
      </div>
    </section>
  );
}

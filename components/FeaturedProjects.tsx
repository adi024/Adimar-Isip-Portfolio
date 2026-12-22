import Image from "next/image";
import Link from "next/link";
import { FlowIcon } from "@/components/FlowIcon";
import { ScrollRun } from "@/components/ScrollRun";
import { HirePrompt } from "@/components/HirePrompt";
import { Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { nextBuilds, projects, type GalleryShot, type Project } from "@/data/projects";

/** The three automations shown up front. Other automations sit in the smaller "More projects" list; websites have their own section. */
const featuredSlugs = ["lead-capture-ai-reply", "ai-email-manager", "brightkey-inquiry-automation"];

/** Which real screenshot each featured card leads with, and where to crop it. */
const cover: Record<string, { src: string; position: string }> = {
  "lead-capture-ai-reply": { src: "/shots/lead-capture-ai-reply/n8n-canvas-sheet-log.jpg", position: "object-[20%_45%]" },
  "ai-email-manager": { src: "/shots/ai-email-manager/gmail-labels.jpg", position: "object-top" },
  "brightkey-inquiry-automation": { src: "/shots/brightkey-inquiry-automation/advisor-email.jpg", position: "object-left-top" },
};

function coverShot(project: Project): (GalleryShot & { position: string }) | null {
  const pick = cover[project.slug];
  const shot = pick ? project.gallery?.find((g) => g.src === pick.src) : undefined;
  return shot && pick ? { ...shot, position: pick.position } : null;
}

export function FeaturedProjects() {
  const featured = featuredSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
  const [lead, ...rest] = featured;
  const more = projects.filter((p) => p.kind === "automation" && !featuredSlugs.includes(p.slug));
  return (
    <Section
      id="projects"
      title="Featured projects"
      intro="My strongest automations first, each with its real status, so you can see what is running today and what is built but not switched on yet."
    >
      <div className="grid gap-5 lg:grid-cols-12">
        <LeadCard project={lead} />
        {rest.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}

        {more.length > 0 ? (
          <div data-reveal="rise" style={{ ["--i" as string]: 2 }} className="lg:col-span-4 lg:pl-3">
            <h3 className="text-[length:var(--text-title)] font-medium">More projects</h3>
            <p className="mt-1 text-sm text-muted">Smaller builds, each with its own page.</p>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group flex flex-col gap-1 py-4 transition-colors duration-[var(--dur-short)] hover:text-accent-soft"
                  >
                    <span className="font-medium group-hover:underline group-hover:underline-offset-4">{p.title}</span>
                    <StatusBadge status={p.status} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <HirePrompt
          heading="h3"
          className="mt-5 lg:col-span-12"
          title="Got a task like one of these?"
          text="Tell me what your team repeats every week. I'll reply with a few questions and a suggested approach."
          action="Tell me about it"
          href="/#contact"
        />

        <div className="mt-10 border-t border-dashed border-line-strong pt-10 lg:col-span-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="text-[length:var(--text-title)] font-medium">Next builds</h3>
              <p className="mt-1 text-sm text-muted">Ideas I plan to build next. None of these exist yet.</p>
            </div>
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8">
              {nextBuilds.map((idea, i) => (
                <li key={idea.title} data-reveal="rise" style={{ ["--i" as string]: i % 2 }} className={idea.points ? "sm:col-span-2" : undefined}>
                  <p className="font-medium">{idea.title}</p>
                  <p className="mt-1 max-w-[70ch] text-sm text-muted">{idea.detail}</p>
                  {idea.points ? (
                    <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-muted sm:grid-cols-2">
                      {idea.points.map((point) => (
                        <li key={point} className="border-l border-line-strong pl-3">
                          {point}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

function LeadCard({ project }: { project: Project }) {
  const steps = (project.flow ?? []).map((stage) => stage[0]).slice(0, 7);
  const shot = coverShot(project);
  return (
    <article
      data-glow
      className="group relative grid overflow-hidden rounded-[var(--radius-card)] border border-line bg-navy-900 lg:col-span-12 lg:grid-cols-12"
    >
      <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10">
        <p className="text-sm text-subtle">{project.category.split(" · ").join(", ")}</p>
        <h3 className="mt-3 text-[length:var(--text-display-s)] leading-[1.05]">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-[2]">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-6 space-y-2 border-t border-line pt-6">
          {project.features.slice(0, 5).map((f) => (
            <li key={f} className="border-l border-accent/50 pl-3 text-sm leading-snug text-muted">
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-8">
          <StatusBadge status={project.status} />
          <span className="text-sm font-medium text-accent-soft group-hover:underline group-hover:underline-offset-4">
            View project
          </span>
        </div>
      </div>

      <div className="relative flex flex-col gap-5 border-t border-line p-4 sm:p-6 lg:col-span-7 lg:border-l lg:border-t-0">
        {shot ? (
          <figure data-reveal="frame" className="overflow-hidden rounded-[var(--radius-inner)] border border-line-strong">
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 1024px) 640px, 100vw"
              className={`aspect-[16/10] w-full object-cover ${shot.position}`}
            />
          </figure>
        ) : null}
        {steps.length > 0 ? (
          <ScrollRun pace={220} data-proximity className="relative z-[3] flex flex-wrap items-center gap-2" aria-label="Main workflow steps">
            {steps.map((node) => (
              <li
                key={node.label}
                data-node
                data-path
                data-step={node.kind}
                className="inline-flex items-center gap-2 rounded-full border bg-panel-800 py-1 pl-1 pr-3 text-sm"
              >
                <FlowIcon kind={node.kind} size="sm" />
                {node.label}
              </li>
            ))}
          </ScrollRun>
        ) : null}
        <p className="text-sm text-subtle">{project.tools.join(", ")}</p>
      </div>
    </article>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const shot = coverShot(project);
  return (
    <article
      data-glow
      data-reveal="rise"
      style={{ ["--i" as string]: index }}
      className="group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-navy-900 lg:col-span-4"
    >
      {shot ? (
        <div className="overflow-hidden border-b border-line">
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 1024px) 400px, 100vw"
            className={`aspect-[4/3] w-full object-cover ${shot.position}`}
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-subtle">{project.category.split(" · ").join(", ")}</p>
        <h3 className="mt-2 text-[length:var(--text-title)] font-medium leading-snug">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-[2]">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
        <p className="mt-4 text-sm text-subtle">{project.tools.slice(0, 4).join(", ")}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <StatusBadge status={project.status} />
          <span className="text-sm font-medium text-accent-soft group-hover:underline group-hover:underline-offset-4">
            View project
          </span>
        </div>
      </div>
    </article>
  );
}

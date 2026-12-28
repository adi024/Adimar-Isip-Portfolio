import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FlowDiagram } from "@/components/FlowDiagram";
import { HireBar } from "@/components/HireBar";
import { HirePrompt } from "@/components/HirePrompt";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ToolIcon } from "@/components/ToolIcon";
import { demoComponents } from "@/components/demos";
import { LinkButton } from "@/components/ui/LinkButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getProject, projects, type Project } from "@/data/projects";
import { findTool } from "@/data/tools";
import { contactHref, type ProjectType } from "@/lib/contact";
import { hasPublicFile } from "@/lib/public-file";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, url: `/projects/${project.slug}`, type: "article" },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const shot = project.screenshot && hasPublicFile(project.screenshot.src) ? project.screenshot : null;
  const gallery = (project.gallery ?? []).filter((s) => hasPublicFile(s.src));
  const Sim = project.demo ? demoComponents[project.demo] : null;
  const hireHref = contactHref(projectTypeOf(project));

  return (
    <article className="mx-auto w-full max-w-6xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/#projects" className="hover:text-fg">
          Projects
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-fg">{project.title}</span>
      </nav>

      <header className="mt-8 max-w-3xl">
        <p className="text-subtle">{project.category.split(" · ").join(", ")}</p>
        <h1 className="mt-2 text-balance text-4xl font-medium leading-[1.05] sm:text-[3.4rem]">{project.title}</h1>
        <div className="mt-5 flex flex-col gap-1">
          <StatusBadge status={project.status} />
          <p className="text-muted">{project.statusNote}</p>
        </div>
        <p className="mt-6 text-pretty text-xl leading-relaxed text-muted">{project.overview}</p>
        {project.links.length > 0 ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((l, i) => (
              <LinkButton key={l.href} href={l.href} external={l.href.startsWith("http")} variant={i === 0 ? "primary" : "secondary"}>
                {l.label}
              </LinkButton>
            ))}
          </div>
        ) : null}
        {project.linksNote ? <p className="mt-3 text-sm text-subtle">{project.linksNote}</p> : null}
      </header>

      {shot ? (
        <div className="mt-12 overflow-hidden rounded-xl border border-line-strong">
          <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(min-width: 1152px) 1088px, 100vw" className="h-auto w-full" priority />
        </div>
      ) : null}

      {gallery.length > 0 ? (
        <section aria-labelledby="screenshots" className="mt-14">
          <h2 id="screenshots" className="text-2xl font-medium">
            Screenshots
          </h2>
          <p className="mt-2 text-muted">{project.kind === "website" ? "Taken from the live site, on a computer and on a phone." : "Taken from my own setup, not mock-ups."}</p>
          <div className="mt-6">
            <ProjectGallery shots={gallery} />
          </div>
        </section>
      ) : null}

      <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="space-y-12">
          <section aria-labelledby="problem">
            <h2 id="problem" className="text-2xl font-medium">
              The problem
            </h2>
            <p className="mt-3 max-w-[62ch] leading-relaxed text-muted">{project.problem}</p>
          </section>
          <section aria-labelledby="how">
            <h2 id="how" className="text-2xl font-medium">
              {project.kind === "website" ? "How I built it" : "How it works"}
            </h2>
            <ol className="mt-4 space-y-4">
              {project.solution.map((step, i) => (
                <li key={i} className="grid grid-cols-[1.75rem_1fr] gap-3 leading-relaxed text-muted">
                  <span className="font-display font-medium text-fg">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <div className="space-y-12">
          {project.flow ? (
            <section aria-labelledby="diagram">
              <h2 id="diagram" className="text-2xl font-medium">
                Workflow diagram
              </h2>
              <div className="mt-4">
                <FlowDiagram stages={project.flow} title={`${project.title} workflow`} caption={project.flowCaption} />
              </div>
            </section>
          ) : null}
          <section aria-labelledby="tools">
            <h2 id="tools" className="text-2xl font-medium">
              Tools and technologies
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tools.map((t) => {
                const tool = findTool(t);
                return (
                  <li key={t} className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-panel-800 py-1.5 pl-2 pr-3 text-sm">
                    <ToolIcon icon={tool.icon} slug={tool.slug} />
                    {t}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>

      <div className="mt-16 grid gap-12 border-t border-line pt-14 md:grid-cols-2">
        <section aria-labelledby="features">
          <h2 id="features" className="text-2xl font-medium">
            Key features
          </h2>
          <BulletList items={project.features} dot="bg-accent" />
        </section>
        <section aria-labelledby="benefits">
          <h2 id="benefits" className="text-2xl font-medium">
            What it does for a business
          </h2>
          <BulletList items={project.benefits} dot="bg-fg" />
        </section>
      </div>

      {Sim ? (
        <section aria-labelledby="try" className="mt-16 border-t border-line pt-14">
          <h2 id="try" className="text-2xl font-medium">
            Try it with sample data
          </h2>
          <div className="mt-6 max-w-3xl" data-demo={project.demo}>
            <Sim />
          </div>
        </section>
      ) : null}

      <HirePrompt
        className="mt-20"
        title={project.kind === "website" ? "Want a website like this?" : "Want this for your business?"}
        text={
          project.kind === "website"
            ? "Tell me what the site needs to do. I'll reply with a few questions and a suggested approach."
            : "Tell me how you handle this today. I'll reply with a few questions and a suggested approach."
        }
        action="Tell me about it"
        href={hireHref}
      />

      <nav aria-label="More projects" className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/#projects" className="text-muted hover:text-fg">
          Back to all projects
        </Link>
        <Link href={`/projects/${next.slug}`} className="text-right">
          <span className="block text-sm text-subtle">Next project</span>
          <span className="font-display text-xl font-medium text-accent-soft hover:underline hover:underline-offset-4">{next.title}</span>
        </Link>
      </nav>
      <HireBar href={hireHref} endId="hire" />
    </article>
  );
}

/** The contact form's project type that fits this project, so the form opens with it chosen. */
function projectTypeOf(project: Project): ProjectType {
  if (project.kind === "website") return "Website development";
  return /\bAI\b/.test(project.category) ? "AI-powered workflow" : "Workflow automation (n8n)";
}

function BulletList({ items, dot }: { items: string[]; dot: string }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-muted">
          <span className={`mt-[0.6rem] size-1.5 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

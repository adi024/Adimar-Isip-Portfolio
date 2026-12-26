import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/LinkButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { websiteProjects, type Project } from "@/data/projects";
import { hasPublicFile } from "@/lib/public-file";

export function Websites() {
  return (
    <Section
      id="websites"
      title="Websites I've built"
      intro="Two sites built in Next.js with AI-assisted coding, both live. Brightkey was redesigned in December 2026, and its inquiry form feeds the n8n workflow above. The furniture site is a concept with interactive 3D builds."
    >
      <div className="space-y-16">
        {websiteProjects.map((site, i) => (
          <WebsiteRow key={site.slug} site={site} flip={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}

function WebsiteRow({ site, flip }: { site: Project; flip: boolean }) {
  const live = site.links[0];
  const shot = site.screenshot && hasPublicFile(site.screenshot.src) ? site.screenshot : null;
  return (
    <article className="group grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
      <div className={`site-stage ${flip ? "lg:order-2" : ""}`} data-reveal="screen" data-side={flip ? "right" : "left"}>
        <figure data-glow className="overflow-hidden rounded-[var(--radius-card)] border border-line-strong bg-panel-900">
          {shot ? (
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 1024px) 620px, 100vw"
              className="h-auto w-full"
            />
          ) : (
            <div className="canvas-dots flex aspect-[16/10] flex-col justify-end p-6 sm:p-8">
              <p className="font-display text-2xl font-medium leading-tight sm:text-3xl">{site.title}</p>
              <p className="mt-2 max-w-[44ch] text-sm text-muted">{site.summary}</p>
              {live ? (
                <a href={live.href} target="_blank" rel="noopener noreferrer" className="mt-5 self-start text-sm font-medium text-accent-soft underline-offset-4 hover:underline">
                  Open the live site<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          )}
        {live ? <figcaption className="border-t border-line px-4 py-2.5 text-xs text-subtle">{new URL(live.href).host}</figcaption> : null}
        </figure>
      </div>
      <div data-reveal="lines">
        <p className="text-sm text-subtle">{site.category.split(" · ").join(", ")}</p>
        <h3 className="mt-2 text-[length:var(--text-title)] font-medium">{site.title}</h3>
        <div className="mt-2">
          <StatusBadge status={site.status} />
        </div>
        <p className="mt-4 leading-relaxed text-muted">{site.overview}</p>
        <p className="mt-4 text-sm text-subtle">Built with {site.tools.join(", ")}</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          {live ? (
            <LinkButton href={live.href} external variant="secondary">
              {live.label}
            </LinkButton>
          ) : null}
          <Link href={`/projects/${site.slug}`} className="font-medium text-accent-soft underline-offset-4 hover:underline">
            How I built it
          </Link>
        </div>
      </div>
    </article>
  );
}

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
      intro="One site built in Next.js with AI-assisted coding and one built in Webflow, both live. The Brightkey site also feeds its inquiries into the n8n workflow above."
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
    <article className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
      <div className={flip ? "lg:order-2" : ""}>
        <div className="overflow-hidden rounded-xl border border-line-strong bg-panel-900">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="ml-3 truncate text-xs text-subtle">{live ? new URL(live.href).host : ""}</span>
          </div>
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
              <p className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{site.title}</p>
              <p className="mt-2 max-w-[44ch] text-sm text-muted">{site.summary}</p>
              {live ? (
                <a href={live.href} target="_blank" rel="noopener noreferrer" className="mt-5 self-start text-sm font-medium text-accent-soft underline-offset-4 hover:underline">
                  Open the live site<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          )}
        </div>
      </div>
      <div>
        <p className="text-sm text-subtle">{site.category}</p>
        <h3 className="mt-2 text-2xl font-semibold">{site.title}</h3>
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

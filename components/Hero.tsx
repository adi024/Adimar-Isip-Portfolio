import Image from "next/image";
import Link from "next/link";
import { FlowIcon } from "@/components/FlowIcon";
import { LinkButton } from "@/components/ui/LinkButton";
import type { NodeKind } from "@/data/projects";
import { siteConfig } from "@/lib/site-config";

const heroFlow: { label: string; tool: string; kind: NodeKind }[] = [
  { label: "New email", tool: "Gmail", kind: "trigger" },
  { label: "Classify", tool: "Gemini", kind: "ai" },
  { label: "Label", tool: "Gmail", kind: "app" },
  { label: "Draft reply", tool: "Gemini", kind: "ai" },
  { label: "Approve", tool: "Telegram", kind: "human" },
  { label: "Send", tool: "Gmail", kind: "output" },
];

export function Hero() {
  const photo = siteConfig.profileImage;
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 pb-14 pt-10 sm:gap-12 sm:px-8 sm:pt-20 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div>
          {/* On phones the photo sits above this block, so the name and title are centred under it. */}
          <div className="text-center lg:text-left">
            <p className="rise rise-1 text-2xl font-semibold text-fg lg:text-lg">{siteConfig.name}</p>
            <p className="rise rise-1 text-muted">
              {/* Phones break the title after "&" and keep "No-Code" together. */}
              {siteConfig.professionalTitle.split(" & ").map((part, i, all) => (
                <span key={part}>
                  <span className="whitespace-nowrap">{part}</span>
                  {i < all.length - 1 ? (
                    <>
                      {" &"}
                      <br className="sm:hidden" /> <wbr />
                    </>
                  ) : null}
                </span>
              ))}
            </p>
          </div>
          <h1
            id="hero-heading"
            className="rise rise-2 mt-6 max-w-[16ch] text-balance text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.4rem]"
          >
            {siteConfig.headline}
          </h1>
          <p className="rise rise-3 mt-6 max-w-[56ch] text-pretty text-lg leading-relaxed text-muted">
            {siteConfig.intro}
          </p>
          <div className="rise rise-4 mt-9 flex flex-wrap gap-3">
            <LinkButton href="/#contact">Let&apos;s Work Together</LinkButton>
            <LinkButton href="/#projects" variant="secondary">
              Explore My Projects
            </LinkButton>
          </div>
        </div>

        {photo ? (
          <div className="rise rise-2 order-first mx-auto w-full max-w-[11.5rem] rounded-full border-2 border-accent p-1.5 sm:max-w-[18rem] lg:order-none lg:max-w-none">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              priority
              sizes="(min-width: 1024px) 320px, 288px"
              className="aspect-square w-full rounded-full object-cover object-top"
            />
          </div>
        ) : null}
      </div>

      {/* The one animated moment: a real workflow, traced once on load. */}
      <div className="mx-auto w-full max-w-6xl px-5 pb-8 sm:px-8">
        <figure className="canvas-dots rounded-2xl border border-line p-4 sm:p-6">
          <ol className="flex flex-col items-stretch lg:flex-row lg:items-center" aria-label="AI Email Manager workflow">
            {heroFlow.map((node, i) => (
              <li key={node.label} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
                <div
                  className="hero-node flex items-center gap-3 rounded-xl border border-line-strong bg-panel-800 px-3 py-2.5 lg:min-w-0 lg:flex-1"
                  style={{ ["--i" as string]: i }}
                >
                  <FlowIcon kind={node.kind} size="sm" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{node.label}</span>
                    <span className="block truncate text-xs text-muted">{node.tool}</span>
                  </span>
                </div>
                {i < heroFlow.length - 1 ? (
                  <>
                    <span className="relative ml-6 h-4 w-px bg-line lg:hidden" aria-hidden="true">
                      <span className="hero-wire-y wire-fill-y absolute inset-0 bg-accent" style={{ ["--i" as string]: i }} />
                    </span>
                    <span className="relative hidden h-px w-5 shrink-0 bg-line lg:block" aria-hidden="true">
                      <span className="hero-wire wire-fill absolute inset-0 bg-accent" style={{ ["--i" as string]: i }} />
                    </span>
                  </>
                ) : null}
              </li>
            ))}
          </ol>
          <figcaption className="mt-4 flex flex-col gap-1 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>The main path of my AI Email Manager in n8n. Nothing is sent without my approval.</span>
            <Link href="/projects/ai-email-manager" className="font-medium text-accent-soft underline-offset-4 hover:underline">
              See how it works
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

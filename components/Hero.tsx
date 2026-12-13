import Image from "next/image";
import { LinkButton } from "@/components/ui/LinkButton";
import { ToolRibbon } from "@/components/ToolRibbon";
import { siteConfig } from "@/lib/site-config";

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
              {/* Phones put each part of the title on its own line; wider screens show "A | B". */}
              {siteConfig.professionalTitle.split(" | ").map((part, i) => (
                <span key={part}>
                  {i > 0 ? (
                    <>
                      <span className="hidden sm:inline"> | </span>
                      <br className="sm:hidden" />
                    </>
                  ) : null}
                  {/* Non-breaking spaces keep "Next.js & n8n" on one line. */}
                  <span className={i === 0 ? "whitespace-nowrap" : undefined}>
                    {part.replaceAll(" & ", " & ")}
                  </span>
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

      <ToolRibbon />
    </section>
  );
}

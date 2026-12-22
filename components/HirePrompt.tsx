import Image from "next/image";
import { LinkButton } from "@/components/ui/LinkButton";
import { getWhatsAppHref, siteConfig } from "@/lib/site-config";

interface HirePromptProps {
  title: string;
  text: string;
  action: string;
  href: string;
  id?: string;
  /** Use h3 inside a section that already has its own h2. */
  heading?: "h2" | "h3";
  className?: string;
}

/** Asks for the work right after the visitor has seen some of it: after the home page projects and at the end of each project page. */
export function HirePrompt({ title, text, action, href, id = "hire", heading: Heading = "h2", className = "" }: HirePromptProps) {
  const photo = siteConfig.profileImage;
  return (
    <section
      id={id}
      data-hire
      data-reveal="rise"
      aria-labelledby={`${id}-heading`}
      className={`rounded-[var(--radius-card)] border border-line-strong hire-panel p-6 sm:p-8 lg:p-10 ${className}`}
    >
      <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          {photo ? (
            <Image src={photo.src} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full object-cover object-top" />
          ) : null}
          <div>
            <Heading id={`${id}-heading`} className="text-balance text-[length:var(--text-display-s)] font-medium leading-[1.08]">
              {title}
            </Heading>
            <p className="mt-3 max-w-[52ch] text-pretty leading-relaxed text-muted">{text}</p>
            <p className="mt-2 text-fg">{siteConfig.availability}</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <LinkButton href={href}>{action}</LinkButton>
          <LinkButton href={getWhatsAppHref()} variant="secondary" external>
            Message me on WhatsApp
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

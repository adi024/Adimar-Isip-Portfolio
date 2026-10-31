import { Mail } from "lucide-react";
import { LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import { LinkButton } from "@/components/ui/LinkButton";
import { getEmailHref, getExternalHref, getWhatsAppHref, siteConfig } from "@/lib/site-config";

export function Contact() {
  const email = getEmailHref();
  const linkedin = getExternalHref(siteConfig.linkedinUrl);
  const whatsapp = getWhatsAppHref();
  const incomplete = !email || !linkedin || !whatsapp;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-ink-900/80 px-6 py-14 sm:px-14 sm:py-20">
          <div aria-hidden="true" className="hero-glow absolute inset-0 opacity-70" />
          <div className="relative max-w-2xl">
            <h2 id="contact-heading" className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Have a Workflow Worth Simplifying?
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">
              I&apos;m interested in connecting with businesses, founders, and teams exploring
              practical automation. If you have a repetitive process in mind, let&apos;s discuss how
              a workflow might help.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <LinkButton href={email}>
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span className="flex flex-col items-start text-left leading-tight">
                  <span>Email Me</span>
                  {email ? (
                    <span className="mt-0.5 break-all text-xs font-normal opacity-90">
                      {siteConfig.email.trim()}
                    </span>
                  ) : null}
                </span>
              </LinkButton>
              <LinkButton href={linkedin} variant="secondary" external>
                <LinkedinIcon className="size-4" />
                LinkedIn
              </LinkButton>
              <LinkButton href={whatsapp} variant="secondary" external>
                <WhatsappIcon className="size-4 shrink-0" />
                <span className="flex flex-col items-start text-left leading-tight">
                  <span>WhatsApp</span>
                  {whatsapp ? (
                    <span className="mt-0.5 text-xs font-normal text-muted">
                      {siteConfig.whatsappNumber.trim()}
                    </span>
                  ) : null}
                </span>
              </LinkButton>
            </div>

            {/* Visible only while developing, never on the deployed site. */}
            {incomplete && process.env.NODE_ENV !== "production" ? (
              <p className="mt-5 rounded-lg border border-amber/30 bg-amber/5 p-3 text-sm text-amber">
                Setup reminder (development only): add your email, LinkedIn and WhatsApp in
                lib/site-config.ts. Unset links appear disabled.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

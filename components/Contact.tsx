import { FileText, Mail } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import { getCvHref, getEmailHref, getExternalHref, getWhatsAppHref, siteConfig } from "@/lib/site-config";

export function Contact() {
  const links = [
    { label: siteConfig.email, sub: "Email", href: getEmailHref(), icon: <Mail className="size-4" aria-hidden="true" />, external: false },
    { label: "LinkedIn", sub: "Connect", href: getExternalHref(siteConfig.linkedinUrl), icon: <LinkedinIcon className="size-4" />, external: true },
    { label: "WhatsApp", sub: "Message", href: getWhatsAppHref(), icon: <WhatsappIcon className="size-4" />, external: true },
    { label: "View my CV", sub: "PDF, 2 pages", href: getCvHref(), icon: <FileText className="size-4" aria-hidden="true" />, external: true },
  ].filter((l) => l.href);

  return (
    <section id="contact" aria-labelledby="contact-heading" className="well py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <h2 id="contact-heading" data-reveal="rise" className="text-balance text-[length:var(--text-section)] leading-[1.06]">
            Let&apos;s work together
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">
            Tell me about a task your team repeats every week, a website you need, or a process you want to tidy up.
            I&apos;ll reply with a few questions and a suggested approach.
          </p>
          <p className="mt-4 text-muted">{siteConfig.availability}</p>
          {siteConfig.location ? <p className="mt-1 text-muted">{siteConfig.location}</p> : null}
          <ul data-reveal="lines" className="mt-8 space-y-3">
            {links.map((l) => (
              <li key={l.sub}>
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group inline-flex items-center gap-3"
                >
                  <span className="grid size-11 place-items-center rounded-full border border-line-strong text-muted transition-colors duration-[var(--dur-short)] group-hover:border-accent group-hover:text-fg">
                    {l.icon}
                  </span>
                  <span>
                    <span className="block text-sm text-subtle">{l.sub}</span>
                    <span className="block font-medium group-hover:underline group-hover:underline-offset-4">{l.label}</span>
                  </span>
                  {l.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative" data-reveal="rise">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

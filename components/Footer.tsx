import { CurrentYear } from "@/components/ui/CurrentYear";
import { LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import { Mail } from "lucide-react";
import { getEmailHref, getExternalHref, getWhatsAppHref, navItems, siteConfig } from "@/lib/site-config";

export function Footer() {
  const email = getEmailHref();
  const linkedin = getExternalHref(siteConfig.linkedinUrl);
  const whatsapp = getWhatsAppHref();
  const socials = [
    { label: "Email", href: email, icon: <Mail className="size-4" aria-hidden="true" />, external: false },
    { label: "LinkedIn", href: linkedin, icon: <LinkedinIcon className="size-4" />, external: true },
    { label: "WhatsApp", href: whatsapp, icon: <WhatsappIcon className="size-4" />, external: true },
  ].filter((item) => item.href);

  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold">{siteConfig.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{siteConfig.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-medium">Navigate</p>
          <ul className="mt-3 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-muted transition hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {socials.length > 0 ? (
          <div>
            <p className="text-sm font-medium">Connect</p>
            <ul className="mt-3 space-y-2">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg"
                  >
                    {item.icon}
                    {item.label}
                    {item.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      <div className="border-t border-line/70 py-6 text-center text-sm text-muted">
        &copy; <CurrentYear fallback={new Date().getFullYear()} /> {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}

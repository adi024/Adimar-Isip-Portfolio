import Link from "next/link";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { getCvHref, getEmailHref, getExternalHref, getWhatsAppHref, navItems, siteConfig } from "@/lib/site-config";

export function Footer() {
  const links = [
    { label: "Email", href: getEmailHref(), external: false },
    { label: "LinkedIn", href: getExternalHref(siteConfig.linkedinUrl), external: true },
    { label: "WhatsApp", href: getWhatsAppHref(), external: true },
    { label: "CV (PDF)", href: getCvHref(), external: true },
    { label: "GitHub", href: getExternalHref(siteConfig.githubUrl), external: true },
  ].filter((l) => l.href);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-lg font-medium">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-muted">{siteConfig.professionalTitle}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-muted hover:text-fg">
              {item.label}
            </Link>
          ))}
          <Link href="/#contact" className="text-muted hover:text-fg">
            Contact
          </Link>
        </nav>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="text-muted hover:text-fg"
              >
                {l.label}
                {l.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-subtle sm:px-8 md:flex-row md:justify-between">
          <p>&copy; <CurrentYear fallback={new Date().getFullYear()} /> {siteConfig.name}. Built with Next.js using AI-assisted coding, deployed on Vercel.</p>
          <Link href="/privacy" className="hover:text-fg">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

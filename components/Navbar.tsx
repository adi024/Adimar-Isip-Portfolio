"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LinkButton } from "@/components/ui/LinkButton";
import { navItems, siteConfig } from "@/lib/site-config";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const home = usePathname() === "/";

  // On the home page the bar sits clear over the light canvas (dark text, via .well), then turns to dark glass once you scroll.
  useEffect(() => {
    if (!home) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const close = () => setOpen(false);
  const clear = home && !scrolled && !open;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,color] duration-[var(--dur-long)] ease-[var(--ease-out)] ${
        clear
          ? "well !bg-transparent border-transparent text-fg"
          : "glass-bar border-line text-fg"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label={`${siteConfig.name}, back to top`} className="flex items-center gap-2.5 rounded-lg">
          <span className="size-2 rounded-full bg-accent-2" aria-hidden="true" />
          <span className="font-display text-lg font-medium tracking-[-0.01em]">{siteConfig.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`rounded-full px-3 py-2 text-sm transition-colors duration-[var(--dur-short)] ${
                  "text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden lg:block">
            <LinkButton href="/#contact" className="!min-h-10 !px-4 !py-2 !text-sm">
              Let&apos;s Work Together
            </LinkButton>
          </span>
          <button
            ref={toggleRef}
            type="button"
            className={`grid size-11 place-items-center rounded-full border transition-colors lg:hidden ${
              "border-line-strong hover:bg-navy-800"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-navy-950 text-fg lg:hidden">
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                className="block rounded-lg px-3 py-3 text-base text-muted transition-colors hover:bg-navy-800 hover:text-fg"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="/#contact"
              onClick={close}
              className="flex min-h-11 w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-ink"
            >
              Let&apos;s Work Together
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LinkButton } from "@/components/ui/LinkButton";
import { navItems, siteConfig } from "@/lib/site-config";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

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

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-navy-950/85 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.name}, back to top`}
          className="flex items-center gap-3 rounded-lg"
        >
          <span className="font-display text-lg font-semibold tracking-tight">{siteConfig.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks()}
        </ul>

        <div className="flex items-center gap-2">
          <LinkButton href="/#contact" className="hidden !px-4 !py-2 lg:inline-flex">
            Let&apos;s Work Together
          </LinkButton>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-10 place-items-center rounded-lg border border-line-strong text-fg transition hover:bg-navy-800 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-navy-950 lg:hidden">
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                className="block rounded-lg px-3 py-3 text-base text-muted transition hover:bg-navy-800 hover:text-fg"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="/#contact"
              onClick={close}
              className="flex w-full items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-medium text-navy-950"
            >
              Let&apos;s Work Together
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

function navLinks() {
  return navItems.map((item) => (
    <li key={item.href}>
      <Link
        href={item.href}
        className="rounded-lg px-3 py-2 text-sm text-muted transition hover:text-fg"
      >
        {item.label}
      </Link>
    </li>
  ));
}

"use client";

import { useEffect, useState } from "react";
import { LinkButton } from "@/components/ui/LinkButton";
import { siteConfig } from "@/lib/site-config";

interface HireBarProps {
  /** Where the button goes: the contact form, with a project type filled in on project pages. */
  href: string;
  /** The section that asks for work itself. From there down the bar steps aside. */
  endId: string;
}

/**
 * Phones and tablets only: keeps the way to contact me on screen once the first screen has scrolled away.
 * It steps aside for any section that already asks (data-hire), and while a form field is being filled in,
 * so it never sits on top of the keyboard or a second copy of the same button.
 */
export function HireBar({ href, endId }: HireBarProps) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const end = document.getElementById(endId)?.getBoundingClientRect().top ?? Infinity;
      const asking = [...document.querySelectorAll("[data-hire]")].some((el) => {
        const box = el.getBoundingClientRect();
        return box.top < height && box.bottom > 0;
      });
      const typing = document.activeElement?.matches("input, select, textarea") ?? false;
      setShown(window.scrollY > height * 0.8 && end > height && !asking && !typing);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    document.addEventListener("focusin", queue);
    document.addEventListener("focusout", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      document.removeEventListener("focusin", queue);
      document.removeEventListener("focusout", queue);
    };
  }, [endId]);

  return (
    <div
      data-hire-bar
      inert={!shown}
      className={`glass-bar fixed inset-x-0 bottom-0 z-40 border-t border-line pb-[env(safe-area-inset-bottom)] transition-[translate,visibility] duration-[var(--dur-long)] ease-[var(--ease-out)] motion-reduce:transition-none lg:hidden ${
        shown ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <p className="text-balance text-sm leading-snug text-fg">{siteConfig.availability}</p>
        <LinkButton href={href} className="shrink-0">
          Hire me
        </LinkButton>
      </div>
    </div>
  );
}

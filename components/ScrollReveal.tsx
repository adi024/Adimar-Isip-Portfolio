"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Counts everything above the screen as reached, so a fast jump up or down the page is never missed. */
const ABOVE = "1000000px";

/**
 * Two observers for the whole site, mounted once in the layout.
 * Elements marked [data-reveal="..."] play their entrance each time the visitor scrolls down to them; the kinds are in globals.css.
 *  - data-seen="no": below the screen, waiting. Set again whenever scrolling back up leaves the element below.
 *  - data-seen="yes": reached. It stays settled while the visitor scrolls past it or comes back up to it.
 * Only elements below the screen are ever hidden, and only once scripts run, so nothing on screen jumps
 * and the page is complete without scripts or with reduced motion.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const reset = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) (entry.target as HTMLElement).dataset.seen = "no";
        }
      },
      { rootMargin: `${ABOVE} 0px 0px 0px` },
    );
    const play = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting && el.dataset.seen === "no") el.dataset.seen = "yes";
        }
      },
      { rootMargin: `${ABOVE} 0px -12% 0px` },
    );
    elements.forEach((el) => {
      reset.observe(el);
      play.observe(el);
    });
    return () => {
      reset.disconnect();
      play.disconnect();
      elements.forEach((el) => delete el.dataset.seen);
    };
  }, [pathname]);

  return null;
}

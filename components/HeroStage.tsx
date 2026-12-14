"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Feeds the pointer's position to the hero as --px and --py (-1 to 1 across the section),
 * and --lit (0 or 1) to the glass while the pointer is over it.
 * The photograph and the glass panel read those in globals.css. Mouse only; still under reduced motion.
 */
export function HeroStage({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let px = 0;
    let py = 0;
    const glass = el.querySelector<HTMLElement>(".hero-glass");

    const paint = () => {
      frame = 0;
      el.style.setProperty("--px", px.toFixed(3));
      el.style.setProperty("--py", py.toFixed(3));
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      px = ((event.clientX - r.left) / r.width) * 2 - 1;
      py = ((event.clientY - r.top) / r.height) * 2 - 1;
      if (glass) glass.style.setProperty("--lit", glass.contains(event.target as Node) ? "1" : "0.35");
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      px = 0;
      py = 0;
      glass?.style.setProperty("--lit", "0");
      if (!frame) frame = requestAnimationFrame(paint);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} id="home" aria-labelledby="hero-heading" className={className}>
      {children}
    </section>
  );
}

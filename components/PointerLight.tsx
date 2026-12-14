"use client";

import { useEffect } from "react";

/**
 * One listener for the whole page, mounted once in the layout.
 *  - [data-glow] cards: the hairline border lights up where the pointer is (--mx, --my).
 *  - [data-proximity] groups: each [data-node] inside gets --near (0 to 1) from how close the pointer is,
 *    so workflow steps light up as you move across them.
 * Mouse and pen only; touch screens and reduced motion get the plain hover states.
 */
export function PointerLight() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let target: Element | null = null;
    const lit = new Set<HTMLElement>();
    const REACH = 150;

    const update = () => {
      frame = 0;
      const card = target?.closest<HTMLElement>("[data-glow]");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${x - r.left}px`);
        card.style.setProperty("--my", `${y - r.top}px`);
      }
      if (still.matches) return;

      const next = new Set<HTMLElement>();
      document.querySelectorAll<HTMLElement>("[data-proximity]").forEach((group) => {
        const g = group.getBoundingClientRect();
        if (x < g.left - REACH || x > g.right + REACH || y < g.top - REACH || y > g.bottom + REACH) return;
        group.querySelectorAll<HTMLElement>("[data-node]").forEach((node) => {
          const r = node.getBoundingClientRect();
          const dx = Math.max(r.left - x, 0, x - r.right);
          const dy = Math.max(r.top - y, 0, y - r.bottom);
          const near = Math.max(0, 1 - Math.hypot(dx, dy) / REACH);
          if (near > 0) {
            node.style.setProperty("--near", near.toFixed(3));
            next.add(node);
          }
        });
      });
      lit.forEach((node) => {
        if (!next.has(node)) node.style.setProperty("--near", "0");
      });
      lit.clear();
      next.forEach((node) => lit.add(node));
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      target = event.target instanceof Element ? event.target : null;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

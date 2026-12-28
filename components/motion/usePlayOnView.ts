"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";

interface Options {
  /** Length of the animation in milliseconds. */
  ms: number;
  /** Draws the picture at t, from 0 (start) to 1 (finished). Must be a stable function. */
  scene: (t: number) => string;
}

/**
 * Plays a drawn scene each time the visitor scrolls down to it, like the other entrances on the site (ScrollReveal.tsx).
 * The page is served with the finished picture, so it is complete without scripts and stays still with reduced motion.
 * Returns the function that plays it again.
 */
export function usePlayOnView(ref: RefObject<SVGGElement | null>, { ms, scene }: Options) {
  const replay = useRef<() => void>(() => {});

  useEffect(() => {
    const group = ref.current;
    const svg = group?.ownerSVGElement;
    if (!group || !svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let armed = true;
    const draw = (t: number) => {
      group.innerHTML = scene(t);
    };
    const wait = () => {
      cancelAnimationFrame(frame);
      armed = true;
      draw(0);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      armed = false;
      let start = 0;
      const tick = (now: number) => {
        start ||= now;
        const t = Math.min(1, (now - start) / ms);
        draw(t);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    replay.current = run;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) wait();
        else if (armed && entry.intersectionRatio >= 0.35) run();
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(svg);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      replay.current = () => {};
      draw(1);
    };
  }, [ref, ms, scene]);

  return useCallback(() => replay.current(), []);
}

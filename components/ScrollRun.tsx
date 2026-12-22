"use client";

import { useEffect, useRef, type ComponentProps } from "react";

const HUMAN_HOLD = 900;
/** Counts everything above the screen as reached, so a fast jump up or down the page is never missed. */
const ABOVE = "1000000px";

interface ScrollRunProps extends ComponentProps<"ol"> {
  /** Milliseconds from one step to the next. Matches --run-pace, the time the wire takes to draw. */
  pace?: number;
}

/**
 * Lights the workflow steps inside it in order as the visitor scrolls to them,
 * and starts over when scrolling back up leaves the whole workflow below the screen.
 * Each step is an element with [data-step]; "human" steps hold for a moment, the way the real run waits for me.
 *  - data-state="lit": the run has passed this step. "on": it is here now.
 *  - data-sent: the wire below this step has drawn down to the next one.
 * It only adds colour. Without scripts, or with reduced motion, the steps look the way they always did.
 */
export function ScrollRun({ pace = 380, style, children, ...rest }: ScrollRunProps) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));
    if (steps.length === 0) return;

    let reached = -1; // furthest step the visitor has scrolled to
    let current = -1; // step the run is on
    let timer = 0;

    const light = (index: number) => {
      if (current >= 0) steps[current].dataset.state = "lit";
      current = index;
      steps[index].dataset.state = "on";
    };

    const advance = () => {
      timer = 0;
      if (current >= reached) return;
      const from = steps[current];
      if (from) from.dataset.sent = "";
      // Steps already scrolled past don't keep the rest waiting.
      const passed = from ? from.getBoundingClientRect().bottom < 0 : false;
      timer = window.setTimeout(
        () => {
          light(current + 1);
          const hold = steps[current].dataset.step === "human" && !passed ? HUMAN_HOLD : 0;
          timer = window.setTimeout(advance, hold);
        },
        !from || passed ? 0 : pace,
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) reached = Math.max(reached, steps.indexOf(entry.target as HTMLElement));
        }
        if (!timer) advance();
      },
      { rootMargin: `${ABOVE} 0px -30% 0px` },
    );
    steps.forEach((step) => observer.observe(step));

    const reset = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) return;
        window.clearTimeout(timer);
        timer = 0;
        reached = current = -1;
        steps.forEach((step) => {
          delete step.dataset.state;
          delete step.dataset.sent;
        });
      },
      { rootMargin: `${ABOVE} 0px 0px 0px` },
    );
    reset.observe(root);

    return () => {
      observer.disconnect();
      reset.disconnect();
      window.clearTimeout(timer);
    };
  }, [pace]);

  return (
    <ol ref={ref} style={{ ...style, ["--run-pace" as string]: `${pace}ms` }} {...rest}>
      {children}
    </ol>
  );
}

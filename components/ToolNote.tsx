"use client";

import { useEffect, useRef } from "react";

/**
 * The short note shown above a tool pill on hover or tap.
 * It opens to the right of the pill, or to the left when the pill sits near the
 * right edge of the screen, so the note is never cut off and never widens the page.
 */
export function ToolNote({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.left = "0";
      el.style.right = "auto";
      const margin = 8;
      if (el.getBoundingClientRect().right > document.documentElement.clientWidth - margin) {
        el.style.left = "auto";
        el.style.right = "0";
      }
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <span
      ref={ref}
      role="tooltip"
      className="tool-note pointer-events-none absolute bottom-full left-0 z-20 mb-2 w-max max-w-[12rem] sm:max-w-[15rem] rounded-lg border border-line-strong bg-panel-800 px-3 py-2 text-xs leading-snug text-fg shadow-lg"
    >
      {text}
    </span>
  );
}

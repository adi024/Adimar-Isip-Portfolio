"use client";

import { useEffect, useRef } from "react";

/**
 * The section title. Every letter arrives its own way: the first "o" rolls in and turns into a play button,
 * the second is a nut that screws itself down. Plays on the way down the page, and again when the menu item is chosen.
 */
export function MotionTitle({ id }: { id: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = ref.current;
    if (!title || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let observer: IntersectionObserver | undefined;
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest?.("a")?.hash !== "#motion") return;
      observer?.disconnect();
      title.dataset.seen = "no";
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          title.dataset.seen = "yes";
          observer?.disconnect();
        },
        { threshold: 0.3 },
      );
      observer.observe(title);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      observer?.disconnect();
    };
  }, []);

  return (
    <h2 ref={ref} id={id} data-reveal="title" aria-label="Motion graphics" className="motion-title">
      <span aria-hidden="true" className="block">
        <span className="lt lt-drop">M</span>
        <svg viewBox="-50 -50 100 100" className="lt lt-roll">
          <circle r="49" fill="var(--color-accent-deep)" />
          <path className="lt-play" d="M27 0L-15 24V-24Z" fill="var(--color-sunset)" stroke="var(--color-sunset)" strokeWidth="6" strokeLinejoin="round" />
        </svg>
        <span className="lt lt-grow">t</span>
        <span className="lt lt-drop">i</span>
        <svg viewBox="-50 -50 100 100" className="lt lt-screw">
          <path fillRule="evenodd" d="M50 0L25 43.3H-25L-50 0L-25 -43.3H25ZM23 0A23 23 0 1 0 -23 0A23 23 0 1 0 23 0Z" fill="var(--color-sunset-hot)" />
        </svg>
        <span className="lt lt-swing">n</span>
      </span>
      <span aria-hidden="true" className="block">
        {[..."graphics"].map((letter, i) => (
          <span key={i} className="lt lt-wave" style={{ ["--i" as string]: i }}>
            {letter}
          </span>
        ))}
      </span>
    </h2>
  );
}

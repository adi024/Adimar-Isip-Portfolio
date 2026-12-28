"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/**
 * A box that knows how far it has travelled up the screen: --p runs from 0 (entering at the bottom) to 1 (gone at the top).
 * Styles in motion.css use it to move things with the scroll. With reduced motion --p is never set and the styles use their resting value.
 */
export function ScrollVar(props: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const p = (window.innerHeight - box.top) / (window.innerHeight + box.height);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      window.removeEventListener("scroll", onScroll);
      if (entry.isIntersecting) window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    });
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      el.style.removeProperty("--p");
    };
  }, []);

  return <div {...props} ref={ref} />;
}

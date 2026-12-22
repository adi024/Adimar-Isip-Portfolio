import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Extra content placed to the right of the heading on wide screens. */
  aside?: ReactNode;
}

export function Section({ id, title, intro, children, className = "", aside }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-20 sm:py-28 lg:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 id={headingId} data-reveal="rise" className="text-balance text-[length:var(--text-section)] leading-[1.06]">
              {title}
            </h2>
            {intro ? <div data-reveal="rise" style={{ ["--i" as string]: 1 }} className="mt-5 max-w-[60ch] text-pretty text-lg leading-relaxed text-muted">{intro}</div> : null}
          </div>
          {aside ? <div className="shrink-0">{aside}</div> : null}
        </header>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

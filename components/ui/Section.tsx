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
    <section id={id} aria-labelledby={headingId} className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id={headingId} className="text-balance text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">
              {title}
            </h2>
            {intro ? <div className="mt-4 text-pretty text-lg leading-relaxed text-muted">{intro}</div> : null}
          </div>
          {aside ? <div className="shrink-0">{aside}</div> : null}
        </header>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

interface LinkButtonProps {
  /** When undefined the button is shown as disabled, never as a dead link. */
  href?: string;
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition duration-200";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-ink-950 shadow-[0_8px_24px_-10px_rgb(77_141_255/0.7)] hover:-translate-y-0.5 hover:bg-[#6fa3ff]",
  secondary:
    "border border-line-strong bg-ink-800/70 text-fg hover:-translate-y-0.5 hover:border-accent/60 hover:bg-ink-700",
};

export function LinkButton({
  href,
  variant = "primary",
  external = false,
  children,
  className = "",
}: LinkButtonProps) {
  const styles = `${base} ${variants[variant]} ${className}`;

  if (!href) {
    return (
      <span
        aria-disabled="true"
        className={`${base} border border-line bg-ink-800/40 text-muted ${className} cursor-not-allowed`}
      >
        {children}
      </span>
    );
  }

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <a href={href} className={styles}>
      {children}
    </a>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet";

interface LinkButtonProps {
  /** When undefined the button is not rendered as a link, never as a dead link. */
  href?: string;
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
  className?: string;
}

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.95rem] font-medium transition-[background-color,border-color,color,translate] duration-[var(--dur-short)] ease-[var(--ease-out)] active:translate-y-px";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hi",
  secondary: "border border-line-strong text-fg hover:border-fg/60 hover:bg-fg/5",
  quiet: "min-h-0 rounded-none px-0 py-0 text-accent-soft underline-offset-4 hover:underline",
};

export function LinkButton({ href, variant = "primary", external = false, children, className = "" }: LinkButtonProps) {
  const styles = `${base} ${variants[variant]} ${className}`;
  if (!href) return null;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("mailto:") || href.startsWith("#")) {
    return (
      <a href={href} className={styles}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}

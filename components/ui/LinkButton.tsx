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
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[0.95rem] font-semibold transition-colors duration-150";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-navy-950 hover:bg-accent-soft",
  secondary: "border border-line-strong text-fg hover:border-accent/70 hover:bg-navy-800",
  quiet: "px-0 py-0 text-accent-soft underline-offset-4 hover:underline",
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

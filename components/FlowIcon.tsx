import { Bot, CircleCheck, Filter, Plug, UserCheck, Zap } from "lucide-react";
import type { NodeKind } from "@/data/projects";

/** Periwinkle marks what the machine does on its own; apricot marks the step a person owns. */
export const kindMeta: Record<NodeKind, { name: string; tile: string; Icon: typeof Zap }> = {
  trigger: { name: "Trigger", tile: "bg-accent/10 text-accent ring-accent/40", Icon: Zap },
  app: { name: "App step", tile: "bg-fg/[0.07] text-fg ring-fg/15", Icon: Plug },
  ai: { name: "AI step", tile: "bg-accent text-accent-ink ring-accent", Icon: Bot },
  logic: { name: "Check or rule", tile: "bg-fg/[0.04] text-muted ring-fg/10", Icon: Filter },
  human: { name: "Human approval", tile: "bg-accent-2 text-accent-ink ring-accent-2", Icon: UserCheck },
  output: { name: "Result", tile: "bg-fg/[0.04] text-muted ring-fg/10", Icon: CircleCheck },
};

export function FlowIcon({ kind, size = "md" }: { kind: NodeKind; size?: "sm" | "md" }) {
  const { tile, Icon } = kindMeta[kind];
  const box = size === "sm" ? "size-7 rounded-md" : "size-9 rounded-lg";
  const icon = size === "sm" ? "size-3.5" : "size-4";
  return (
    <span className={`grid shrink-0 place-items-center ring-1 ring-inset ${box} ${tile}`} aria-hidden="true">
      <Icon className={icon} strokeWidth={1.75} />
    </span>
  );
}

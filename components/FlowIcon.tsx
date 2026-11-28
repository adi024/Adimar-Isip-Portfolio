import { CircleCheck, Filter, Plug, Sparkles, UserCheck, Zap } from "lucide-react";
import type { NodeKind } from "@/data/projects";

export const kindMeta: Record<NodeKind, { name: string; tile: string; Icon: typeof Zap }> = {
  trigger: { name: "Trigger", tile: "bg-blue/15 text-blue-soft ring-blue/30", Icon: Zap },
  app: { name: "App step", tile: "bg-white/[0.06] text-fg ring-white/15", Icon: Plug },
  ai: { name: "AI step", tile: "bg-violet/15 text-violet ring-violet/35", Icon: Sparkles },
  logic: { name: "Check or rule", tile: "bg-white/[0.04] text-muted ring-white/10", Icon: Filter },
  human: { name: "Human approval", tile: "bg-live/10 text-live ring-live/30", Icon: UserCheck },
  output: { name: "Result", tile: "bg-white/[0.04] text-muted ring-white/10", Icon: CircleCheck },
};

export function FlowIcon({ kind, size = "md" }: { kind: NodeKind; size?: "sm" | "md" }) {
  const { tile, Icon } = kindMeta[kind];
  const box = size === "sm" ? "size-7 rounded-md" : "size-9 rounded-lg";
  const icon = size === "sm" ? "size-3.5" : "size-4";
  return (
    <span className={`grid shrink-0 place-items-center ring-1 ring-inset ${box} ${tile}`} aria-hidden="true">
      <Icon className={icon} strokeWidth={2} />
    </span>
  );
}

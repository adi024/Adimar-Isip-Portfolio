import type { ProjectStatus } from "@/data/projects";

const meta: Record<ProjectStatus, { label: string; dot: string; text: string }> = {
  live: { label: "Live", dot: "bg-accent", text: "text-accent-soft" },
  tested: { label: "Tested, not switched on", dot: "border-2 border-accent", text: "text-fg" },
  built: { label: "Built", dot: "bg-fg/70", text: "text-fg" },
  concept: { label: "Concept, not built yet", dot: "border-2 border-subtle", text: "text-muted" },
};

export function statusLabel(status: ProjectStatus) {
  return meta[status].label;
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const m = meta[status];
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-medium ${m.text}`}>
      <span className={`size-2 rounded-full ${m.dot}`} aria-hidden="true" />
      {m.label}
    </span>
  );
}

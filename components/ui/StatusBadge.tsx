import type { ProjectStatus } from "@/data/projects";

/** Periwinkle: running. Periwinkle also marks work that ran live; apricot: built and tested, not switched on. */
const meta: Record<ProjectStatus, { label: string; mark: string; text: string }> = {
  live: { label: "Live", mark: "bg-accent", text: "text-accent-soft" },
  paused: { label: "Ran live, Nov–Dec 2026", mark: "bg-accent", text: "text-accent-soft" },
  tested: { label: "Tested, not switched on", mark: "bg-accent-2", text: "text-accent-2" },
  built: { label: "Built", mark: "bg-fg/60", text: "text-fg" },
  concept: { label: "Concept, not built yet", mark: "border border-subtle", text: "text-muted" },
};

export function statusLabel(status: ProjectStatus) {
  return meta[status].label;
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const m = meta[status];
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-medium ${m.text}`}>
      <span className={`size-2 rounded-full ${m.mark}`} aria-hidden="true" />
      {m.label}
    </span>
  );
}

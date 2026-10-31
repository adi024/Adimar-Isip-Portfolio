import { statusMeta, type ProjectStatus } from "@/data/projects";

const styles: Record<ProjectStatus, string> = {
  "planned-demo": "border-amber/40 bg-amber/10 text-amber",
  "in-development": "border-accent/40 bg-accent/10 text-accent",
  "completed-demo": "border-teal/40 bg-teal/10 text-teal",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {statusMeta[status].label}
    </span>
  );
}

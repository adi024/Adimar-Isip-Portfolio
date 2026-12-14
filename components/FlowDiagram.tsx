import { FlowIcon, kindMeta } from "@/components/FlowIcon";
import type { FlowNode, FlowStage, NodeKind } from "@/data/projects";

interface FlowDiagramProps {
  stages: FlowStage[];
  title: string;
  caption?: string;
}

/**
 * A workflow drawn as a vertical rail of numbered steps.
 * Stages with several nodes are shown side by side: either alternative paths
 * (when the nodes have branch labels) or several tools used at that step.
 */
export function FlowDiagram({ stages, title, caption }: FlowDiagramProps) {
  const kinds = Array.from(new Set(stages.flat().map((n) => n.kind))) as NodeKind[];

  return (
    <figure className="canvas-dots rounded-[var(--radius-card)] border border-line p-5 sm:p-7">
      <figcaption className="sr-only">{title}</figcaption>
      <ol data-proximity className="relative space-y-4">
        {stages.map((stage, i) => (
          <li key={i} className="relative grid grid-cols-[2rem_1fr] gap-3 sm:gap-4">
            {/* rail */}
            <div className="relative flex justify-center">
              <span className="relative z-10 mt-3 grid size-7 place-items-center rounded-full border border-line-strong bg-navy-950 text-xs font-medium text-muted">
                {i + 1}
              </span>
              {i < stages.length - 1 ? (
                <span className="absolute left-1/2 top-10 -bottom-4 w-px -translate-x-1/2 bg-line-strong" aria-hidden="true" />
              ) : null}
            </div>
            <div className={stage.length > 1 ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]" : ""}>
              {stage.map((node) => (
                <FlowNodeCard key={node.label} node={node} />
              ))}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs text-muted">
        {kinds.map((k) => (
          <span key={k} className="inline-flex items-center gap-2">
            <FlowIcon kind={k} size="sm" />
            {kindMeta[k].name}
          </span>
        ))}
      </div>
      {caption ? <p className="mt-3 text-sm text-subtle">{caption}</p> : null}
    </figure>
  );
}

function FlowNodeCard({ node }: { node: FlowNode }) {
  return (
    <div data-node className="rounded-xl border bg-panel-800 p-3.5">
      {node.branch ? <p className="mb-2 text-xs font-medium text-accent-2">If: {node.branch.toLowerCase()}</p> : null}
      <div className="flex items-start gap-3">
        <FlowIcon kind={node.kind} />
        <div className="min-w-0">
          <p className="font-medium leading-snug">{node.label}</p>
          <p className="mt-0.5 text-sm leading-snug text-muted">{node.detail}</p>
        </div>
      </div>
    </div>
  );
}

import { Filter, Sparkles, Send, Webhook, type LucideIcon } from "lucide-react";

interface VisualNode {
  id: string;
  x: number;
  y: number;
  label: string;
  title: string;
  note: string;
  Icon: LucideIcon;
  stroke: string;
  iconBg: string;
  iconColor: string;
  labelFill: string;
}

const NODE_W = 220;
const NODE_H = 84;

const nodes: VisualNode[] = [
  {
    id: "trigger",
    x: 12,
    y: 16,
    label: "Trigger",
    title: "New submission",
    note: "Webhook receives data",
    Icon: Webhook,
    stroke: "stroke-accent/50",
    iconBg: "fill-accent/15",
    iconColor: "text-accent",
    labelFill: "fill-accent",
  },
  {
    id: "process",
    x: 248,
    y: 144,
    label: "Process data",
    title: "Validate fields",
    note: "Check, clean, map",
    Icon: Filter,
    stroke: "stroke-sky-400/50",
    iconBg: "fill-sky-400/15",
    iconColor: "text-sky-300",
    labelFill: "fill-sky-300",
  },
  {
    id: "ai",
    x: 12,
    y: 272,
    label: "AI or logic",
    title: "Classify and draft",
    note: "Rules plus an AI model",
    Icon: Sparkles,
    stroke: "stroke-violet/55",
    iconBg: "fill-violet/15",
    iconColor: "text-violet",
    labelFill: "fill-violet",
  },
  {
    id: "action",
    x: 248,
    y: 400,
    label: "Action",
    title: "Update and notify",
    note: "Sheet row, then email",
    Icon: Send,
    stroke: "stroke-teal/50",
    iconBg: "fill-teal/15",
    iconColor: "text-teal",
    labelFill: "fill-teal",
  },
];

/** Connector from the bottom centre of one node to the top centre of the next. */
function connector(from: VisualNode, to: VisualNode) {
  const x1 = from.x + NODE_W / 2;
  const y1 = from.y + NODE_H;
  const x2 = to.x + NODE_W / 2;
  const y2 = to.y;
  const mid = (y2 - y1) / 2;
  return `M${x1} ${y1} C${x1} ${y1 + mid}, ${x2} ${y2 - mid}, ${x2} ${y2}`;
}

export function WorkflowVisual() {
  return (
    <figure className="relative mx-auto w-full max-w-[34rem]">
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-ink-900/80 shadow-[0_30px_80px_-40px_rgb(77_141_255/0.45)]">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </div>
          <p className="text-xs text-muted">Example workflow (illustrative)</p>
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-teal" />
            Sketch
          </span>
        </div>

        <svg
          viewBox="0 0 480 500"
          role="img"
          aria-label="Automation workflow diagram: a trigger receives data, the data is processed and validated, an AI or logic step classifies it and drafts a response, and an action updates a spreadsheet and sends a notification."
          className="block h-auto w-full"
        >
          {nodes.slice(0, -1).map((node, index) => (
            <g key={`link-${node.id}`}>
              <path
                d={connector(node, nodes[index + 1])}
                fill="none"
                className="flow-line stroke-line-strong"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx={node.x + NODE_W / 2} cy={node.y + NODE_H} r="4" className="fill-line-strong" />
              <circle cx={nodes[index + 1].x + NODE_W / 2} cy={nodes[index + 1].y} r="4" className="fill-line-strong" />
            </g>
          ))}

          {nodes.map((node) => (
            <g key={node.id}>
              <rect
                x={node.x}
                y={node.y}
                width={NODE_W}
                height={NODE_H}
                rx="16"
                strokeWidth="1.5"
                className={`fill-ink-800 ${node.stroke}`}
              />
              <rect
                x={node.x + 14}
                y={node.y + 26}
                width="32"
                height="32"
                rx="9"
                className={node.iconBg}
              />
              <node.Icon
                x={node.x + 22}
                y={node.y + 34}
                width={16}
                height={16}
                className={node.iconColor}
                aria-hidden="true"
              />
              <text x={node.x + 58} y={node.y + 29} fontSize="11.5" fontWeight="500" className={node.labelFill}>
                {node.label}
              </text>
              <text x={node.x + 58} y={node.y + 49} fontSize="15" fontWeight="600" className="fill-fg">
                {node.title}
              </text>
              <text x={node.x + 58} y={node.y + 68} fontSize="12" className="fill-muted">
                {node.note}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">
        A simplified sketch of how I think about automation: trigger, process, decide, act.
      </figcaption>
    </figure>
  );
}

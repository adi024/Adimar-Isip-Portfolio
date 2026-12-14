/**
 * The hero's backdrop: n8n's light canvas, with two of the site's real workflows running on it.
 * Top row: the lead capture flow. It lights up step by step, holds on the Telegram review (the step a person owns),
 * then carries on and hands off down the right edge. Left edge and bottom row: the appointment reminders flow.
 * Pure SVG and CSS (see .hero-flow in globals.css), so it shows with scripting off;
 * under reduced motion it rests on one frame of the run.
 */

type Glyph = "webhook" | "branch" | "sheet" | "score" | "ai" | "human" | "mail" | "clock" | "done" | "code" | "merge";

type FlowNode = {
  id: string;
  x: number;
  y: number;
  glyph: Glyph;
  /** Seconds into the 12s run when this node lights. */
  at: number;
  /** Lit in the reduced-motion rest frame. */
  rest?: boolean;
};

const S = 26; // half the node size
const STEP = 0.45; // seconds between columns

const top = 150;
const low = 700;

const nodes: FlowNode[] = [
  // Lead capture with AI reply and approval, left to right along the top
  { id: "t1", x: 70, y: top, glyph: "webhook", at: 0, rest: true },
  { id: "t2", x: 195, y: top, glyph: "branch", at: STEP, rest: true },
  { id: "t3", x: 320, y: top - 65, glyph: "code", at: STEP * 2, rest: true },
  { id: "t4", x: 320, y: top + 65, glyph: "score", at: STEP * 2, rest: true },
  { id: "t5", x: 445, y: top, glyph: "sheet", at: STEP * 3, rest: true },
  { id: "t6", x: 570, y: top, glyph: "ai", at: STEP * 4, rest: true },
  { id: "t7", x: 695, y: top, glyph: "human", at: STEP * 5, rest: true },
  { id: "t8", x: 820, y: top - 65, glyph: "mail", at: STEP * 9 },
  { id: "t9", x: 820, y: top + 65, glyph: "ai", at: STEP * 9 },
  { id: "t10", x: 945, y: top, glyph: "merge", at: STEP * 10 },
  { id: "t11", x: 1070, y: top, glyph: "sheet", at: STEP * 11 },
  { id: "t12", x: 1195, y: top, glyph: "mail", at: STEP * 12 },
  { id: "t13", x: 1320, y: top, glyph: "done", at: STEP * 13 },
  // Hand-off down the right edge
  { id: "r1", x: 1385, y: 330, glyph: "code", at: STEP * 14 },
  { id: "r2", x: 1385, y: 500, glyph: "sheet", at: STEP * 15 },
  // Appointment reminders: a schedule down the left edge, then along the bottom
  { id: "l1", x: 60, y: 360, glyph: "clock", at: STEP * 2, rest: true },
  { id: "l2", x: 60, y: 530, glyph: "sheet", at: STEP * 3, rest: true },
  { id: "b1", x: 190, y: low, glyph: "branch", at: STEP * 4, rest: true },
  { id: "b2", x: 315, y: low - 60, glyph: "code", at: STEP * 5, rest: true },
  { id: "b3", x: 315, y: low + 60, glyph: "code", at: STEP * 5, rest: true },
  { id: "b4", x: 440, y: low, glyph: "merge", at: STEP * 6, rest: true },
  { id: "b5", x: 565, y: low, glyph: "mail", at: STEP * 7 },
  { id: "b6", x: 690, y: low - 60, glyph: "sheet", at: STEP * 8 },
  { id: "b7", x: 690, y: low + 60, glyph: "mail", at: STEP * 8 },
  { id: "b8", x: 815, y: low, glyph: "merge", at: STEP * 9 },
  { id: "b9", x: 940, y: low, glyph: "clock", at: STEP * 10 },
  { id: "b10", x: 1065, y: low, glyph: "mail", at: STEP * 11 },
  { id: "b11", x: 1190, y: low, glyph: "sheet", at: STEP * 12 },
  { id: "b12", x: 1320, y: low, glyph: "done", at: STEP * 16 },
];

const edges: [string, string][] = [
  ["t1", "t2"], ["t2", "t3"], ["t2", "t4"], ["t3", "t5"], ["t4", "t5"], ["t5", "t6"], ["t6", "t7"],
  ["t7", "t8"], ["t7", "t9"], ["t8", "t10"], ["t9", "t10"], ["t10", "t11"], ["t11", "t12"], ["t12", "t13"],
  ["t13", "r1"], ["r1", "r2"], ["r2", "b12"],
  ["l1", "l2"], ["l2", "b1"], ["b1", "b2"], ["b1", "b3"], ["b2", "b4"], ["b3", "b4"], ["b4", "b5"],
  ["b5", "b6"], ["b5", "b7"], ["b6", "b8"], ["b7", "b8"], ["b8", "b9"], ["b9", "b10"], ["b10", "b11"], ["b11", "b12"],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

/** Right port to left port; when the next node sits mostly below, bottom port to top (or left) port instead. */
function edgePath(a: FlowNode, b: FlowNode) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (Math.abs(dy) > Math.abs(dx)) {
    const y1 = a.y + S;
    if (dx > 40) {
      const x2 = b.x - S;
      return `M${a.x} ${y1} C${a.x} ${b.y} ${a.x} ${b.y} ${x2} ${b.y}`;
    }
    const y2 = b.y - S;
    const bend = (y2 - y1) / 2;
    return `M${a.x} ${y1} C${a.x} ${y1 + bend} ${b.x} ${y2 - bend} ${b.x} ${y2}`;
  }
  if (dx < 0) {
    // Coming back in from the right edge: into the node's right port.
    const x1 = a.x;
    const y1 = a.y + S;
    const x2 = b.x + S;
    return `M${x1} ${y1} C${x1} ${b.y} ${x1} ${b.y} ${x2} ${b.y}`;
  }
  const x1 = a.x + S;
  const x2 = b.x - S;
  const bend = Math.max(30, (x2 - x1) / 2);
  return `M${x1} ${a.y} C${x1 + bend} ${a.y} ${x2 - bend} ${b.y} ${x2} ${b.y}`;
}

function GlyphMark({ glyph }: { glyph: Glyph }) {
  switch (glyph) {
    case "webhook":
      return (
        <>
          <circle cx="0" cy="-5.5" r="3.2" />
          <circle cx="-6.5" cy="5.5" r="3.2" />
          <circle cx="6.5" cy="5.5" r="3.2" />
          <path d="M-1.4 -2.8 L-5 2.8 M1.4 -2.8 L5 2.8 M-3.3 5.5 H3.3" />
        </>
      );
    case "branch":
      return <path d="M-8 0 H-2 M-2 0 C2 0 2 -6.5 8 -6.5 M-2 0 C2 0 2 6.5 8 6.5" />;
    case "merge":
      return <path d="M-8 -6.5 C-2 -6.5 -2 0 2 0 M-8 6.5 C-2 6.5 -2 0 2 0 H8" />;
    case "sheet":
      return (
        <>
          <rect x="-6.5" y="-8" width="13" height="16" rx="2" />
          <path d="M-6.5 -2.5 H6.5 M-6.5 2.5 H6.5 M0 -2.5 V8" />
        </>
      );
    case "score":
      return <path d="M-7 7 V2 M-2.3 7 V-2 M2.3 7 V-4.5 M7 7 V-8" />;
    case "code":
      return <path d="M-3 -6 L-8 0 L-3 6 M3 -6 L8 0 L3 6" />;
    case "ai":
      return (
        <>
          <rect x="-8" y="-5" width="16" height="12.5" rx="3.5" />
          <path d="M0 -5 V-8.5" />
          <circle cx="-3.2" cy="1.2" r="1.1" />
          <circle cx="3.2" cy="1.2" r="1.1" />
        </>
      );
    case "human":
      return <path d="M-8 -1 L8 -7 L4.5 8 L-1 2.5 Z M-1 2.5 L8 -7" />;
    case "mail":
      return (
        <>
          <rect x="-8" y="-6" width="16" height="12" rx="2" />
          <path d="M-8 -5 L0 1 L8 -5" />
        </>
      );
    case "clock":
      return (
        <>
          <circle cx="0" cy="0" r="8" />
          <path d="M0 -4.5 V0 L3.5 2.5" />
        </>
      );
    case "done":
      return <path d="M-6.5 0 L-2 4.5 L7 -4.5" />;
  }
}

export function HeroFlow() {
  return (
    <svg
      className="hero-flow-svg size-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {edges.map(([from, to]) => {
        const a = byId[from];
        const b = byId[to];
        const d = edgePath(a, b);
        const delay = { animationDelay: `${a.at + 0.2}s` };
        return (
          <g key={`${from}-${to}`}>
            <path className="flow-edge" d={d} />
            <path className={`flow-edge-lit${a.rest && b.rest ? " is-rest" : ""}`} d={d} pathLength={100} style={delay} />
            <path className="flow-pulse" d={d} pathLength={100} style={delay} />
          </g>
        );
      })}

      {nodes.map((n) => {
        const human = n.glyph === "human";
        return (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
            <rect className="flow-node" x={-S} y={-S} width={S * 2} height={S * 2} rx="12" />
            <circle className="flow-port" cx={-S} cy="0" r="3" />
            <circle className="flow-port" cx={S} cy="0" r="3" />
            <g className="flow-glyph">
              <GlyphMark glyph={n.glyph} />
            </g>
            <g
              className={`flow-lit${human ? " is-human" : ""}${n.rest ? " is-rest" : ""}`}
              style={{ animationDelay: `${n.at}s` }}
            >
              <rect x={-S} y={-S} width={S * 2} height={S * 2} rx="12" />
              <g className="flow-glyph-lit">
                <GlyphMark glyph={n.glyph} />
              </g>
              {/* n8n's finished-step badge; the review step shows a waiting dot instead. */}
              <g className="flow-badge" transform={`translate(${S - 3} ${-S + 3})`}>
                <circle r="7.5" />
                {human ? <circle className="flow-badge-mark" r="2.2" /> : <path className="flow-badge-mark" d="M-3 0 L-1 2.2 L3 -2" />}
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

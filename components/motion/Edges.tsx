import { ScrollVar } from "@/components/motion/ScrollVar";

/** The same "random" numbers every time, so the drawing never changes between the server and the browser. */
function dice(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const W = 1600;
const H = 300;

function towers(seed: number, min: number, max: number, narrow: number, wide: number) {
  const roll = dice(seed);
  const list: { x: number; w: number; h: number; roof: number; lit: string; blink: string }[] = [];
  for (let x = -10; x < W; ) {
    const w = Math.round(narrow + roll() * (wide - narrow));
    const h = Math.round(min + roll() ** 1.6 * (max - min));
    let lit = "";
    let blink = "";
    for (let wy = H - h + 16; wy < H - 14; wy += 17) {
      for (let wx = x + 9; wx < x + w - 11; wx += 13) {
        const r = roll();
        if (r < 0.34) lit += `M${wx} ${wy}h6v8h-6z`;
        else if (r < 0.42) blink += `M${wx} ${wy}h6v8h-6z`;
      }
    }
    list.push({ x, w, h, roof: Math.floor(roll() * 4), lit, blink });
    x += w + (roll() < 0.25 ? 7 : 0);
  }
  return list;
}
const NEAR = towers(77, 46, 205, 48, 92);
const FAR = towers(1234, 90, 262, 40, 78);

const body = ({ x, w: width, h, roof }: { x: number; w: number; h: number; roof: number }) => {
  const w = width + 0.8; // a hair wider, so no light shows between neighbours
  const y = H - h;
  if (roof === 1) return `M${x} ${H}V${y + 16}L${x + w} ${y}V${H}Z`;
  if (roof === 2) return `M${x} ${H}V${y + 12}h${w * 0.22}V${y}h${w * 0.56}v12h${w * 0.22}V${H}Z`;
  if (roof === 3) return `M${x} ${H}V${y}h${w / 2 - 1.5}v-24h3v24h${w / 2 - 1.5}V${H}Z`;
  return `M${x} ${H}V${y}h${w}V${H}Z`;
};

/** Room for the sky above the towers. */
const SKY = 260;
/** Stars, thick at the top of the sky and gone before the light starts. Three groups twinkle in turn. */
const STARS = (() => {
  const roll = dice(906);
  const groups = ["", "", "", ""];
  for (let i = 0; i < 90; i++) {
    const [x, y, r] = [Math.round(roll() * W), Math.round(24 - SKY + roll() ** 1.7 * 230), 1 + roll() * 1.3];
    groups[i % 4] += `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  }
  return groups;
})();
/** Thin evening clouds, pointed at both ends: [x, y, width, height, how far they drift with the scroll]. */
const CLOUDS = [[180, 8, 420, 13, 90], [330, 24, 300, 9, 60], [760, 66, 460, 14, -110], [960, 84, 270, 8, -70], [1090, -26, 330, 10, 80]] as const;

/** Into Brightkey: the dark of the last world turns to dusk, a city builds itself in front of the sun, and its windows light up. */
export function SkylineEdge() {
  return (
    <ScrollVar className="edge edge-skyline" aria-hidden="true">
      <div className="edge-sun" />
      <svg data-reveal="edge" viewBox={`0 ${-SKY} ${W} ${H + SKY}`} preserveAspectRatio="xMidYMax slice">
        {STARS.map((d, i) => (
          <path key={i} className="stars" style={{ ["--i" as string]: i }} d={d} />
        ))}
        {CLOUDS.map(([x, y, w, h, far]) => (
          <path
            key={x}
            className="cloud"
            style={{ ["--far" as string]: `${far}px` }}
            d={`M${x} ${y}C${x + w * 0.3} ${y - h} ${x + w * 0.55} ${y - h * 0.9} ${x + w} ${y}C${x + w * 0.7} ${y + h * 0.5} ${x + w * 0.35} ${y + h * 0.6} ${x} ${y}Z`}
          />
        ))}
        <g className="edge-far">
          {FAR.map((t, i) => (
            <path key={t.x} className="tower" style={{ ["--i" as string]: (i * 7) % FAR.length, ["--h" as string]: `${t.h + 30}px` }} d={body(t)} />
          ))}
        </g>
        <path className="tower" style={{ ["--i" as string]: 0, ["--h" as string]: "40px" }} d={`M0 ${H}v-26H${W}v26z`} />
        {NEAR.map((t, i) => (
          <g key={t.x} className="tower" style={{ ["--i" as string]: (i * 5) % NEAR.length, ["--h" as string]: `${t.h + 30}px` }}>
            <path d={body(t)} />
            <path className="lit" d={t.lit} />
            <path className="lit lit-blink" d={t.blink} />
          </g>
        ))}
      </svg>
    </ScrollVar>
  );
}

const BOARDS = (() => {
  const roll = dice(42);
  return Array.from({ length: 34 }, (_, i) => ({ i, tone: Math.floor(roll() * 4), lean: Math.round((roll() - 0.5) * 36), order: Math.floor(roll() * 14), grain: roll() }));
})();

/** Into the furniture films: boards drop into place, and the one bolt left over rolls away along the top. */
export function BoardsEdge() {
  return (
    <ScrollVar className="edge edge-boards" aria-hidden="true">
      <div className="edge-nut">
        <svg viewBox="-50 -50 100 100">
          <path d="M50 0L25 43.3H-25L-50 0L-25 -43.3H25Z" fill="oklch(86% 0.008 250)" />
          <path d="M50 0L25 43.3L0 0ZM-50 0L-25 -43.3L0 0Z" fill="oklch(74% 0.012 250)" />
          <path d="M25 43.3H-25L0 0Z" fill="oklch(66% 0.012 250)" />
          <circle r="31" fill="oklch(91% 0.006 250)" />
          <circle r="20" fill="oklch(29% 0.03 155)" />
        </svg>
      </div>
      <div data-reveal="edge" className="edge-row">
        {BOARDS.map(({ i, tone, lean, order, grain }) => (
          <span key={i} className="board" data-tone={tone} style={{ ["--i" as string]: order, ["--lean" as string]: `${lean}deg`, ["--grain" as string]: `${Math.round(grain * 100)}%` }} />
        ))}
      </div>
    </ScrollVar>
  );
}

/** Out of the last film: a strip of film in the colours of every world, into the sunset colour of the closing line. */
export function StripEdge() {
  return (
    <ScrollVar className="edge edge-strip" aria-hidden="true">
      <div className="strip">
        <div className="strip-run" />
      </div>
    </ScrollVar>
  );
}

import { clamp, easeBack, easeInOut, line, mix, n, part, path, shape, type Point } from "@/components/motion/draw";

/**
 * An animator's curve draws itself while one shape rides it: a dot becomes a house, then a bolt head, then a play button.
 * The house and the bolt are the two film groups below.
 */
const INK = "var(--color-well-ink)";
const DEEP = "var(--color-accent-deep)";
const HOT = "var(--color-sunset-hot)";
const BASE = 300;
const KEYS: Point[] = [[52, 244], [226, 96], [394, 214], [566, 104]];
const DRAWN = 0.84; // share of the time the playhead spends moving

const SIDES = 96;
type Outline = number[];
/** Distance from the middle to the edge of a shape, all the way round, so any shape can turn into any other. */
const outline = (corners: Point[]): Outline =>
  Array.from({ length: SIDES }, (_, i) => {
    const a = (i / SIDES) * Math.PI * 2;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    let r = 0;
    corners.forEach(([ax, ay], j) => {
      const [bx, by] = corners[(j + 1) % corners.length];
      const ex = bx - ax;
      const ey = by - ay;
      const det = ex * dy - ey * dx;
      if (Math.abs(det) < 1e-9) return;
      const s = (dx * ay - dy * ax) / det;
      const along = (ex * ay - ey * ax) / det;
      if (s >= -1e-6 && s <= 1 + 1e-6 && along > 0) r = Math.max(r, along);
    });
    return r;
  });
const ring = (count: number, r: number, turn = 0): Point[] =>
  Array.from({ length: count }, (_, i) => [r * Math.cos((i / count) * Math.PI * 2 + turn), r * Math.sin((i / count) * Math.PI * 2 + turn)] as const);
const SHAPES: Outline[] = [
  outline(ring(SIDES, 24)),
  outline([[0, -40], [38, -8], [30, -8], [30, 32], [-30, 32], [-30, -8], [-38, -8]].map(([x, y]) => [x, y] as const)),
  outline(ring(6, 38, Math.PI / 6)),
  outline([[46, 0], [-28, 42], [-28, -42]]),
];

const curveY = (x: number) => {
  const i = x >= KEYS[2][0] ? 2 : x >= KEYS[1][0] ? 1 : 0;
  return mix(KEYS[i][1], KEYS[i + 1][1], easeInOut(clamp((x - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0]))));
};
const figure = (r: Outline, x: number, y: number, sx: number, sy: number) =>
  path(r.map((v, i) => [x + sx * v * Math.cos((i / SIDES) * Math.PI * 2), y + sy * v * Math.sin((i / SIDES) * Math.PI * 2)] as const));

export function openerScene(t: number): string {
  const [x0, x1] = [KEYS[0][0], KEYS[3][0]];
  const u = part(t, 0.04, DRAWN);
  const x = mix(x0, x1, u);
  let out = "";

  // The ruler: a second is ten marks. Marks behind the playhead turn dark.
  for (let i = 0; i <= 48; i++) {
    const mx = 20 + i * 12.5;
    const long = i % 8 === 0;
    out += line(`M${n(mx)} ${BASE}v${long ? 15 : 7}`, INK, long ? 2 : 1.4, `opacity="${mx <= x + 1 ? 0.85 : 0.28}"`);
  }

  // The curve so far, with the handles an animator would pull.
  KEYS.forEach(([kx, ky], i) => {
    const on = easeBack(part(x, kx - 4, kx + 46));
    if (on <= 0 && !(i === 0)) return;
    const reach = 58 * (i === 0 ? 1 : on);
    const left = i === 0 ? 0 : reach;
    const right = i === 3 ? 0 : reach;
    out += line(`M${n(kx - left)} ${ky}H${n(kx + right)}`, INK, 1.4, 'opacity=".55"');
    [left ? kx - left : 0, right ? kx + right : 0].filter(Boolean).forEach((hx) => {
      out += `<circle cx="${n(hx)}" cy="${ky}" r="3.6" style="fill:${INK}"/>`;
    });
  });
  const trail: Point[] = [];
  for (let px = x0; px < x; px += 4) trail.push([px, curveY(px)]);
  trail.push([x, curveY(x)]);
  out += line(path(trail, false), DEEP, 5);

  // Each shape leaves its outline at its keyframe.
  KEYS.slice(0, 3).forEach(([kx, ky], i) => {
    if (x > kx + 8) out += `<path d="${figure(SHAPES[i], kx, ky, 1, 1)}" style="fill:var(--color-sunset);stroke:${DEEP};stroke-width:2.5;stroke-linejoin:round" opacity="${n(part(x, kx + 8, kx + 40))}"/>`;
  });

  // Keyframes on the ruler.
  KEYS.forEach(([kx], i) => {
    const s = 9 * easeBack(i === 3 ? part(t, DRAWN - 0.01, DRAWN + 0.08) : part(x, kx - 6, kx + 24));
    if (s > 0) out += shape(`M${kx} ${n(BASE - s)}l${n(s)} ${n(s)}l${n(-s)} ${n(s)}l${n(-s)} ${n(-s)}Z`, HOT);
  });

  // Playhead.
  const gone = part(t, DRAWN, 0.94);
  if (gone < 1) {
    out += line(`M${n(x)} 18V${BASE + 14}`, HOT, 2.5, `opacity="${n(1 - gone)}"`);
    out += shape(`M${n(x - 9)} 6h18v12l-9 9l-9 -9Z`, HOT, `opacity="${n(1 - gone)}"`);
  }

  // The rider: stretches with speed, turns into the next shape between keyframes, and lands as a play button.
  const i = x >= KEYS[2][0] ? 2 : x >= KEYS[1][0] ? 1 : 0;
  const seg = clamp((x - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0]));
  const m = easeInOut(seg);
  const speed = Math.sin(seg * Math.PI) ** 2 * (u < 1 ? 1 : 0);
  const land = part(t, DRAWN - 0.02, 1);
  const pop = land > 0 ? 1 + 0.34 * Math.sin(land * Math.PI * 2.5) * (1 - land) ** 1.5 + 0.12 * easeInOut(land) : 1;
  const now = SHAPES[i].map((r, j) => mix(r, SHAPES[i + 1][j], m));
  if (land > 0 && land < 1) {
    out += `<circle cx="${x1}" cy="${KEYS[3][1]}" r="${n(40 + 62 * land)}" style="fill:none;stroke:${HOT}" stroke-width="${n(9 * (1 - land))}"/>`;
  }
  out += `<path d="${figure(now, x, curveY(x), (1 - 0.16 * speed) * pop, (1 + 0.24 * speed) * pop)}" style="fill:${DEEP};stroke:${DEEP};stroke-width:7;stroke-linejoin:round"/>`;
  return out;
}

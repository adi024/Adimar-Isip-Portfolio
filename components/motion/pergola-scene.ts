import { block, clamp, easeBack, easeInOut, iso, line, mix, n, part, path3, shape, type Point, type Point3 } from "@/components/motion/draw";

/** A pergola drops together from its parts, and the one bolt left on the lawn finds its place. */
const LAWN = ["oklch(50% 0.105 143)", "oklch(28% 0.05 150)", "oklch(35% 0.065 148)"] as const;
const STONE = ["oklch(92% 0.012 90)", "oklch(70% 0.016 90)", "oklch(80% 0.014 90)"] as const;
const WOOD = ["oklch(80% 0.09 68)", "oklch(56% 0.095 54)", "oklch(67% 0.1 58)"] as const;
const LIGHT_WOOD = ["oklch(86% 0.075 74)", "oklch(62% 0.095 58)", "oklch(73% 0.095 62)"] as const;
const CARD = ["oklch(74% 0.07 66)", "oklch(54% 0.07 58)", "oklch(64% 0.075 60)"] as const;
const PINK = "oklch(73% 0.19 0)";
const STEEL = ["oklch(94% 0.006 260)", "oklch(58% 0.014 260)", "oklch(76% 0.012 260)"] as const;
const INK = "oklch(27% 0.045 152)";

type Part = { box: [number, number, number, number, number, number]; tones: readonly [string, string, string]; at: number };
const PARTS: Part[] = [];
let when = 0.05;
const add = (box: Part["box"], tones: Part["tones"], gap: number) => {
  PARTS.push({ box, tones, at: when });
  when += gap;
};
for (const [x, y] of [[30, 26], [152, 26], [30, 122], [152, 122]]) {
  add([x - 7, y - 7, 0, 14, 14, 4], STONE, 0);
  add([x - 4.5, y - 4.5, 4, 9, 9, 88], WOOD, 0.04);
}
when += 0.02;
for (const y of [22, 118]) add([10, y, 92, 162, 8, 10], WOOD, 0.05);
for (let i = 0; i < 7; i++) add([18 + i * 23, 6, 102, 6, 136, 8], WOOD, 0.024);
when += 0.01;
for (let i = 0; i < 9; i++) add([8, 11 + i * 15, 110, 166, 4, 3], LIGHT_WOOD, 0.016);
const FALL = 0.11;
const BOLT = 0.66;
const SEAT: Point3 = [157.5, 126, 82];
const REST: Point3 = [70, 158, 7];

/** A bolt head, seen from the side it screws in from. */
function bolt([x, y, z]: Point3, size: number, spin: number) {
  const hex = (r: number, dx: number): Point3[] =>
    Array.from({ length: 6 }, (_, i) => [x + dx, y + r * Math.cos((i / 6) * Math.PI * 2 + spin), z + r * Math.sin((i / 6) * Math.PI * 2 + spin)] as const);
  const near = hex(size, size * 0.8);
  const far = hex(size, 0);
  let out = "";
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    const a = ((i + 0.5) / 6) * Math.PI * 2 + spin;
    if (Math.cos(a) * 0.61 + Math.sin(a) * 0.5 > 0) out += shape(path3([far[i], far[j], near[j], near[i]]), Math.sin(a) > 0.55 ? STEEL[0] : STEEL[1]);
  }
  return out + shape(path3(near), STEEL[2]) + line(path3(hex(size * 0.62, size * 0.8)), STEEL[0], 1.2);
}

export function pergolaScene(t: number): string {
  const fly = part(t, BOLT, BOLT + 0.15);
  const seat = part(t, BOLT + 0.15, BOLT + 0.25);
  const nudge = seat > 0 && seat < 1 ? Math.sin(seat * Math.PI * 5) * 1.6 * (1 - seat) : 0;

  let out = block(0, 0, -10, 184, 172, 10, LAWN);
  // mown stripes and the patio
  for (let i = 0; i < 6; i += 2) out += shape(path3([[0, i * 28.7, 0], [184, i * 28.7, 0], [184, (i + 1) * 28.7, 0], [0, (i + 1) * 28.7, 0]]), "oklch(55% 0.115 142)");
  out += block(16, 12, 0, 150, 124, 1.5, STONE);
  for (let i = 1; i < 5; i++) out += line(path3([[16 + i * 30, 12, 1.5], [16 + i * 30, 136, 1.5]], false), STONE[2], 1);
  for (let i = 1; i < 4; i++) out += line(path3([[16, 12 + i * 31, 1.5], [166, 12 + i * 31, 1.5]], false), STONE[2], 1);
  // its shade grows as the roof closes
  const shade = part(t, 0.4, 0.66);
  if (shade > 0) for (let i = 0; i < 9; i++) out += shape(path3([[20, 17 + i * 13, 1.5], [162, 17 + i * 13, 1.5], [162, 22 + i * 13, 1.5], [20, 22 + i * 13, 1.5]]), INK, `opacity="${n(0.2 * shade)}"`);

  // table and two benches
  out += block(68, 50, 1.5, 46, 9, 9, CARD) + block(66, 66, 15, 50, 20, 3, LIGHT_WOOD) + block(68, 82, 1.5, 4, 4, 14, WOOD) + block(110, 82, 1.5, 4, 4, 14, WOOD) + block(68, 94, 1.5, 46, 9, 9, CARD);

  let frame = "";
  for (const { box: [x, y, z, w, d, h], tones, at } of PARTS) {
    const p = part(t, at, at + FALL);
    if (p <= 0) continue;
    const lift = (1 - easeBack(p)) * 74;
    frame += `<g opacity="${n(clamp(p * 4))}">${block(x, y, z + Math.max(lift, -1.2), w, d, h, tones)}</g>`;
  }
  out += `<g transform="translate(${n(nudge)} 0)">${frame}</g>`;

  // the empty box the parts came in
  out += block(14, 146, 0, 34, 20, 15, CARD) + shape(path3([[17, 149, 15], [45, 149, 15], [45, 163, 15], [17, 163, 15]]), "oklch(36% 0.05 55)");

  // The bolt: on the lawn with a pink ring round it, then up, round and in.
  const e = easeInOut(fly);
  const pos = [0, 1, 2].map((i) => mix(REST[i], SEAT[i], e)) as [number, number, number];
  pos[0] += 26 * Math.sin(Math.PI * fly) + 10 * (1 - easeInOut(seat)) * (fly >= 1 ? 1 : fly);
  pos[2] += 44 * Math.sin(Math.PI * fly);
  const rest = iso(REST);
  if (fly < 1) {
    const beat = 1 + 0.12 * Math.sin(t * 60);
    out += `<ellipse cx="${n(rest[0] + 3)}" cy="${n(rest[1] + 5)}" rx="${n(19 * beat)}" ry="${n(11 * beat)}" style="fill:none;stroke:${PINK};stroke-width:3" opacity="${n(1 - fly)}"/>`;
  }
  const s: Point = iso([SEAT[0] + 6, SEAT[1], SEAT[2]]);
  if (seat > 0.4 && seat <= 1) {
    const b = part(t, BOLT + 0.19, 1);
    for (let i = 0; i < 8 && b < 1; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.3;
      out += line(`M${n(s[0] + Math.cos(a) * (15 + 16 * b))} ${n(s[1] + Math.sin(a) * (15 + 16 * b))}L${n(s[0] + Math.cos(a) * (17 + 30 * b))} ${n(s[1] + Math.sin(a) * (17 + 30 * b))}`, PINK, 3.4, `opacity="${n(1 - b)}"`);
    }
    out += `<circle cx="${n(s[0])}" cy="${n(s[1])}" r="${n(mix(4, 15.5, easeBack(part(t, BOLT + 0.19, BOLT + 0.3))))}" style="fill:${PINK}"/>`;
  }
  return out + bolt(pos, 8.5, seat * Math.PI * 3 + fly * 2);
}

import { block, clamp, easeBack, easeInOut, easeOut, iso, line, mix, n, part, path3, shape, type Point3 } from "@/components/motion/draw";

/** A switch turns on, and one order travels past four chips. Each does its step and lights up green. */
const BOARD = ["oklch(33% 0.105 262)", "oklch(20% 0.06 262)", "oklch(26% 0.08 262)"] as const;
const CHIP = ["oklch(23% 0.025 262)", "oklch(13% 0.015 262)", "oklch(17% 0.02 262)"] as const;
const BRASS = ["oklch(82% 0.12 84)", "oklch(56% 0.1 72)", "oklch(68% 0.115 78)"] as const;
const PAPER = ["oklch(99% 0.004 260)", "oklch(82% 0.02 260)", "oklch(96% 0.008 260)"] as const;
const SINK = ["oklch(58% 0.22 264)", "oklch(36% 0.16 264)", "oklch(47% 0.2 264)"] as const;
const TRACE = "oklch(49% 0.13 262)";
const BLUE = "oklch(68% 0.18 264)";
const GREEN = "oklch(78% 0.17 155)";

const CHIPS = [10, 58, 106, 154]; // left end of each chip
const flat = (x0: number, x1: number, y0: number, y1: number, z: number) => path3([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]);
const wire = (points: Point3[], tone: string, width = 1.1) => line(path3(points, false), tone, width);

const BASE =
  shape(path3([[6, 12, -20], [212, 12, -20], [212, 134, -20], [6, 134, -20]]), "oklch(8% 0.03 262 / 0.55)") +
  block(0, 0, -8, 204, 122, 8, BOARD) +
  // the bundle that runs behind the chips, and the wires that leave it
  [0, 4, 8].map((d) => wire([[0, 8 + d, 0], [204, 8 + d, 0]], TRACE)).join("") +
  CHIPS.map((x) => [6, 12, 18, 24].map((d) => wire([[x + d, 50, 0], [x + d, 66, 0]], TRACE)).join("")).join("") +
  [0, 4, 8].map((d) => wire([[62 + d, 122, 0], [62 + d, 112 - d, 0], [74 + d, 100 - d, 0], [204, 100 - d, 0]], TRACE)).join("");

/** Small parts in front of the rail. */
const PARTS =
  block(112, 106, 0, 20, 11, 9, SINK) +
  [0, 1, 2, 3].map((i) => line(path3([[114.5 + i * 5, 106, 9], [114.5 + i * 5, 117, 9]], false), SINK[1], 1.6)).join("") +
  block(146, 108, 0, 7, 7, 11, BRASS) +
  block(160, 108, 0, 7, 7, 11, BRASS) +
  block(180, 105, 0, 14, 11, 4, CHIP);

function chip(x: number, busy: number, done: number) {
  const tone = done > 0 ? GREEN : BLUE;
  const glow = Math.max(busy, done);
  let out = glow > 0 ? shape(flat(x - 5, x + 37, 15, 55, 0.2), tone, `opacity="${n(0.34 * glow)}"`) : "";
  out += [4, 11, 18, 25].map((d) => block(x + d, 48, 0, 3.4, 6, 2, BRASS)).join("");
  out += block(x, 20, 0, 32, 30, 8, CHIP);
  if (glow > 0) out += line(flat(x + 2, x + 30, 22, 48, 8), tone, 1.5, `opacity="${n(glow)}"`);
  if (done > 0) {
    const s = easeBack(done);
    const at = (u: number, v: number): Point3 => [x + 16 + u * s, 35 + v * s, 8];
    out += line(path3([at(-8, 1), at(-2, 7), at(9, -6)], false), GREEN, 3.4);
  } else {
    out += [0, 6, 12].map((d) => line(path3([[x + 8, 29 + d, 8], [x + (d === 12 ? 17 : 24), 29 + d, 8]], false), busy > 0 ? BLUE : "oklch(48% 0.03 262)", 1.6)).join("");
  }
  return out;
}

export function circuitScene(t: number): string {
  const on = easeInOut(part(t, 0.05, 0.13));
  // the order: slides in, then stops at every chip
  const stops = CHIPS.map((_, i) => 0.2 + i * 0.17);
  let x = mix(-34, CHIPS[0], easeOut(part(t, 0.12, stops[0])));
  for (let i = 1; i < CHIPS.length; i++) x = mix(x, CHIPS[i], easeInOut(part(t, stops[i] - 0.08, stops[i])));
  const done = CHIPS.map((_, i) => part(t, stops[i] + 0.04, stops[i] + 0.11));
  const all = part(t, 0.86, 0.97);

  let out = BASE;
  // the bundle lights up as far as the order has come
  if (on > 0) out += [0, 4, 8].map((d) => wire([[0, 8 + d, 0.1], [mix(0, 204, clamp((x + 34) / 188) * on), 8 + d, 0.1]], all > 0 ? GREEN : BLUE, 1.4)).join("");
  out += CHIPS.map((cx, i) => chip(cx, clamp((t - stops[i] + 0.03) * 25), done[i])).join("");
  // the rail
  out += block(0, 70, 0, 204, 10, 3, ["oklch(72% 0.02 262)", "oklch(44% 0.03 262)", "oklch(56% 0.03 262)"]);
  if (on > 0) out += line(path3([[0, 75, 3], [204, 75, 3]], false), BLUE, 1.6, `opacity="${n(on)}"`);
  // the order card on its carriage
  const face = (u0: number, u1: number, z0: number, z1: number) => path3([[x + u0, 78.6, z0], [x + u1, 78.6, z0], [x + u1, 78.6, z1], [x + u0, 78.6, z1]]);
  const seen = clamp(t * 14 - 1.6);
  if (seen > 0) {
    let card = block(x + 1, 69, 3, 30, 12, 4, CHIP) + block(x, 75, 7, 32, 3.5, 27, PAPER);
    card += shape(face(0, 3, 7, 34), "oklch(58% 0.22 264)") + shape(face(7, 25, 26, 29.5), "oklch(28% 0.04 262)") + shape(face(7, 18, 20.5, 23), "oklch(70% 0.03 262)");
    card += CHIPS.map((_, i) => {
      const [cx, cy] = iso([x + 9 + i * 5.6, 78.6, 13]);
      return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(1.9 + 0.5 * easeBack(done[i]) * clamp(done[i] * 9))}" style="fill:${done[i] > 0 ? "oklch(64% 0.17 152)" : "oklch(85% 0.015 262)"}"/>`;
    }).join("");
    out += `<g opacity="${n(seen)}">${card}</g>`;
  }
  out += PARTS;
  // the switch
  const pill = (r: number, z: number, u0: number, u1: number) =>
    path3(Array.from({ length: 32 }, (_, i) => {
      const a = (i / 32) * Math.PI * 2;
      return [(Math.cos(a) >= 0 ? u1 : u0) + r * Math.cos(a), 103 + r * Math.sin(a), z] as Point3;
    }));
  const knob = mix(20, 42, on);
  out += shape(pill(11, 0.2, 20, 42), "oklch(14% 0.04 262)") + shape(pill(10, 3, 20, 42), on > 0.5 ? "oklch(60% 0.22 264)" : "oklch(60% 0.02 262)");
  out += shape(pill(7.6, 3.4, knob, knob), "oklch(60% 0.05 262)") + shape(pill(7.6, 7, knob, knob), "oklch(98% 0.004 262)");
  return out;
}

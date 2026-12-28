import { block, clamp, easeBack, easeInOut, easeOut, iso, line, mix, n, part, path, path3, shape, type Point, type Point3 } from "@/components/motion/draw";

/** A key finds the lock, turns, and the door swings open onto a lit room. */
const WALL = ["oklch(60% 0.12 274)", "oklch(35% 0.115 274)", "oklch(44% 0.13 274)"] as const;
const FLOOR = ["oklch(95% 0.012 75)", "oklch(74% 0.02 75)", "oklch(84% 0.016 75)"] as const;
const DOOR = { front: "oklch(93% 0.03 80)", back: "oklch(88% 0.035 80)", edge: "oklch(76% 0.04 75)", top: "oklch(98% 0.012 80)", rule: "oklch(70% 0.045 70)" };
const GOLD = "oklch(78% 0.15 80)";
const GOLD_DEEP = "oklch(56% 0.12 70)";
const INK = "oklch(24% 0.06 274)";

const L = 50; // opening, left
const R = 104; // opening, right
const H = 116; // opening, height
const W = R - L;
const face = (x0: number, x1: number, y: number, z0: number, z1: number) => path3([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]]);

const BEHIND = (() => {
  const towers: [number, number][] = [[14, 10], [20, 18], [25, 13], [31, 24], [37, 16], [43, 21], [49, 11]];
  return (
    shape(path3([[-20, -34, 0], [R, -34, 0], [R, 10, 0], [-20, 10, 0]]), "oklch(80% 0.085 65)") +
    shape(face(-20, 90, -34, 0, 140), "oklch(91% 0.06 80)") +
    shape(face(11, 56, -34, 27, 66), "oklch(99% 0.01 80)") +
    shape(face(13, 54, -34, 29, 64), "oklch(83% 0.1 45)") +
    `<circle cx="${n(iso([34, -34, 46])[0])}" cy="${n(iso([34, -34, 46])[1])}" r="7" style="fill:oklch(95% 0.09 90)"/>` +
    towers.map(([x, h]) => shape(face(x, x + 5, -34, 29, 29 + h), "oklch(46% 0.12 300)")).join("") +
    line(path3([[33.5, -34, 29], [33.5, -34, 64]], false), "oklch(99% 0.01 80)", 1.6) +
    block(14, -31, 0, 40, 15, 9, ["oklch(66% 0.13 274)", "oklch(44% 0.13 274)", "oklch(54% 0.13 274)"]) +
    block(14, -33, 9, 40, 5, 9, ["oklch(66% 0.13 274)", "oklch(44% 0.13 274)", "oklch(54% 0.13 274)"]) +
    // the thickness of the wall, left of the opening
    shape(path3([[L, 0, 0], [L, 10, 0], [L, 10, H], [L, 0, H]]), WALL[1])
  );
})();

const FRONT =
  // the wall, with the opening cut out
  shape(path3([[0, 0, 140], [150, 0, 140], [150, 10, 140], [0, 10, 140]]), WALL[0]) +
  shape(path3([[150, 0, 0], [150, 10, 0], [150, 10, 140], [150, 0, 140]]), WALL[1]) +
  shape(face(0, 150, 10, 0, 140) + face(L, R, 10, 0, H), WALL[2], 'fill-rule="evenodd"') +
  // door frame and skirting
  line(path3([[L - 3, 10, 0], [L - 3, 10, H + 3], [R + 3, 10, H + 3], [R + 3, 10, 0]], false), "oklch(72% 0.09 274)", 3) +
  line(path3([[R + 7, 10, 7], [150, 10, 7]], false) + path3([[0, 10, 7], [L - 7, 10, 7]], false), WALL[0], 1.2);

const PLANT = (() => {
  const [px, py] = iso([138, 24, 0]);
  const leaf = (a: number, size: number, tone: string) => {
    const len = size * 0.7;
    const tip: Point = [px + Math.cos(a) * len, py - 20 + Math.sin(a) * len];
    const bend: Point = [px + Math.cos(a - 0.5) * len * 0.62, py - 22 + Math.sin(a - 0.5) * len * 0.7];
    const under: Point = [px + Math.cos(a + 0.15) * len * 0.5, py - 18 + Math.sin(a + 0.15) * len * 0.5];
    return shape(`M${n(px)} ${n(py - 17)}Q${n(bend[0])} ${n(bend[1])} ${n(tip[0])} ${n(tip[1])}Q${n(under[0])} ${n(under[1])} ${n(px)} ${n(py - 17)}Z`, tone);
  };
  return (
    `<ellipse cx="${n(px + 3)}" cy="${n(py + 3)}" rx="17" ry="8" style="fill:oklch(70% 0.03 75)"/>` +
    [[-2.75, 40], [-0.35, 38], [-2.2, 48], [-0.9, 47]].map(([a, l]) => leaf(a, l, "oklch(42% 0.09 155)")).join("") +
    [[-1.55, 56], [-2.95, 28], [-0.1, 27], [-1.2, 44], [-1.95, 42]].map(([a, l]) => leaf(a, l, "oklch(54% 0.12 150)")).join("") +
    shape(`M${n(px - 12)} ${n(py - 18)}L${n(px - 8.5)} ${n(py + 3)}Q${n(px)} ${n(py + 8)} ${n(px + 8.5)} ${n(py + 3)}L${n(px + 12)} ${n(py - 18)}Q${n(px)} ${n(py - 11)} ${n(px - 12)} ${n(py - 18)}Z`, "oklch(66% 0.13 40)") +
    shape(`M${n(px + 2)} ${n(py - 14.6)}L${n(px + 2)} ${n(py + 5.5)}Q${n(px + 6)} ${n(py + 5)} ${n(px + 8.5)} ${n(py + 3)}L${n(px + 12)} ${n(py - 18)}Q${n(px + 8)} ${n(py - 15)} ${n(px + 2)} ${n(py - 14.6)}Z`, "oklch(55% 0.13 38)")
  );
})();

const FLOORBOARDS = Array.from({ length: 6 }, (_, i) => line(path3([[0, 25 + i * 15, 0], [150, 25 + i * 15, 0]], false), FLOOR[2], 1)).join("");

export function doorScene(t: number): string {
  const slide = easeInOut(part(t, 0.02, 0.27));
  const turn = easeInOut(part(t, 0.29, 0.42));
  const open = part(t, 0.45, 0.8);
  const angle = (open > 0 ? mix(0, 102, easeBack(open)) : 0) * (Math.PI / 180);
  const light = easeOut(part(t, 0.46, 0.8));
  const d = [Math.cos(angle), Math.sin(angle)];
  const f = [-Math.sin(angle), Math.cos(angle)];
  const at = (u: number, w: number, z: number): Point3 => [L + d[0] * u + f[0] * w, 10 + d[1] * u + f[1] * w, z];
  const panel = (u0: number, u1: number, w: number, z0: number, z1: number) => path3([at(u0, w, z0), at(u1, w, z0), at(u1, w, z1), at(u0, w, z1)]);

  let out = block(0, 10, -9, 150, 98, 9, FLOOR) + shape(path3([[0, 0, 0], [150, 0, 0], [150, 10, 0], [0, 10, 0]]), FLOOR[0]) + FLOORBOARDS;
  out += block(150 - 0.01, 0, -9, 0.01, 10, 9, FLOOR);

  // Light falls out of the room and over the floor.
  const reach = mix(10, 100, light);
  if (light > 0) out += shape(path3([[L, 10, 0], [R, 10, 0], [mix(R, 132, light), reach, 0], [mix(L, 40, light), reach, 0]]), "oklch(96% 0.085 88)", `opacity="${n(0.95 * light)}"`);
  out += block(L + 5, 20, 0, W - 10, 24, 1.5, ["oklch(64% 0.12 40)", "oklch(46% 0.1 38)", "oklch(54% 0.11 38)"]);

  // The room, seen only through the opening.
  out += `<clipPath id="door-opening"><path d="${face(L, R, 10, 0, H)}"/></clipPath><g clip-path="url(#door-opening)">${BEHIND}</g>`;
  out += FRONT;

  // Wall lamp: comes on when the key turns.
  const [lx, ly] = iso([128, 10, 98]);
  if (turn > 0) out += `<radialGradient id="door-lamp"><stop offset="0" stop-color="oklch(94% 0.12 88)" stop-opacity=".85"/><stop offset="1" stop-color="oklch(80% 0.12 60)" stop-opacity="0"/></radialGradient><circle cx="${n(lx)}" cy="${n(ly)}" r="${n(12 + 24 * easeOut(turn))}" fill="url(#door-lamp)" opacity="${n(turn)}"/>`;
  out += block(124, 10, 90, 8, 6, 15, turn > 0.5 ? ["oklch(98% 0.05 90)", "oklch(88% 0.12 82)", "oklch(95% 0.09 88)"] : ["oklch(80% 0.02 274)", "oklch(62% 0.03 274)", "oklch(72% 0.03 274)"]);

  // The key, flat, turning about the line that goes into the lock.
  const w0 = mix(74, 0, slide);
  const float = Math.sin(t * 40) * 1.6 * (1 - slide);
  const phi = turn * Math.PI * 0.5;
  const K = (a: number, b: number): Point => {
    const p = at(45 + b * Math.sin(phi), w0 + a, 56 + float + b * Math.cos(phi));
    return iso(p);
  };
  const bow = (r: number) => path(Array.from({ length: 28 }, (_, i) => K(27 + r * Math.cos((i / 28) * Math.PI * 2), r * Math.sin((i / 28) * Math.PI * 2))));
  const blade = path([K(-13, 2), K(17, 2), K(17, -2), K(1, -2), K(0, -6), K(-3, -6), K(-4, -3), K(-7, -3), K(-8, -7), K(-11, -7), K(-13, -2)]);
  const inLock = slide >= 1;
  const drawnBlade = inLock ? path([K(0, 2), K(17, 2), K(17, -2), K(0, -2)]) : blade;
  const key =
    `<g opacity="${n(clamp(t * 12))}">` +
    `<g transform="translate(1.4 1.6)">${shape(bow(11) + bow(5), GOLD_DEEP, 'fill-rule="evenodd"')}${shape(drawnBlade, GOLD_DEEP)}</g>` +
    shape(bow(11) + bow(5), GOLD, 'fill-rule="evenodd"') +
    shape(drawnBlade, GOLD) +
    "</g>";

  // The door leaf.
  const front = Math.cos(angle) > Math.sin(angle);
  const w = front ? 0 : -4;
  let leaf = shape(panel(0, W, w, 0, H), front ? DOOR.front : DOOR.back);
  leaf += shape(path3([at(W, 0, 0), at(W, -4, 0), at(W, -4, H), at(W, 0, H)]), DOOR.edge);
  leaf += shape(path3([at(0, 0, H), at(W, 0, H), at(W, -4, H), at(0, -4, H)]), DOOR.top);
  for (const [z0, z1] of [[10, 44], [68, 106]]) {
    leaf += line(panel(8, W / 2 - 3, w, z0, z1) + panel(W / 2 + 3, W - 12, w, z0, z1), DOOR.rule, 1.4);
  }
  leaf += shape(panel(41, 49, w, 46, 66), GOLD_DEEP) + shape(panel(41.8, 48.2, w, 47, 65), GOLD);
  if (front) leaf += shape(panel(44.2, 45.8, w, 52, 60), INK);
  else {
    const [kx, ky] = iso(at(45, -9, 56));
    leaf += line(path([iso(at(45, -4, 56)), [kx, ky]], false), GOLD_DEEP, 3.4) + `<circle cx="${n(kx)}" cy="${n(ky)}" r="3.8" style="fill:${GOLD}"/>`;
  }

  // The plant stands in front of the wall, clear of the door.
  out += front ? PLANT + leaf + key : PLANT + key + leaf;
  return out;
}

/** Small helpers for the drawn animations. Everything returns SVG text, so a scene is one function of time. */

export type Point = readonly [number, number];
export type Point3 = readonly [number, number, number];

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** How far t has come between a and b, from 0 to 1. */
export const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const easeOut = (t: number) => 1 - (1 - t) ** 3;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
/** Arrives slightly past the end, then settles. */
export const easeBack = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2);
export const n = (v: number) => String(Math.round(v * 10) / 10);

/** Isometric view: x runs down to the right, y down to the left, z up. */
export const iso = ([x, y, z]: Point3): Point => [(x - y) * 0.866, (x + y) * 0.5 - z];

export const path = (points: readonly Point[], close = true) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${n(x)} ${n(y)}`).join("") + (close ? "Z" : "");
export const path3 = (points: readonly Point3[], close = true) => path(points.map(iso), close);

export const shape = (d: string, fill: string, extra = "") => `<path d="${d}" style="fill:${fill}" ${extra}/>`;
export const line = (d: string, stroke: string, width = 1, extra = "") =>
  `<path d="${d}" style="fill:none;stroke:${stroke};stroke-width:${width};stroke-linecap:round;stroke-linejoin:round" ${extra}/>`;

/** The three faces of a block the viewer can see. tones: top, right side, left side. */
export function block(x: number, y: number, z: number, w: number, d: number, h: number, tones: readonly [string, string, string]) {
  const X = x + w;
  const Y = y + d;
  const Z = z + h;
  const edge = `stroke="${tones[1]}" stroke-width=".4" stroke-linejoin="round"`;
  return (
    shape(path3([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]]), tones[2], edge) +
    shape(path3([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]]), tones[1], edge) +
    shape(path3([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]), tones[0], edge)
  );
}

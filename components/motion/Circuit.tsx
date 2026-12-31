/** A bundle of parallel wires: straight runs with 45 degree corners. */
const bundle = (count: number, gap: number, draw: (o: number) => string) => Array.from({ length: count }, (_, i) => draw(i * gap));

const WIRES = [
  // from the right edge, behind the drawing, and down past the film
  ...bundle(6, 14, (o) => `M1500 ${96 + o}H${1130 + o * 0.42}L${1010 + o * 0.42} ${216 + o}V${470 - o}L${900 + o * 0.42} ${580 - o}H-60`),
  // along the bottom
  ...bundle(5, 14, (o) => `M-60 ${1010 + o}H${420 - o * 0.42}L${560 - o * 0.42} ${1150 + o}H1500`),
];
const PADS = [[96, 132], [1330, 40], [1364, 40], [1398, 40], [60, 860], [94, 860]];

/** The circuit board behind the automation film, with a light that runs along a few of its wires. */
export function Circuit() {
  return (
    <svg className="circuit" viewBox="0 0 1440 1260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path className="circuit-wires" d={WIRES.join("")} />
      <path className="circuit-pads" d={PADS.map(([x, y]) => `M${x - 6} ${y}a6 6 0 1 0 12 0a6 6 0 1 0 -12 0`).join("")} />
      {[2, 7, 4].map((i, k) => (
        <path key={i} className="circuit-pulse" pathLength={100} style={{ ["--i" as string]: k }} d={WIRES[i]} />
      ))}
    </svg>
  );
}

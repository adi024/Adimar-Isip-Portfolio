"use client";

import { useRef } from "react";
import { usePlayOnView } from "@/components/motion/usePlayOnView";
import { circuitScene } from "@/components/motion/circuit-scene";
import { doorScene } from "@/components/motion/door-scene";
import { openerScene } from "@/components/motion/opener-scene";
import { pergolaScene } from "@/components/motion/pergola-scene";

const scenes = {
  opener: { scene: openerScene, ms: 3400, box: "0 0 640 330", label: "Play the animation again" },
  circuit: { scene: circuitScene, ms: 4600, box: "-108 -24 288 206", label: "Play the automation animation again" },
  door: { scene: doorScene, ms: 3600, box: "-128 -152 262 292", label: "Play the door animation again" },
  pergola: { scene: pergolaScene, ms: 3800, box: "-152 -146 330 336", label: "Play the pergola animation again" },
} as const;

/** A drawn animation. Selecting it plays it again. */
export function Scene({ name, className = "" }: { name: keyof typeof scenes; className?: string }) {
  const { scene, ms, box, label } = scenes[name];
  const ref = useRef<SVGGElement>(null);
  const play = usePlayOnView(ref, { ms, scene });
  return (
    <button type="button" onClick={play} aria-label={label} className={`motion-scene block w-full rounded-[var(--radius-card)] ${className}`}>
      <svg viewBox={box} className="h-auto w-full overflow-visible" aria-hidden="true">
        <g ref={ref} dangerouslySetInnerHTML={{ __html: scene(1) }} />
      </svg>
    </button>
  );
}

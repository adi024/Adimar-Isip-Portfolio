"use client";

import Image from "next/image";
import { useFilm } from "@/components/motion/FilmTheatre";
import type { Film } from "@/data/films";

/**
 * Scenes from every film, running past a playhead in two strips. They never stop: not for the scroll, and not under the cursor.
 * A mouse can pick a scene to start its film there. It is decoration for everyone else: the same scenes have real buttons below.
 */
export function FilmReel({ films }: { films: Film[] }) {
  const open = useFilm();
  const frames = [0, 1, 2, 3].flatMap((k) => films.map((film) => ({ film, k })));
  const strips = [frames.filter((_, i) => i % 2 === 0), frames.filter((_, i) => i % 2 === 1)];
  return (
    <div className="reel" aria-hidden="true">
      <div className="reel-tilt">
        {strips.map((strip, row) => (
          <div key={row} className="reel-run" data-row={row}>
            {[...strip, ...strip].map(({ film, k }, i) => (
              <div key={i} className="reel-frame" onClick={() => open(film.file, film.scenes[k])}>
                <Image src={`/films/scenes/${film.file}-${k + 1}.jpg`} alt="" width={560} height={315} sizes="(min-width: 768px) 23vw, 176px" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="reel-head" />
    </div>
  );
}

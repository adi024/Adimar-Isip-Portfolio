import { BoardsEdge, SkylineEdge } from "@/components/motion/Edges";
import { FilmReel } from "@/components/motion/FilmReel";
import { FilmRow } from "@/components/motion/FilmRow";
import { FilmTheatre } from "@/components/motion/FilmTheatre";
import { MotionTitle } from "@/components/motion/MotionTitle";
import { Scene } from "@/components/motion/Scene";
import { LinkButton } from "@/components/ui/LinkButton";
import { filmGroups, filmsClosing, filmsCredit, filmsIntro } from "@/data/films";
import { contactHref } from "@/lib/contact";

const films = filmGroups.flatMap((group) => group.films);
const box = "mx-auto w-full max-w-6xl px-5 sm:px-8";

/**
 * Short films, two to a brand. Each brand has its own world: colours from its films, and an edge that builds itself.
 * The words, films and links are in data/films.ts. The look and the movement are in app/motion.css.
 */
export function MotionGraphics() {
  return (
    <section id="motion" aria-labelledby="motion-heading" className="well tone-sunset overflow-x-clip">
      <FilmTheatre films={films}>
        <header className={`${box} grid items-end gap-x-12 gap-y-8 pt-20 sm:pt-28 lg:grid-cols-[auto_1fr] lg:pt-32`}>
          <MotionTitle id="motion-heading" />
          <div data-reveal="lines" className="max-w-[46ch] text-pretty text-lg leading-relaxed lg:pb-4">
            <p>{filmsIntro}</p>
            <p className="mt-4 text-base text-muted">{filmsCredit}</p>
          </div>
        </header>
        <FilmReel films={films} />

        {filmGroups.map((group) => (
          <div key={group.id}>
            {group.world === "brightkey" ? <SkylineEdge /> : <BoardsEdge />}
            <section id={group.id} aria-labelledby={`${group.id}-heading`} className={`world world-${group.world}`}>
              <div className={`${box} pb-24 pt-14 sm:pb-32 lg:pb-40 lg:pt-20`}>
                <div className="grid items-center gap-x-12 gap-y-4 md:grid-cols-[1.5fr_1fr]">
                  <div>
                    <h3 id={`${group.id}-heading`} data-reveal="words" className="world-title">
                      <span className="world-kind">{group.kind} </span>
                      <span className="world-name">
                        {group.name.split(" ").map((word, i) => (
                          <span key={word}>
                            <span className="word">
                              <span style={{ ["--i" as string]: i }}>{word}</span>
                            </span>{" "}
                          </span>
                        ))}
                      </span>
                      <span className="world-note">{group.note}</span>
                    </h3>
                    <p data-reveal="rise" className="mt-6 max-w-[44ch] text-pretty text-lg leading-relaxed text-muted sm:text-xl">
                      {group.line}
                    </p>
                  </div>
                  <div className="mx-auto w-full max-w-[16rem] md:max-w-[24rem]">
                    <Scene name={group.figure} />
                  </div>
                </div>
                <div className="mt-14 space-y-20 lg:mt-16 lg:space-y-28">
                  {group.films.map((film, i) => (
                    <FilmRow key={film.file} film={film} flip={i % 2 === 1} />
                  ))}
                </div>
              </div>
            </section>
          </div>
        ))}

        <div className={`${box} grid items-center gap-x-12 gap-y-8 py-16 sm:py-20 md:grid-cols-[1fr_1.1fr]`}>
          <div data-reveal="lines">
            <p className="text-balance font-display text-[clamp(2rem,2.4vw+1rem,3.25rem)] font-medium leading-[1.04] tracking-[-0.025em]">{filmsClosing.title}</p>
            <div className="mt-7">
              <LinkButton href={contactHref("Something else")}>{filmsClosing.button}</LinkButton>
            </div>
          </div>
          <Scene name="opener" />
        </div>
      </FilmTheatre>
    </section>
  );
}

"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useFilm } from "@/components/motion/FilmTheatre";
import type { Film } from "@/data/films";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * One film: its screen, four scenes to jump to, and what it is about.
 * The still picture is the film's closing title. When the screen is scrolled into view, or a mouse points at it,
 * a few silent shots run and land on that same title. Not with reduced motion or a data saver.
 */
export function FilmRow({ film, flip }: { film: Film; flip: boolean }) {
  const open = useFilm();
  const screenRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const preview = useRef<() => void>(() => {});
  const [live, setLive] = useState(false);
  const [peek, setPeek] = useState<number | null>(null);

  useEffect(() => {
    const screen = screenRef.current;
    const video = videoRef.current;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!screen || !video || saver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let armed = true;
    const stop = () => {
      video.pause();
      setLive(false);
    };
    const run = () => {
      if (!video.paused || document.querySelector("dialog[open]")) return;
      armed = false;
      if (!video.src) video.src = `/films/${film.file}.preview.mp4`;
      video.currentTime = 0;
      video.play().then(
        () => setLive(true),
        () => setLive(false), // not allowed or not loaded: the still picture stays
      );
    };
    preview.current = run;
    video.addEventListener("ended", stop);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          stop();
          if (entry.boundingClientRect.top > 0) armed = true;
        } else if (armed && entry.intersectionRatio >= 0.6) run();
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(screen);
    return () => {
      observer.disconnect();
      video.removeEventListener("ended", stop);
      video.pause();
      preview.current = () => {};
    };
  }, [film.file]);

  const start = (at = 0) => {
    videoRef.current?.pause();
    setLive(false);
    open(film.file, at);
  };

  return (
    <article className={`grid items-center gap-x-12 gap-y-7 lg:gap-x-16 ${flip ? "lg:grid-cols-[1fr_1.75fr]" : "lg:grid-cols-[1.75fr_1fr]"}`}>
      <div className={flip ? "lg:order-2" : ""}>
        <div data-reveal="screen" className="site-stage" data-side={flip ? "right" : "left"}>
          <button
            ref={screenRef}
            type="button"
            onClick={() => start()}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") preview.current();
            }}
            data-live={live || undefined}
            aria-label={`Play ${film.title}, ${film.seconds} seconds, with sound`}
            className="film-screen"
          >
            <Image src={`/films/${film.file}.jpg`} alt={film.alt} width={1600} height={900} sizes="(min-width: 1152px) 660px, (min-width: 1024px) 58vw, 100vw" className="h-auto w-full" />
            <video ref={videoRef} muted playsInline preload="none" tabIndex={-1} aria-hidden="true" />
            {film.scenes.map((at, i) => (
              <span key={at} className="film-peek" data-on={peek === i || undefined} style={{ backgroundImage: peek === i ? `url(/films/scenes/${film.file}-${i + 1}.jpg)` : undefined }} />
            ))}
            <span aria-hidden="true" className="film-go">
              <Play className="size-6 translate-x-px fill-current sm:size-7" />
            </span>
            <span aria-hidden="true" className="film-bar" />
          </button>
        </div>
        <ul data-reveal="switch" className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
          {film.scenes.map((at, i) => (
            <li key={at} style={{ ["--i" as string]: i }}>
              <button
                type="button"
                onClick={() => start(at)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setPeek(i);
                }}
                onPointerLeave={() => setPeek(null)}
                aria-label={`Play ${film.title} from ${clock(at)}`}
                className="film-scene"
              >
                <Image src={`/films/scenes/${film.file}-${i + 1}.jpg`} alt="" width={560} height={315} sizes="(min-width: 1024px) 160px, 24vw" className="h-auto w-full" />
                <span className="num">{clock(at)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div data-reveal="lines">
        <h4 className="text-balance font-display text-[clamp(1.75rem,2.2vw+1rem,2.75rem)] font-medium leading-[1.04] tracking-[-0.025em]">{film.title}</h4>
        <p className="mt-4 max-w-[46ch] text-pretty text-lg leading-relaxed text-muted">{film.description}</p>
        <button type="button" onClick={() => start()} className="film-watch">
          <Play className="size-4 fill-current" aria-hidden="true" />
          Watch the film
          <span className="num font-normal">{film.seconds} s</span>
        </button>
      </div>
    </article>
  );
}

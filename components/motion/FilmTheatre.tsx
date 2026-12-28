"use client";

import { ArrowRight, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import type { Film } from "@/data/films";

type OpenFilm = (file: string, at?: number) => void;
const Theatre = createContext<OpenFilm>(() => {});
/** Opens a film large and plays it with sound, from the start or from a number of seconds in. */
export const useFilm = () => useContext(Theatre);

/**
 * One film window for the whole section. A film is only requested when it is opened, and closing the window removes it,
 * so one film plays at a time.
 * The captions run under the film, so they never cover the words in it. In full screen they move onto the picture.
 */
export function FilmTheatre({ films, children }: { films: Film[]; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [show, setShow] = useState<{ film: Film; at: number } | null>(null);
  const [caption, setCaption] = useState("");

  useEffect(() => {
    const video = videoRef.current;
    const track = video?.textTracks[0];
    if (!video || !track) return;
    const under = () => {
      track.mode = "hidden"; // loaded and followed here, but not drawn on the picture
    };
    const over = () => {
      track.mode = "showing";
    };
    const onFullscreen = () => (document.fullscreenElement === video ? over() : under());
    const onCue = () => setCaption((track.activeCues?.[0] as VTTCue | undefined)?.text ?? "");
    under();
    track.addEventListener("cuechange", onCue);
    document.addEventListener("fullscreenchange", onFullscreen);
    video.addEventListener("webkitbeginfullscreen", over);
    video.addEventListener("webkitendfullscreen", under);
    return () => {
      track.removeEventListener("cuechange", onCue);
      document.removeEventListener("fullscreenchange", onFullscreen);
      video.removeEventListener("webkitbeginfullscreen", over);
      video.removeEventListener("webkitendfullscreen", under);
      setCaption("");
    };
  }, [show]);

  const open = useCallback<OpenFilm>(
    (file, at = 0) => {
      const film = films.find((f) => f.file === file);
      if (!film) return;
      // Drawn straight away, so the play request still counts as the visitor's own click (iPhones insist on that).
      flushSync(() => setShow({ film, at }));
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
      videoRef.current?.focus();
      videoRef.current?.play().catch(() => {
        // The browser wants another press: the film's own controls are on screen.
      });
    },
    [films],
  );
  const close = () => {
    dialogRef.current?.close();
    setShow(null);
  };

  const film = show?.film;
  const next = film ? films[(films.indexOf(film) + 1) % films.length] : undefined;

  return (
    <Theatre.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={() => {
          // Escape closes it too. That news can arrive late, when the next film is already open: leave that one alone.
          if (!dialogRef.current?.open) setShow(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-label={film ? `${film.title}, film` : "Film"}
        className="film-dialog m-auto overflow-hidden rounded-[var(--radius-card)] bg-paper p-0 text-ink"
      >
        {film && next ? (
          <>
            <video
              key={film.file}
              ref={videoRef}
              src={`/films/${film.file}.mp4${show.at ? `#t=${show.at}` : ""}`}
              controls
              playsInline
              preload="auto"
              aria-label={`${film.title}: ${film.description}`}
              className="aspect-video h-auto w-full bg-shade"
            >
              <track kind="captions" src={`/films/${film.file}.en.vtt`} srcLang="en" label="English" />
            </video>
            <div className="grid gap-x-4 gap-y-2 py-3 pl-5 pr-3 sm:grid-cols-[1fr_auto] sm:items-center">
              <p className="flex min-h-14 items-center text-balance text-base font-medium leading-snug sm:text-xl">{caption}</p>
              <div className="flex items-center justify-between gap-2">
                <button type="button" onClick={() => open(next.file)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-left text-sm font-medium text-paper transition-colors hover:bg-ink-2">
                  Next: {next.title}
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </button>
                <button type="button" onClick={close} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-rule px-4 text-sm font-medium transition-colors hover:bg-paper-3">
                  <X className="size-4" aria-hidden="true" />
                  Close
                </button>
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </Theatre.Provider>
  );
}

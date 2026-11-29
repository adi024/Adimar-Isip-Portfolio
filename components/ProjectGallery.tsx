"use client";

import { Maximize2, Minus, Play, Plus, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryShot } from "@/data/projects";

const ZOOM_STEPS = [1, 1.5, 2, 3];

/**
 * Screenshots of the real workflow. Wide shots (an n8n canvas) span the full width;
 * tall phone shots sit side by side, cropped to the top, and open in full on click.
 * The full view can be zoomed with the buttons or by clicking the image.
 */
export function ProjectGallery({ shots }: { shots: GalleryShot[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<GalleryShot | null>(null);
  const [zoomIndex, setZoomIndex] = useState(0);

  const open = (shot: GalleryShot) => {
    setActive(shot);
    setZoomIndex(0);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  const wide = shots.filter((s) => s.width >= s.height);
  const tall = shots.filter((s) => s.width < s.height);
  const zoom = ZOOM_STEPS[zoomIndex];
  const activeIsTall = active ? active.width < active.height : false;

  return (
    <>
      <div className="space-y-8">
        {wide.length > 0 ? (
          <div className={wide.length > 1 ? "grid gap-5 md:grid-cols-2" : ""}>
            {wide.map((shot) => (
              <Tile key={shot.src} shot={shot} tall={false} onOpen={open} />
            ))}
          </div>
        ) : null}
        {tall.length > 0 ? (
          <div className={`grid gap-5 ${tall.length > 2 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
            {tall.map((shot) => (
              <Tile key={shot.src} shot={shot} tall onOpen={open} />
            ))}
          </div>
        ) : null}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-label={active ? active.caption : "Screenshot"}
        className="m-auto h-[94vh] w-[min(72rem,96vw)] overflow-hidden rounded-2xl border border-line-strong bg-navy-900 p-0 text-fg backdrop:bg-black/80"
      >
        {active ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-2 border-b border-line px-3 py-2">
              <div className="flex items-center gap-1" role="group" aria-label="Zoom">
                <button
                  type="button"
                  onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
                  disabled={zoomIndex === 0}
                  className="grid size-9 place-items-center rounded-lg border border-line-strong hover:bg-navy-800 disabled:opacity-40"
                  aria-label="Zoom out"
                >
                  <Minus className="size-4" aria-hidden="true" />
                </button>
                <span className="w-14 text-center text-sm tabular-nums text-muted" aria-live="polite">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))}
                  disabled={zoomIndex === ZOOM_STEPS.length - 1}
                  className="grid size-9 place-items-center rounded-lg border border-line-strong hover:bg-navy-800 disabled:opacity-40"
                  aria-label="Zoom in"
                >
                  <Plus className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomIndex(0)}
                  disabled={zoomIndex === 0}
                  className="ml-1 h-9 rounded-lg border border-line-strong px-3 text-sm hover:bg-navy-800 disabled:opacity-40"
                >
                  Fit
                </button>
              </div>
              <p className="hidden flex-1 truncate px-2 text-sm text-subtle sm:block">
                {active.video ? "Use the zoom buttons to enlarge the recording." : "Click the image to zoom. Scroll to move around."}
              </p>
              <button
                type="button"
                onClick={close}
                className="ml-auto grid size-9 place-items-center rounded-lg border border-line-strong hover:bg-navy-800"
                aria-label="Close screenshot"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto bg-black/30 p-4">
              {active.video ? (
                <video
                  key={active.video}
                  src={active.video}
                  poster={active.src}
                  controls
                  autoPlay
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={active.alt}
                  className="mx-auto block rounded-md bg-black"
                  style={
                    activeIsTall
                      ? { height: `${100 * zoom}%`, width: "auto", maxWidth: "none" }
                      : { width: `${100 * zoom}%`, height: "auto", maxWidth: zoom === 1 ? "100%" : "none" }
                  }
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setZoomIndex((i) => (i === 0 ? 2 : 0))}
                  className={`mx-auto block ${zoom === 1 ? "cursor-zoom-in" : "cursor-zoom-out"}`}
                  style={{ width: activeIsTall ? `${26 * zoom}rem` : `${100 * zoom}%`, maxWidth: zoom === 1 ? "100%" : "none" }}
                  aria-label={zoom === 1 ? "Zoom in to 200%" : "Back to fit"}
                >
                  <Image
                    src={active.src}
                    alt={active.alt}
                    width={active.width}
                    height={active.height}
                    unoptimized
                    className="h-auto w-full rounded-md"
                  />
                </button>
              )}
            </div>
            <p className="border-t border-line px-4 py-3 text-sm leading-relaxed text-muted">{active.caption}</p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

function Tile({ shot, tall, onOpen }: { shot: GalleryShot; tall: boolean; onOpen: (s: GalleryShot) => void }) {
  return (
    <figure className="flex flex-col">
      <button
        type="button"
        onClick={() => onOpen(shot)}
        aria-label={`${shot.video ? "Play recording" : "View full screenshot"}: ${shot.caption}`}
        className={`group relative block w-full overflow-hidden rounded-xl border border-line-strong bg-panel-900 text-left transition-colors hover:border-accent ${
          tall ? "h-[30rem] sm:h-[34rem]" : ""
        }`}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={tall ? "(min-width: 640px) 544px, 100vw" : "(min-width: 1152px) 1088px, 100vw"}
          className={tall ? "absolute inset-0 h-full w-full object-cover object-top" : "h-auto w-full"}
        />
        {tall ? (
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950 to-transparent" />
        ) : null}
        {shot.video ? (
          <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
            <span className="grid size-16 place-items-center rounded-full bg-accent text-navy-950 shadow-lg transition-transform group-hover:scale-105">
              <Play className="ml-1 size-7 fill-current" />
            </span>
          </span>
        ) : null}
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-navy-950/85 px-2.5 py-1 text-xs text-fg opacity-90 group-hover:opacity-100">
          {shot.video ? <Play className="size-3.5" aria-hidden="true" /> : <Maximize2 className="size-3.5" aria-hidden="true" />}
          {shot.video ? `Watch recording${shot.duration ? ` (${shot.duration})` : ""}` : "View full"}
        </span>
      </button>
      <figcaption className="mt-3 max-w-[70ch] text-sm leading-relaxed text-muted">{shot.caption}</figcaption>
    </figure>
  );
}

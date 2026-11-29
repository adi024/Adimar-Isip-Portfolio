"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryShot } from "@/data/projects";

/**
 * Screenshots of the real workflow. Wide shots (n8n canvas) take the main column,
 * tall phone shots sit beside them cropped to the top and open in full on click.
 */
export function ProjectGallery({ shots }: { shots: GalleryShot[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<GalleryShot | null>(null);

  const open = (shot: GalleryShot) => {
    setActive(shot);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  const wide = shots.filter((s) => s.width >= s.height);
  const tall = shots.filter((s) => s.width < s.height);
  const twoColumn = wide.length > 0 && tall.length > 0;

  return (
    <>
      <div className={twoColumn ? "grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)]" : "grid gap-5 md:grid-cols-2"}>
        {[...wide, ...tall].map((shot) => {
          const isTall = shot.width < shot.height;
          return (
            <figure key={shot.src} className="flex flex-col">
              <button
                type="button"
                onClick={() => open(shot)}
                aria-label={`View full screenshot: ${shot.caption}`}
                className={`group relative block w-full overflow-hidden rounded-xl border border-line-strong bg-panel-900 text-left transition-colors hover:border-accent ${
                  isTall ? "h-[26rem] md:h-auto md:flex-1" : ""
                }`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes={isTall ? "(min-width: 768px) 272px, 100vw" : "(min-width: 1152px) 800px, 100vw"}
                  className={isTall ? "absolute inset-0 h-full w-full object-cover object-top" : "h-auto w-full"}
                />
                {isTall ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950 to-transparent"
                  />
                ) : null}
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-navy-950/85 px-2.5 py-1 text-xs text-fg opacity-90 group-hover:opacity-100">
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                  View full
                </span>
              </button>
              <figcaption className="mt-3 text-sm leading-relaxed text-muted">{shot.caption}</figcaption>
            </figure>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-label={active ? active.caption : "Screenshot"}
        className="m-auto max-h-[94vh] w-[min(72rem,96vw)] rounded-2xl border border-line-strong bg-navy-900 p-0 text-fg backdrop:bg-black/80"
      >
        {active ? (
          <div className="relative max-h-[94vh] overflow-auto">
            <button
              type="button"
              onClick={close}
              className="sticky left-full top-3 z-10 m-3 grid size-9 place-items-center rounded-lg border border-line-strong bg-navy-900 hover:bg-navy-800"
              aria-label="Close screenshot"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
            <div className="-mt-12 px-4 pb-5 pt-4 sm:px-6">
              <Image
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                sizes="96vw"
                className={`mx-auto h-auto rounded-lg ${active.width < active.height ? "w-full max-w-md" : "w-full"}`}
              />
              <p className="mx-auto mt-4 max-w-[70ch] text-sm leading-relaxed text-muted">{active.caption}</p>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

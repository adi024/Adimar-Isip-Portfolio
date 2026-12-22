"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { DesignItem } from "@/data/designs";

export function DesignGallery({ items }: { items: DesignItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<DesignItem | null>(null);

  const open = (item: DesignItem) => {
    setActive(item);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((item, i) =>
          item.comingSoon || !item.src ? (
            <li key={item.title} data-reveal="deal" style={{ ["--i" as string]: i % 3 }} className="mb-5 break-inside-avoid">
              <div className="overflow-hidden rounded-xl border border-dashed border-line-strong">
                <div
                  className="canvas-dots grid place-items-center p-6 text-center"
                  style={{ aspectRatio: `${item.width} / ${item.height}` }}
                >
                  <div>
                    <p className="text-sm font-medium text-accent-soft">Coming soon</p>
                    <p className="mx-auto mt-2 max-w-[28ch] text-sm text-muted">{item.description}</p>
                  </div>
                </div>
                <div className="border-t border-dashed border-line-strong px-4 py-3">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted">{item.type}</p>
                </div>
              </div>
            </li>
          ) : (
          <li key={item.src} data-reveal="deal" style={{ ["--i" as string]: i % 3 }} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={() => open(item)}
              className="poster group block w-full overflow-hidden rounded-xl border border-line bg-panel-900 text-left transition-colors hover:border-line-strong"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full"
              />
              <span className="block px-4 py-3">
                <span className="block font-medium">{item.title}</span>
                <span className="block text-sm text-muted">{item.type}</span>
              </span>
            </button>
          </li>
          ),
        )}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-label={active ? active.title : "Design preview"}
        className="m-auto max-h-[92vh] w-[min(64rem,94vw)] rounded-2xl border border-line-strong bg-navy-900 p-0 text-fg backdrop:bg-black/75"
      >
        {active ? (
          <div className="grid max-h-[92vh] overflow-auto md:grid-cols-[1.6fr_1fr]">
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="(min-width: 768px) 620px, 94vw"
              className="h-auto w-full bg-black/30 object-contain"
            />
            <div className="relative p-6">
              <button
                type="button"
                onClick={close}
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-lg border border-line-strong hover:bg-navy-800"
                aria-label="Close preview"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
              <p className="pr-10 text-sm text-subtle">{active.type}</p>
              <h3 className="mt-1 pr-10 text-xl font-medium">{active.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{active.description}</p>
              {active.tools?.length ? <p className="mt-4 text-sm text-subtle">Made with {active.tools.join(", ")}</p> : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

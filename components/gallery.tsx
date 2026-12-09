"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Shot } from "@/content/site";

/** Horizontal, snap-scrolling gallery with previous and next buttons. Swipe and trackpad scroll work too. */
export function Carousel({ shots }: { shots: Shot[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const slide = el.firstElementChild as HTMLElement | null;
    const step = slide ? slide.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
    setIndex(Math.min(shots.length - 1, Math.round(el.scrollLeft / step)));
    setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, [shots.length]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    const slide = el?.firstElementChild as HTMLElement | null;
    if (!el || !slide) return;
    el.scrollBy({ left: dir * (slide.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0")), behavior: "smooth" });
  };

  const button =
    "grid size-11 place-items-center rounded-full bg-band text-xl transition-colors hover:bg-accent hover:text-white disabled:pointer-events-none disabled:opacity-35";

  return (
    <section aria-label="More screens" aria-roledescription="carousel" className="mt-16 md:mt-24">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-sm tabular-nums text-muted" aria-live="polite">
          {index + 1} / {shots.length}
        </p>
        <div className="no-print flex gap-2">
          <button type="button" aria-label="Previous screen" className={button} onClick={() => go(-1)} disabled={edges.start}>
            ←
          </button>
          <button type="button" aria-label="Next screen" className={button} onClick={() => go(1)} disabled={edges.end}>
            →
          </button>
        </div>
      </div>
      <div
        ref={track}
        onScroll={update}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {shots.map((g, i) => (
          <figure
            key={g.alt}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${shots.length}`}
            className="shrink-0 basis-[88%] snap-start overflow-hidden rounded-[1.25rem] bg-panel md:basis-[calc(50%-0.75rem)]"
          >
            <Image
              src={g.src}
              alt={g.alt}
              style={{ objectPosition: g.position }}
              placeholder="blur"
              quality={90}
              sizes="(min-width: 1152px) 524px, (min-width: 768px) 46vw, 88vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}

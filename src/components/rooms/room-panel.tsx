"use client";

import { ArrowRight } from "lucide-react";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Reveal } from "@/components/motion/reveal";
import type { Photo } from "@/lib/media";

type RoomPanelProps = {
  index: number;
  total: number;
  name: string;
  note: string;
  body: string;
  photo: Photo;
  cta?: { label: string; onClick: () => void };
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One room. Stacked on <lg / reduced motion; on desktop (motion OK) it is a
 * horizontal panel inside the pinned track. Layout switches purely via CSS variants
 * that mirror the matchMedia query used by the gallery.
 */
export function RoomPanel({ index, total, name, note, body, photo, cta }: RoomPanelProps) {
  return (
    <article
      data-room-panel
      className="flex flex-col gap-6 lg:motion-safe:h-full lg:motion-safe:w-auto lg:motion-safe:flex-none lg:motion-safe:flex-row lg:motion-safe:items-center lg:motion-safe:gap-[4vw] lg:motion-safe:px-[5vw]"
    >
      <div
        data-room-frame
        className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl lg:motion-safe:w-[min(62vw,calc((100svh-12rem)*1.3333))] lg:motion-safe:flex-none"
      >
        <div data-room-layer className="absolute inset-0 will-change-transform">
          <ImageReveal
            photo={photo}
            parallax={0}
            from="left"
            className="absolute inset-0"
            sizes="(min-width: 1024px) 62vw, 100vw"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:motion-safe:w-[min(26vw,26rem)] lg:motion-safe:flex-none">
        <Reveal className="flex items-center gap-3">
          <span className="h-[2px] w-8 bg-brand" aria-hidden />
          <span className="text-label text-subtle tabular-nums">
            {pad(index + 1)} / {pad(total)}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h3 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-4xl">
            {name}
          </h3>
        </Reveal>
        <Reveal delay={0.1}>
          <span className="inline-flex items-center rounded-full border border-divider bg-surface px-3 py-1 text-xs font-medium text-subtle">
            {note}
          </span>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-body max-w-[44ch] text-subtle">{body}</p>
        </Reveal>
        {cta ? (
          <Reveal delay={0.2}>
            <button
              type="button"
              onClick={cta.onClick}
              className="group mt-2 inline-flex min-h-11 items-center gap-3 rounded-full bg-brand px-6 text-sm font-semibold text-ink-deep transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {cta.label}
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </button>
          </Reveal>
        ) : null}
      </div>
    </article>
  );
}

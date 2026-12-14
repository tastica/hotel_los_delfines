"use client";

import { useI18n } from "@/components/providers/i18n";
import { useBooking } from "@/components/providers/booking";
import { ImageReveal } from "@/components/motion/image-reveal";
import { RevealText } from "@/components/motion/reveal-text";
import { Reveal } from "@/components/motion/reveal";
import { photos } from "@/lib/media";

export function Breakfast() {
  const { t } = useI18n();
  const booking = useBooking();

  return (
    <section
      id="desayuno"
      aria-label={t.breakfast.title}
      className="relative overflow-hidden bg-gradient-to-b from-paper via-accent to-accent"
    >
      <div className="container-x section-y">
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-[2vw]">
          <ImageReveal
            photo={photos.breakfast}
            from="left"
            parallax={5}
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="aspect-[4/3] w-full rounded-2xl lg:col-span-7 lg:row-start-1"
          />

          <div className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-center">
            <Reveal className="flex items-center gap-3">
              <span className="h-[2px] w-12 bg-brand" aria-hidden />
              <p className="text-label text-subtle">{t.breakfast.label}</p>
            </Reveal>
            <RevealText
              lines={[t.breakfast.title]}
              className="text-section font-display font-semibold text-ink"
            />
            <Reveal delay={0.1}>
              <p className="text-intro max-w-[40ch] text-text/80">{t.breakfast.body}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <button
                type="button"
                onClick={booking.open}
                className="group relative inline-flex min-h-11 items-center text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <span className="relative py-1">
                  {t.breakfast.cta}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-[0.28] bg-brand transition-transform duration-300 ease-expo group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </span>
              </button>
            </Reveal>
          </div>

          <figure className="relative z-10 w-[78%] justify-self-end lg:col-span-5 lg:col-start-7 lg:row-start-2 lg:-mt-[9vw] lg:w-full lg:justify-self-auto">
            <ImageReveal
              photo={photos.reception}
              from="right"
              parallax={11}
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="aspect-[4/3] w-full rounded-2xl ring-[10px] ring-accent"
            />
            <figcaption className="mt-4 flex items-baseline gap-4">
              <span className="text-label text-subtle">{t.breakfast.detailLabel}</span>
              <span className="text-sm text-text/80">{t.breakfast.detail}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

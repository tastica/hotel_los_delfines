"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ArrowRight } from "lucide-react";
import { photos } from "@/lib/media";
import { ease } from "@/lib/motion";
import { useI18n } from "@/components/providers/i18n";
import { useBooking } from "@/components/providers/booking";
import { scrollToId } from "@/components/providers/smooth-scroll";
import { RevealText } from "@/components/motion/reveal-text";

/**
 * Arrival. A 185vh runway with a sticky 100svh stage: as the visitor scrolls, the photo
 * settles into a rounded frame on the paper background while the text drifts up and fades.
 * Normal scrolling only. Reduced motion → a static full-bleed hero.
 */
export function Hero() {
  const { t, locale } = useI18n();
  const booking = useBooking();
  const reduce = useReducedMotion();
  const runway = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: runway, offset: ["start start", "end end"] });

  const clip = useTransform(p, [0, 1], [0, 1], {
    clamp: true,
  });
  const clipPath = useTransform(
    clip,
    (v) => `inset(${(v * 5).toFixed(2)}svh ${(v * 5).toFixed(2)}vw ${(v * 5).toFixed(2)}svh ${(v * 5).toFixed(2)}vw round ${(v * 24).toFixed(1)}px)`,
  );
  // Image never drops below 1 inside the shrinking frame, so no backdrop shows at the edges.
  const imgScale = useTransform(p, [0, 1], [1.1, 1]);
  const textY = useTransform(p, [0, 0.55], [0, -90]);
  const textOpacity = useTransform(p, [0, 0.5], [1, 0]);
  const shade = useTransform(p, [0, 0.8], [1, 0.55]);

  const frameStyle = reduce ? undefined : { clipPath };
  const scrollStyle = reduce ? undefined : { scale: imgScale };
  const textStyle = reduce ? undefined : { y: textY, opacity: textOpacity };

  return (
    <section
      ref={runway}
      id="inicio"
      className={reduce ? "relative bg-paper" : "relative bg-paper h-[185vh]"}
    >
      <div className="sticky top-0 h-[100svh] min-h-[640px] overflow-hidden">
        <motion.div className="absolute inset-0 overflow-hidden bg-ink-deep" style={frameStyle}>
          <motion.div className="absolute inset-0" style={scrollStyle}>
            <motion.div
              className="absolute inset-0"
              initial={reduce ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.4, ease: ease.expo }}
            >
              <Image
                src={photos.facade.src}
                alt={photos.facade.alt[locale]}
                fill
                priority
                sizes="100vw"
                className="object-cover object-[72%_70%] md:object-[50%_60%]"
              />
            </motion.div>
          </motion.div>
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-ink-deep/75 via-ink-deep/25 to-transparent"
            style={reduce ? undefined : { opacity: shade }}
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-deep/45 to-transparent"
          />
        </motion.div>

        <motion.div
          className="container-x relative z-10 flex h-full flex-col justify-end pb-10 md:pb-14"
          style={textStyle}
        >
          <div className="grid grid-cols-4 items-end gap-x-6 md:grid-cols-12">
            <div className="col-span-4 md:col-span-9 lg:col-span-8">
              <motion.p
                className="text-label mb-5 flex items-center gap-3 text-white/90 md:mb-7"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: ease.expo, delay: 0.1 }}
              >
                <span aria-hidden className="h-px w-8 bg-brand" />
                {t.hero.eyebrow}
              </motion.p>
              <RevealText
                as="h1"
                trigger="mount"
                lines={[...t.hero.title]}
                className="text-hero text-white"
                delay={0.15}
              />
              <motion.p
                className="text-intro mt-6 max-w-[34ch] text-white/80 md:mt-8"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: ease.expo, delay: 0.45 }}
              >
                {t.hero.intro}
              </motion.p>
              <motion.div
                className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: ease.expo, delay: 0.6 }}
              >
                <button
                  type="button"
                  onClick={() => booking.open()}
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-[0.95rem] font-semibold text-ink transition-[background-color,transform] duration-200 hover:bg-[#ffc91a] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {t.hero.primary}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId("equipetrol")}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 text-[0.95rem] font-medium text-white backdrop-blur-md transition-[background-color,border-color] duration-200 hover:border-white/60 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {t.hero.secondary}
                </button>
              </motion.div>
            </div>

            <div className="col-span-4 hidden flex-col items-end gap-8 text-white/70 md:col-span-3 md:flex lg:col-span-4">
              <p aria-hidden className="text-label tabular-nums">
                17°47′S · 63°11′W
              </p>
              <div className="flex items-center gap-4">
                <span className="text-label text-white/80">{t.hero.scroll}</span>
                <span aria-hidden className="relative block h-14 w-px overflow-hidden bg-white/25">
                  <motion.span
                    className="absolute inset-x-0 top-0 h-1/2 bg-brand"
                    animate={reduce ? undefined : { y: ["-100%", "200%"] }}
                    transition={{ duration: 2.2, ease: ease.quart, repeat: Infinity, repeatDelay: 0.4 }}
                  />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

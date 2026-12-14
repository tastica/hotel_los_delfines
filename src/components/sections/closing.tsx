"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ArrowRight } from "lucide-react";
import { photos } from "@/lib/media";
import { useI18n } from "@/components/providers/i18n";
import { useBooking } from "@/components/providers/booking";
import { Reveal } from "@/components/motion/reveal";
import { RevealText } from "@/components/motion/reveal-text";

export function Closing() {
  const { t, locale } = useI18n();
  const { open } = useBooking();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  const photo = photos.facade;

  return (
    <section
      id="reservar"
      ref={ref}
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-ink-deep text-white"
    >
      <motion.div className="absolute inset-0 -z-10" style={reduce ? undefined : { scale }}>
        <Image
          src={photo.src}
          alt={photo.alt[locale]}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-deep via-ink-deep/45 to-ink-deep/5" />

      <div className="container-x pt-40 pb-12 md:pb-16">
        <div className="mb-8 h-px w-16 bg-brand" />
        <RevealText
          lines={[t.closing.title]}
          className="text-hero max-w-[16ch] text-white"
        />
        <Reveal delay={0.15}>
          <p className="text-intro mt-8 max-w-xl text-white/85">{t.closing.body}</p>
        </Reveal>
        <Reveal delay={0.25} className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={open}
            className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-brand px-8 text-base font-semibold text-ink transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {t.closing.primary}
            <ArrowRight
              className="size-5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={open}
            className="inline-flex min-h-14 items-center rounded-full border border-white/35 px-8 text-base font-medium text-white transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            {t.closing.secondary}
          </button>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-white/20 pt-6 text-sm text-white/75 sm:grid-cols-2 sm:gap-8">
          <p className="flex items-center gap-3">
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>
          <p className="sm:text-right">{t.booking.demo}</p>
        </div>
      </div>
    </section>
  );
}

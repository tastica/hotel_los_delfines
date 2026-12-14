"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ArrowUpRight, Info } from "lucide-react";
import { useI18n } from "@/components/providers/i18n";
import { Reveal } from "@/components/motion/reveal";
import { RevealText } from "@/components/motion/reveal-text";
import { AerialVideo } from "@/components/location/aerial-video";
import { CityMap } from "@/components/location/city-map";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Delfines+Collection+Hotel+by+Mercure+Santa+Cruz+de+la+Sierra";

export function Location() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const pinRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });

  const side = useTransform(scrollYProgress, [0, 0.55], [14, 0], { clamp: true });
  const vert = useTransform(scrollYProgress, [0, 0.55], [11, 0], { clamp: true });
  const radius = useTransform(scrollYProgress, [0, 0.55], [20, 0], { clamp: true });
  const clip = useMotionTemplate`inset(${vert}% ${side}% ${vert}% ${side}% round ${radius}px)`;
  const pad = useMotionTemplate`${side}%`;
  const padV = useMotionTemplate`${vert}%`;

  return (
    <section id="ubicacion" className="grain relative bg-ink-deep text-white">
      <div ref={pinRef} className={reduce ? "relative h-svh" : "relative h-[170svh]"}>
        <div className="sticky top-0 h-svh overflow-hidden">
          <motion.div
            className="absolute inset-0"
            style={reduce ? { clipPath: "inset(0)" } : { clipPath: clip }}
          >
            <AerialVideo className="absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-ink-deep/20 to-ink-deep/30" />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute inset-0 flex flex-col justify-end"
            style={reduce ? undefined : { paddingInline: pad, paddingBlock: padV }}
          >
            <div className="px-5 pb-5 sm:px-8 sm:pb-8 md:px-10 md:pb-10">
              <p className="text-label mb-5 text-brand">{t.location.label}</p>
              <RevealText
                lines={[t.location.title]}
                className="text-section max-w-[14ch] text-white sm:max-w-[18ch]"
              />
              <p className="mt-6 flex max-w-md items-start gap-2 text-xs leading-snug text-white/80 sm:text-sm">
                <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span>{t.location.videoNote}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container-x section-y grid grid-cols-4 gap-y-14 md:grid-cols-12 md:gap-x-8">
        <div className="col-span-4 md:col-span-5">
          <Reveal>
            <p className="text-intro max-w-md text-white/85">{t.location.body}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 border-t border-white/15 pt-6">
            <p className="text-label text-white/60">{t.location.addressLabel}</p>
            <p className="mt-3 text-lg font-medium text-white">{t.location.address}</p>
            <p className="mt-1 text-sm text-white/60">{t.location.addressNote}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {t.location.directions}
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>

        <div className="col-span-4 md:col-span-6 md:col-start-7">
          <ul className="border-t border-white/15">
            {t.location.nearby.map((n, i) => (
              <Reveal
                as="li"
                key={n.label}
                delay={i * 0.08}
                className="flex items-baseline justify-between gap-6 border-b border-white/15 py-5"
              >
                <span className="text-body text-white/85">{n.label}</span>
                <span className="text-right text-sm tabular-nums text-white/60">{n.value}</span>
              </Reveal>
            ))}
          </ul>
          <div className="mx-auto mt-12 aspect-square w-full max-w-sm md:max-w-none">
            <CityMap />
          </div>
        </div>
      </div>
    </section>
  );
}

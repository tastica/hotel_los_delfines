"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { photos } from "@/lib/media";
import { useI18n } from "@/components/providers/i18n";
import { Reveal } from "@/components/motion/reveal";
import { RevealText } from "@/components/motion/reveal-text";
import { ImageReveal } from "@/components/motion/image-reveal";

function Word({
  word,
  index,
  total,
  progress,
  reduce,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = index / total;
  const end = Math.min(1, start + 2.5 / total);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return (
    <motion.span style={reduce ? undefined : { opacity }} className="inline-block">
      {word}
      {" "}
    </motion.span>
  );
}

export function Intro() {
  const { t } = useI18n();
  const reduce = !!useReducedMotion();
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: bodyRef, offset: ["start 85%", "end 50%"] });
  const words = t.intro.body.split(" ");

  return (
    <section id="equipetrol" className="section-y relative bg-paper text-text">
      <div className="container-x">
        <div className="grid grid-cols-4 gap-x-6 md:grid-cols-12">
          <div className="col-span-4 md:col-span-7 lg:col-span-6">
            <Reveal>
              <p className="text-label flex items-center gap-3 text-subtle">
                <span aria-hidden className="h-px w-8 bg-brand" />
                {t.intro.label}
              </p>
            </Reveal>
            <RevealText lines={[t.intro.title]} className="text-section mt-8 text-ink md:mt-10" />
            <p ref={bodyRef} className="text-intro mt-10 text-ink md:mt-14">
              <span className="sr-only">{t.intro.body}</span>
              <span aria-hidden>
                {words.map((w, i) => (
                  <Word
                    key={`${w}-${i}`}
                    word={w}
                    index={i}
                    total={words.length}
                    progress={scrollYProgress}
                    reduce={reduce}
                  />
                ))}
              </span>
            </p>
          </div>

          <div className="col-span-4 mt-14 flex gap-5 md:col-span-5 md:col-start-8 md:mt-32 lg:col-span-5">
            <Reveal className="w-px shrink-0 self-stretch bg-brand/0" aria-hidden>
              <span className="block h-full w-px bg-brand" />
            </Reveal>
            <div className="min-w-0 flex-1">
              <ImageReveal
                photo={photos.reception}
                from="bottom"
                parallax={7}
                sizes="(min-width: 1024px) 38vw, (min-width: 768px) 42vw, 90vw"
                className="aspect-[4/5] w-full rounded-2xl bg-ink-deep"
              />
              <Reveal delay={0.2}>
                <p aria-hidden className="text-label mt-4 flex justify-between text-subtle tabular-nums">
                  <span>Delfines Collection</span>
                  <span>17°47′S · 63°11′W</span>
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-1 border-t border-divider sm:grid-cols-3 md:mt-28">
          {t.intro.stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.12}
              className={`flex flex-col gap-3 border-b border-divider py-8 sm:border-b-0 sm:py-10 ${
                i > 0 ? "sm:border-l sm:pl-8 lg:pl-12" : ""
              }`}
            >
              <dt className="text-label order-2 text-subtle">{s.label}</dt>
              <dd className="font-display text-[clamp(2rem,1.2rem+2.6vw,3.5rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                {s.value}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

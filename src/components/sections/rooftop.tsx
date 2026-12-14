"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useI18n } from "@/components/providers/i18n";
import { Reveal } from "@/components/motion/reveal";
import { RevealText } from "@/components/motion/reveal-text";
import { WebglLayer, hasWebGL } from "@/components/rooftop/webgl-layer";
import type { RippleInput } from "@/components/three/rooftop-water-canvas";
import { photos } from "@/lib/media";

const photo = photos.poolRooftop;

export function Rooftop() {
  const { t, locale } = useI18n();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const ripples = useRef<RippleInput[]>([]);
  const lastPointer = useRef({ x: -1e3, y: -1e3, t: 0 });

  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  // Section progress for the scrubbed zoom (full length) and the frame opening (enter only).
  const { scrollYProgress: full } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });
  const { scrollYProgress: enter } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });

  const insetY = useTransform(enter, [0, 1], [9, 0]);
  const insetX = useTransform(enter, [0, 1], [6, 0]);
  const radius = useTransform(enter, [0, 1], [28, 0]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
  const staticScale = useTransform(full, [0, 1], [1.08, 1]);
  const staticY = useTransform(full, [0, 1], ["1.3%", "0%"]);
  const lineScale = useTransform(enter, [0.35, 1], [0, 1]);

  // Load WebGL only when near the viewport, supported, and motion is allowed.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasWebGL()) setEnabled(true);
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  // Render frames only while in view.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const spawn = (e: React.PointerEvent, force: boolean) => {
    if (!enabled) return;
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = 1 - (e.clientY - rect.top) / rect.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) return;
    const last = lastPointer.current;
    const now = performance.now();
    const moved = Math.hypot(e.clientX - last.x, e.clientY - last.y);
    if (!force && (moved < 48 || now - last.t < 140)) return;
    lastPointer.current = { x: e.clientX, y: e.clientY, t: now };
    ripples.current.push({ x, y });
  };

  return (
    <section
      ref={sectionRef}
      id="rooftop"
      aria-label={t.rooftop.label}
      className="relative bg-ink-deep"
      style={{ height: reduce ? "100svh" : "130svh", minHeight: reduce ? 560 : undefined }}
    >
      <div className="sticky top-0 h-svh min-h-[560px] overflow-hidden">
        <motion.div
          ref={frameRef}
          className="absolute inset-0 overflow-hidden bg-ink-deep"
          style={reduce ? undefined : { clipPath }}
          onPointerMove={(e) => spawn(e, false)}
          onPointerDown={(e) => spawn(e, true)}
        >
          {/* Base layer: always the real photo. */}
          <motion.div
            className="absolute inset-0"
            style={reduce ? undefined : { scale: staticScale, y: staticY }}
          >
            <Image
              src={photo.src}
              alt={photo.alt[locale]}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>

          {enabled && (
            <WebglLayer
              src={photo.src}
              imgAspect={photo.width / photo.height}
              progress={full}
              ripples={ripples}
              active={active}
            />
          )}

          {/* Legibility gradients (subtle). */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[55%] bg-linear-to-b from-ink-deep/55 via-ink-deep/10 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-linear-to-t from-ink-deep/55 to-transparent"
          />

          {/* Horizon hairline */}
          {!reduce && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-[56%] h-px origin-left bg-white/35"
              style={{ scaleX: lineScale }}
            />
          )}

          {/* Copy in the sky */}
          <div className="container-x pointer-events-none relative grid gap-6 pt-[max(7rem,16svh)] text-white lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="text-label text-white/85">{t.rooftop.label}</p>
              </Reveal>
              <RevealText
                lines={[t.rooftop.title]}
                className="mt-5 max-w-[14ch] font-display text-[clamp(2.75rem,1rem+6.4vw,8rem)] leading-[0.96] font-semibold tracking-[-0.035em] text-balance"
                delay={0.1}
              />
            </div>
            <Reveal delay={0.25} className="lg:col-span-3 lg:col-start-10 lg:pb-[0.6em]">
              <p className="text-body max-w-sm border-l border-brand/80 pl-5 text-white/90">{t.rooftop.body}</p>
            </Reveal>
          </div>

          {/* Captions */}
          <div className="container-x pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 pb-6 text-white sm:pb-8">
            <p className="flex items-center gap-2 text-[0.8125rem] text-white/90">
              <span aria-hidden className="size-1.5 rounded-full bg-brand" />
              {t.rooftop.caption}
            </p>
            <p className="text-right text-[0.6875rem] tracking-wide text-white/70">
              {t.rooftop.textureNote}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

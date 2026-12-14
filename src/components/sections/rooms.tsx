"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/components/providers/i18n";
import { useBooking } from "@/components/providers/booking";
import { RevealText } from "@/components/motion/reveal-text";
import { Reveal } from "@/components/motion/reveal";
import { RoomPanel } from "@/components/rooms/room-panel";
import { photos, type Photo } from "@/lib/media";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DESKTOP_MOTION = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const pad = (n: number) => String(n).padStart(2, "0");

export function Rooms() {
  const { t } = useI18n();
  const booking = useBooking();
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const items = t.rooms.items;

  useGSAP(
    () => {
      const stage = stageRef.current;
      const track = trackRef.current;
      if (!stage || !track) return;
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
              if (counterRef.current) {
                const n = Math.min(items.length, Math.round(self.progress * (items.length - 1)) + 1);
                counterRef.current.textContent = `${pad(n)} / ${pad(items.length)}`;
              }
            },
          },
        });

        // Inner parallax: image drifts against the track.
        track.querySelectorAll<HTMLElement>("[data-room-layer]").forEach((layer) => {
          gsap.set(layer, { scale: 1.08 });
          gsap.fromTo(
            layer,
            { xPercent: -3 },
            {
              xPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: layer.parentElement,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        document.fonts?.ready.then(refresh);
        return () => window.removeEventListener("load", refresh);
      });

      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [items.length] },
  );

  return (
    <section id="habitaciones" aria-label={t.rooms.title} className="relative bg-paper">
      <div className="container-x section-y pb-10 lg:pb-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-brand" aria-hidden />
              <p className="text-label text-subtle">{t.rooms.label}</p>
            </Reveal>
            <RevealText
              lines={[t.rooms.title]}
              className="text-section font-display font-semibold text-ink"
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-intro max-w-[46ch] text-subtle">{t.rooms.intro}</p>
          </Reveal>
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative overflow-hidden pb-[var(--section-y)] lg:motion-safe:h-svh lg:motion-safe:pb-0"
      >
        <div
          ref={trackRef}
          className="container-x flex flex-col gap-16 lg:motion-safe:h-full lg:motion-safe:w-max lg:motion-safe:flex-row lg:motion-safe:gap-0 lg:motion-safe:px-0"
        >
          {items.map((item, i) => (
            <RoomPanel
              key={item.key}
              index={i}
              total={items.length}
              name={item.name}
              note={item.note}
              body={item.body}
              photo={photos[item.key as keyof typeof photos] as Photo}
              cta={i === items.length - 1 ? { label: t.rooms.cta, onClick: booking.open } : undefined}
            />
          ))}
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-8 hidden lg:motion-safe:block"
        >
          <div className="container-x flex items-center gap-6">
            <div className="relative h-px flex-1 bg-divider">
              <div
                ref={barRef}
                className="absolute inset-x-0 top-1/2 h-[3px] origin-left -translate-y-1/2 scale-x-0 bg-brand"
              />
            </div>
            <span ref={counterRef} className="text-label text-subtle tabular-nums">
              {pad(1)} / {pad(items.length)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

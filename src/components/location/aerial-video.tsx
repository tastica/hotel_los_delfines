"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { videos } from "@/lib/media";
import { cn } from "@/lib/utils";

const clips = [videos.aerialA, videos.aerialB];

/**
 * Two stacked aerial clips that crossfade every ~9s. Only the visible clip plays, and only
 * while the container is on screen. Reduced motion: poster still only.
 */
export function AerialVideo({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % clips.length), 9000);
    return () => window.clearInterval(id);
  }, [reduce, inView]);

  useEffect(() => {
    if (reduce) return;
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (inView && i === active) v.play().catch(() => {});
      else v.pause();
    });
  }, [inView, active, reduce]);

  if (reduce) {
    return (
      <div className={cn("relative", className)}>
        <Image src={videos.aerialA.poster} alt="" fill sizes="100vw" className="object-cover" />
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={cn("relative", className)} aria-hidden="true">
      {clips.map((c, i) => (
        <video
          key={c.src}
          ref={(el) => {
            refs.current[i] = el;
          }}
          src={c.src}
          poster={c.poster}
          muted
          playsInline
          loop
          preload="none"
          tabIndex={-1}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out",
            i === active ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
    </div>
  );
}

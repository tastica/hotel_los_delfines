"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { Photo } from "@/lib/media";
import { duration, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/providers/i18n";

type ImageRevealProps = {
  photo: Photo;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Parallax travel in % of the frame (0 disables). Image is over-scaled to hide edges. */
  parallax?: number;
  /** Mask direction for the clip reveal. */
  from?: "bottom" | "left" | "right" | "top";
};

const clipFrom = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/**
 * Clip-mask reveal with gentle 1.12 → 1 settle, plus optional scroll parallax.
 * The wrapper must be sized by the caller (aspect-ratio or explicit height) — it fills it.
 * The in-view observer lives on the unclipped wrapper; observing the clipped layer itself
 * never reports an intersection (its visible area is zero).
 */
export function ImageReveal({
  photo,
  className,
  imageClassName,
  sizes = "100vw",
  priority,
  parallax = 8,
  from = "bottom",
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { locale } = useI18n();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);
  const p = reduce ? 0 : parallax;

  const mask: Variants = {
    hidden: { clipPath: clipFrom[from] },
    show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: duration.image + 0.2, ease: ease.expo } },
  };
  const settle: Variants = {
    hidden: { scale: 1.12 },
    show: { scale: 1, transition: { duration: duration.image + 0.6, ease: ease.expo } },
  };

  return (
    <motion.div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div className="absolute inset-0" variants={mask}>
        <motion.div className="absolute inset-0" style={p ? { y, scale: 1 + (p * 2.2) / 100 } : undefined}>
          <motion.div className="absolute inset-0" variants={settle}>
            <Image
              src={photo.src}
              alt={photo.alt[locale]}
              fill
              sizes={sizes}
              priority={priority}
              className={cn("object-cover", imageClassName)}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

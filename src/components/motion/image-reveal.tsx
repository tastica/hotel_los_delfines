"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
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
 * Clip-mask reveal with gentle 1.04 → 1 settle, plus optional scroll parallax.
 * The wrapper must be sized by the caller (aspect-ratio or explicit height) — it fills it.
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

  return (
    <motion.div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
      initial={reduce ? false : { clipPath: clipFrom[from] }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: duration.image + 0.2, ease: ease.expo }}
    >
      <motion.div
        className="absolute inset-0"
        style={p ? { y, scale: 1 + (p * 2.2) / 100 } : undefined}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: duration.image + 0.6, ease: ease.expo }}
        >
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
  );
}

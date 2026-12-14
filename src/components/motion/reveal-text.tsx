"use client";

import { motion, type Variants } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { duration, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealTextProps = {
  /** Each string is rendered as its own masked line. */
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** "view" (default) reveals on enter; "mount" reveals immediately on load (hero). */
  trigger?: "view" | "mount";
};

/**
 * Apple-style masked line reveal for headlines. Text is real DOM text (accessible, selectable).
 * The viewport observer sits on the (always visible) heading itself — the inner lines start
 * clipped by their masks, so observing them directly would never fire.
 */
export function RevealText({
  lines,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  trigger = "view",
}: RevealTextProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.h2;

  const line: Variants = {
    hidden: { y: "105%", opacity: 0 },
    show: (i: number) => ({
      y: "0%",
      opacity: 1,
      transition: { duration: duration.text + 0.25, ease: ease.expo, delay: delay + i * stagger },
    }),
  };

  const triggerProps =
    trigger === "mount"
      ? { animate: "show" }
      : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={className} initial={reduce ? false : "hidden"} {...triggerProps}>
      {lines.map((text, i) => (
        <span key={`${text}-${i}`} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span className={cn("block will-change-transform", lineClassName)} variants={line} custom={i}>
            {text}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";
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

/** Apple-style masked line reveal for headlines. Text is real DOM text (accessible, selectable). */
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
  const Tag = as;
  const animateProps =
    trigger === "mount"
      ? { animate: { y: "0%", opacity: 1 } }
      : { whileInView: { y: "0%", opacity: 1 }, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={cn("block will-change-transform", lineClassName)}
            initial={reduce ? false : { y: "105%", opacity: 0 }}
            {...animateProps}
            transition={{ duration: duration.text + 0.25, ease: ease.expo, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ease } from "@/lib/motion";

const lines = [
  "M-20 120 L420 120",
  "M-20 210 L420 210",
  "M-20 300 L420 300",
  "M90 -20 L90 420",
  "M200 -20 L200 420",
  "M310 -20 L310 420",
  "M-20 360 L420 40",
];

/** Abstract, decorative composition — not a real map. */
export function CityMap() {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full overflow-visible"
    >
      <g transform="rotate(-12 200 200)">
        {lines.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth={1}
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1.6, ease: ease.expo, delay: i * 0.1 }}
          />
        ))}
      </g>
      <circle cx={214} cy={196} r={22} fill="none" stroke="rgba(244,185,0,0.35)" strokeWidth={1} />
      {!reduce && (
        <motion.circle
          cx={214}
          cy={196}
          fill="none"
          stroke="#F4B900"
          strokeWidth={1}
          initial={{ r: 5, opacity: 0.7 }}
          animate={{ r: 34, opacity: 0 }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <circle cx={214} cy={196} r={5} fill="#F4B900" />
      <line x1={214} y1={196} x2={262} y2={156} stroke="rgba(255,255,255,0.35)" strokeWidth={1} />
      <text
        x={268}
        y={156}
        fill="rgba(255,255,255,0.8)"
        fontSize={11}
        letterSpacing={2.2}
        style={{ textTransform: "uppercase" }}
      >
        Equipetrol
      </text>
    </svg>
  );
}

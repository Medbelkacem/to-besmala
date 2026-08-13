"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { EASE } from "@/lib/motion";

const STROKES: string[] = [
  // profile: forehead to muzzle
  "M 60 264 C 92 236 122 196 146 152 C 152 140 162 132 176 128",
  // muzzle, mouth, jaw
  "M 60 264 C 50 272 54 285 67 289 C 85 295 105 296 122 292",
  // cheek line
  "M 122 292 C 148 288 168 272 178 246",
  // throat / front of neck
  "M 128 296 C 140 340 166 386 198 432",
  // back of neck
  "M 184 142 C 214 200 250 300 276 432",
  // ear
  "M 186 150 C 214 128 244 122 262 132 C 250 156 222 172 196 172",
  // horns
  "M 158 130 C 172 88 200 56 244 32 C 262 22 276 24 284 34",
  "M 176 126 C 194 86 224 58 268 38 C 286 30 298 34 304 44",
];

const RIDGES: Array<[number, number, number, number]> = [
  [166, 112, 179, 118],
  [180, 94, 193, 101],
  [196, 78, 209, 86],
  [214, 64, 226, 73],
  [232, 52, 243, 62],
  [184, 108, 197, 114],
  [198, 90, 211, 97],
  [214, 74, 227, 82],
  [232, 61, 244, 70],
  [250, 50, 261, 59],
];

/**
 * An abstract gazelle drawn as a single-weight line study.
 * A metaphor, not a portrait.
 */
export default function GazelleSilhouette({ className = "" }: { className?: string }) {
  const reduced = usePrefersReducedMotion();

  return (
    <svg
      viewBox="0 0 360 460"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <radialGradient id="gazelle-glow" cx="32%" cy="48%" r="42%">
          <stop offset="0%" stopColor="#b89b63" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#b89b63" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="118" cy="222" r="150" fill="url(#gazelle-glow)" />

      <g
        stroke="currentColor"
        strokeWidth={1.15}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {STROKES.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            initial={reduced ? { pathLength: 1, opacity: 0 } : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.85 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              pathLength: { duration: reduced ? 0 : 2.1, ease: EASE, delay: i * 0.14 },
              opacity: { duration: 0.7, delay: i * 0.14 },
            }}
          />
        ))}

        {RIDGES.map(([x1, y1, x2, y2], i) => (
          <motion.line
            key={`${x1}-${y1}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            strokeWidth={0.8}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.45 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 1.4 + i * 0.05 }}
          />
        ))}
      </g>

      {/* The eye — the only filled shape in the drawing */}
      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, delay: reduced ? 0.2 : 1.9, ease: EASE }}
      >
        <path
          d="M 94 226 C 103 212 125 210 134 224 C 125 238 103 240 94 226 Z"
          fill="#0b0b0a"
          stroke="currentColor"
          strokeWidth={1.15}
        />
        <circle cx="115" cy="225" r="4.6" fill="currentColor" />
        <circle
          cx="113"
          cy="222.5"
          r="1.5"
          fill="#e8e0d0"
          className={reduced ? "" : "animate-ember"}
        />
      </motion.g>
    </svg>
  );
}

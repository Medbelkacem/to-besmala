"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useLanguage } from "@/lib/language";
import { EASE, viewportSoft } from "@/lib/motion";
import ChapterHeader from "./ChapterHeader";

export default function Contradiction() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const flip = dir === "rtl" ? -1 : 1;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });
  const rawScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const lineScale = useSpring(rawScale, { stiffness: 90, damping: 26, mass: 0.5 });

  const offset = reduced ? 0 : 46;

  return (
    <div className="relative mx-auto w-full max-w-6xl overflow-x-clip px-6 py-28 md:py-40">
      <ChapterHeader
        label={t.contradiction.label}
        title={t.contradiction.title}
        align="center"
        className="mb-16 items-center text-center md:mb-24"
      />

      {/* Column titles */}
      <div className="grid grid-cols-2 gap-6 border-b border-paper/10 pb-6">
        <motion.p
          className="type-label text-start text-[9px] text-paper/45 sm:text-[10px]"
          initial={{ opacity: 0, x: -offset * flip }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportSoft}
          transition={{ duration: 1, ease: EASE }}
        >
          {t.contradiction.left}
        </motion.p>
        <motion.p
          className="type-label text-end text-[9px] text-gold/60 sm:text-[10px]"
          initial={{ opacity: 0, x: offset * flip }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportSoft}
          transition={{ duration: 1, ease: EASE }}
        >
          {t.contradiction.right}
        </motion.p>
      </div>

      <div ref={ref} className="relative">
        {/* the seam between the two pages */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/35 to-transparent"
          style={{ scaleY: reduced ? 1 : lineScale }}
        />

        <ul className="divide-y divide-paper/8">
          {t.contradiction.pairs.map((pair, i) => (
            <li key={pair.left} className="py-9 sm:py-11">
              <div className="grid grid-cols-2 items-center gap-6">
                <motion.span
                  className="type-chapter text-start text-[1.35rem] leading-tight text-paper/85 sm:text-[2rem]"
                  initial={{ opacity: 0, x: -offset * flip, filter: reduced ? "none" : "blur(6px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={viewportSoft}
                  transition={{ duration: 1, ease: EASE, delay: i * 0.04 }}
                >
                  {pair.left}
                </motion.span>
                <motion.span
                  className="type-chapter text-end text-[1.35rem] leading-tight text-paper/85 sm:text-[2rem]"
                  initial={{ opacity: 0, x: offset * flip, filter: reduced ? "none" : "blur(6px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={viewportSoft}
                  transition={{ duration: 1, ease: EASE, delay: 0.08 + i * 0.04 }}
                >
                  {pair.right}
                </motion.span>
              </div>
              <motion.p
                className="type-body mx-auto mt-4 max-w-md text-center text-[0.95rem] italic text-paper/40"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={viewportSoft}
                transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
              >
                {pair.line}
              </motion.p>
            </li>
          ))}
        </ul>
      </div>

      <motion.p
        className="type-body mx-auto mt-14 max-w-lg text-center text-paper/45"
        initial={{ opacity: 0, y: reduced ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportSoft}
        transition={{ duration: 1.2, ease: EASE }}
      >
        {t.contradiction.closing}
      </motion.p>
    </div>
  );
}

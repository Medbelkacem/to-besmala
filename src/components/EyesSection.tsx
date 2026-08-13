"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useLanguage } from "@/lib/language";
import { lineVariants, staggerVariants, viewportSoft } from "@/lib/motion";
import ChapterHeader from "./ChapterHeader";
import GazelleSilhouette from "./GazelleSilhouette";

export default function EyesSection() {
  const { t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const artY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["8%", "-8%"]);

  const container = staggerVariants(reduced, 0.22);
  const line = lineVariants(reduced);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-6xl px-6 py-28 md:py-40">
      <ChapterHeader
        label={t.eyes.label}
        title={t.eyes.title}
        className="mb-16 md:mb-24"
      />

      <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={viewportSoft}
          >
            {t.eyes.statement.map((text, i) => (
              <motion.p
                key={i}
                variants={line}
                className="type-statement text-balance text-paper"
              >
                {text}
              </motion.p>
            ))}
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="my-10 h-px w-24 origin-left bg-gold/30 rtl:origin-right"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportSoft}
            transition={{ duration: 1.1, delay: 0.3 }}
          />

          <motion.div
            className="max-w-xl space-y-6"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={viewportSoft}
          >
            {t.eyes.body.map((text, i) => (
              <motion.p key={i} variants={line} className="type-body">
                {text}
              </motion.p>
            ))}
          </motion.div>

          <p className="type-label mt-12 text-[10px] text-gold/45">{t.eyes.margin}</p>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[26rem]"
          style={{ y: artY }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 blur-3xl"
            style={{
              background:
                "radial-gradient(50% 45% at 40% 45%, rgba(142,36,48,0.14), transparent 70%)",
            }}
          />
          <GazelleSilhouette className="h-auto w-full text-paper/70" />
        </motion.div>
      </div>
    </div>
  );
}

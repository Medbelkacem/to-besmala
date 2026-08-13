"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useLanguage } from "@/lib/language";
import { EASE, lineVariants, staggerVariants, viewportSoft } from "@/lib/motion";
import ChapterHeader from "./ChapterHeader";

export default function Introduction() {
  const { t, lang } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const container = staggerVariants(reduced, 0.2);
  const line = lineVariants(reduced);

  return (
    <div className="relative mx-auto w-full max-w-6xl px-6 pb-32 pt-24 md:pb-44 md:pt-32">
      <ChapterHeader
        label={t.intro.label}
        title={t.intro.title}
        kicker={t.intro.kicker}
        className="mb-16 md:mb-24"
      />

      <div className="relative grid gap-14 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <motion.div
          className="max-w-2xl space-y-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewportSoft}
        >
          {t.intro.paragraphs.map((paragraph, i) => {
            // A drop cap only where the script allows it — Arabic letters are
            // cursive and must never be split from their word.
            const dropCap = i === 0 && lang !== "ar";
            return (
              <motion.p key={i} className="type-body" variants={line}>
                {dropCap ? (
                  <span className="float-start me-3 mt-1 text-[2.6em] font-light leading-[0.78] text-gold/80">
                    {paragraph.slice(0, 1)}
                  </span>
                ) : null}
                {dropCap ? paragraph.slice(1) : paragraph}
              </motion.p>
            );
          })}
        </motion.div>

        {/* Margin annotation — as if pencilled into the page */}
        <motion.aside
          className="relative hidden lg:block"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSoft}
          transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}
        >
          <div className="sticky top-40 flex gap-4">
            <span aria-hidden="true" className="w-px shrink-0 bg-gold/20" />
            <p className="type-body -rotate-2 text-[0.95rem] italic leading-relaxed text-paper/35">
              {t.intro.margin}
            </p>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}

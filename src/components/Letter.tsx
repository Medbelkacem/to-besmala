"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useLanguage } from "@/lib/language";
import { EASE, lineVariants, staggerVariants, viewportSoft } from "@/lib/motion";
import ChapterHeader from "./ChapterHeader";

export default function Letter() {
  const { t, lang } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const container = staggerVariants(reduced, 0.13);
  const line = lineVariants(reduced);
  const isArabic = lang === "ar";

  return (
    <div
      className="relative mx-auto w-full max-w-6xl px-6 py-28 md:py-40"
      style={{ perspective: 1600 }}
    >
      <ChapterHeader
        label={t.letter.label}
        title={t.letter.title}
        align="center"
        className="mb-16 items-center text-center md:mb-24"
      />

      <motion.article
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 56, rotateX: 6 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="paper-sheet relative mx-auto max-w-3xl -rotate-[0.35deg] rounded-[2px] px-7 py-14 sm:px-14 sm:py-20 md:px-20 md:py-24"
        style={{ transformOrigin: "center top" }}
      >
        <div className="paper-fibers" aria-hidden="true" />

        {/* a faint stain, where the pen rested too long */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute end-10 top-16 h-24 w-24 rounded-full opacity-[0.07] blur-2xl"
          style={{ background: "#8e2430" }}
        />

        <div className="relative">
          {!isArabic ? (
            <p className="script-arabic mb-3 text-[1.35rem] text-ink/45">بسملة،</p>
          ) : null}

          <motion.p
            className={`${isArabic ? "script-arabic" : "script-latin font-latin italic"} ink-bleed mb-10 text-[1.9rem] text-ink sm:text-[2.3rem]`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportSoft}
            transition={{ duration: 1.2, ease: EASE }}
          >
            {t.letter.salutation}
          </motion.p>

          <motion.div
            className="space-y-6"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
          >
            {t.letter.paragraphs.map((paragraph, i) => (
              // The wrapper carries the hand-set tilt so it never fights the
              // transform Motion writes on the paragraph itself.
              <div
                key={i}
                style={{
                  transform: reduced ? undefined : `rotate(${((i % 3) - 1) * 0.14}deg)`,
                }}
              >
                <motion.p
                  variants={line}
                  className={`${
                    isArabic
                      ? "script-arabic text-[1.05rem] leading-[2.25] sm:text-[1.12rem]"
                      : "script-latin font-latin italic text-[1.12rem] leading-[1.95] sm:text-[1.2rem]"
                  } ink-bleed text-ink/85`}
                >
                  {paragraph}
                </motion.p>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="mt-14 flex flex-col gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportSoft}
            transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
          >
            <span aria-hidden="true" className="h-px w-28 bg-ink/20" />
            <p
              className={`${
                isArabic ? "script-arabic" : "script-latin font-latin"
              } text-[0.98rem] italic text-ink/50`}
            >
              {t.letter.signoff}
            </p>
            <p className="script-latin font-latin text-[1.9rem] italic tracking-[0.14em] text-ink/80">
              {t.letter.signature}
            </p>
          </motion.div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_90px_rgba(60,50,35,0.3)]"
        />
      </motion.article>
    </div>
  );
}

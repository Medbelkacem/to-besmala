"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useLanguage } from "@/lib/language";
import { EASE } from "@/lib/motion";
import Envelope from "./Envelope";

type Phase = "sealed" | "opening" | "open" | "yes" | "time";

export default function QuestionSection() {
  const { t, lang } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState<Phase>("sealed");
  const timer = useRef<number | undefined>(undefined);
  const root = useRef<HTMLDivElement | null>(null);
  const isArabic = lang === "ar";

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Each turn of the letter re-frames the chapter, so nothing is read half
  // off-screen after the content changes height.
  useEffect(() => {
    if (phase === "sealed") return;
    root.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  }, [phase, reduced]);

  const openLetter = useCallback(() => {
    setPhase("opening");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPhase("open"), reduced ? 150 : 1200);
  }, [reduced]);

  const reset = useCallback(() => {
    window.clearTimeout(timer.current);
    setPhase("sealed");
  }, []);

  const response =
    phase === "yes"
      ? t.question.yesResponse
      : phase === "time"
        ? t.question.timeResponse
        : null;

  return (
    <div
      ref={root}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-void px-6 py-24"
    >
      {/* everything else falls away here */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-void" />
      <div aria-hidden="true" className="vignette opacity-90" />
      <AnimatePresence>
        {phase === "yes" ? (
          <motion.div
            key="glow"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.3 : 2.6, ease: EASE }}
            style={{
              background:
                "radial-gradient(45% 40% at 50% 50%, rgba(184,155,99,0.16), transparent 70%)",
            }}
          />
        ) : null}
      </AnimatePresence>

      <div className="relative flex w-full max-w-3xl flex-col items-center text-center">
        <AnimatePresence mode="wait">
          {/* ---------------------------------------------- sealed */}
          {(phase === "sealed" || phase === "opening") && (
            <motion.div
              key="sealed"
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: reduced ? "none" : "blur(8px)" }}
              transition={{ duration: reduced ? 0.15 : 0.5, ease: EASE }}
            >
              <motion.p
                className="type-label text-paper/40"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1, ease: EASE, delay: 0.15 }}
              >
                {t.question.label}
              </motion.p>

              <motion.h2
                className="type-chapter mt-10 max-w-2xl text-balance text-paper"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.3, ease: EASE, delay: 0.25 }}
              >
                {t.question.intro}
              </motion.h2>

              <motion.div
                className="mt-16"
                initial={{ opacity: 0, y: reduced ? 0 : 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
              >
                <Envelope
                  open={phase === "opening"}
                  onOpen={openLetter}
                  ariaLabel={t.question.cta}
                  cursorLabel={t.question.cta}
                />
              </motion.div>

              <motion.button
                type="button"
                onClick={openLetter}
                disabled={phase === "opening"}
                data-cursor="link"
                className="type-label group mt-12 flex items-center gap-4 text-paper/60 transition-colors duration-500 hover:text-gold focus-visible:text-gold disabled:opacity-30"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1, ease: EASE, delay: 0.75 }}
              >
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-current transition-all duration-500 group-hover:w-14"
                />
                {t.question.cta}
              </motion.button>
            </motion.div>
          )}

          {/* ---------------------------------------------- the letter */}
          {phase === "open" && (
            <motion.div
              key="open"
              className="flex w-full flex-col items-center"
              initial={{ opacity: 0, y: reduced ? 0 : 30, filter: reduced ? "none" : "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{
                opacity: 0,
                scale: reduced ? 1 : 1.04,
                filter: reduced ? "none" : "blur(12px)",
              }}
              transition={{ duration: reduced ? 0.2 : 0.8, ease: EASE }}
            >
              <p className="type-label text-paper/30">{t.question.label}</p>

              <div className="mt-10 flex flex-col items-center gap-7">
                {t.question.letter.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    className={`${
                      isArabic ? "script-arabic" : "script-latin font-latin italic"
                    } max-w-2xl text-balance text-[1.12rem] leading-[2] text-paper/80 sm:text-[1.28rem]`}
                    initial={{ opacity: 0, y: reduced ? 0 : 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduced ? 0.2 : 0.85,
                      ease: EASE,
                      delay: reduced ? 0 : 0.15 + i * 0.18,
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              <motion.div
                className="mt-16 flex w-full flex-col items-center gap-5 sm:flex-row sm:items-stretch sm:justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 1,
                  ease: EASE,
                  delay: reduced ? 0.1 : 0.3 + t.question.letter.length * 0.18,
                }}
              >
                <button
                  type="button"
                  onClick={() => setPhase("yes")}
                  data-cursor="link"
                  className="type-label flex w-full max-w-sm items-center justify-center border border-gold/45 px-8 py-4 text-center text-gold transition-all duration-500 hover:border-gold hover:bg-gold/10 focus-visible:bg-gold/10 sm:w-auto"
                >
                  {t.question.yes}
                </button>
                <button
                  type="button"
                  onClick={() => setPhase("time")}
                  data-cursor="link"
                  className="type-label flex w-full max-w-sm items-center justify-center border border-paper/20 px-8 py-4 text-center text-paper/70 transition-all duration-500 hover:border-paper/50 hover:text-paper focus-visible:text-paper sm:w-auto"
                >
                  {t.question.time}
                </button>
              </motion.div>

              <motion.p
                className="type-body mt-8 max-w-md text-[0.92rem] italic text-paper/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: reduced ? 0.15 : 1.6 }}
              >
                {t.question.autonomy}
              </motion.p>
            </motion.div>
          )}

          {/* ---------------------------------------------- her answer */}
          {response && (
            <motion.div
              key={phase}
              className="flex flex-col items-center"
              initial={{ opacity: 0, filter: reduced ? "none" : "blur(14px)", scale: reduced ? 1 : 0.98 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0.25 : 1.6, ease: EASE }}
              aria-live="polite"
            >
              <motion.div
                aria-hidden="true"
                className="mb-12 h-px w-24 bg-gold/50"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
              />
              {response.map((linetext, i) => (
                <motion.p
                  key={i}
                  className="type-statement max-w-2xl text-balance text-paper"
                  initial={{ opacity: 0, y: reduced ? 0 : 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduced ? 0.25 : 1.4,
                    ease: EASE,
                    delay: reduced ? 0 : 0.5 + i * 0.5,
                  }}
                >
                  {linetext}
                </motion.p>
              ))}

              <motion.button
                type="button"
                onClick={reset}
                data-cursor="link"
                className="type-label mt-16 text-[9px] text-paper/30 transition-colors duration-500 hover:text-paper/70"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: reduced ? 0.2 : 2.4 }}
              >
                {t.question.reset}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

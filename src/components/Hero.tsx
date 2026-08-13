"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useLanguage } from "@/lib/language";
import Skyline from "./Skyline";

/**
 * Chapter I, the opening frame.
 *
 * The entrance is written in CSS rather than JS, so the first lines are painted
 * straight from the server-rendered markup without waiting for hydration.
 * Motion is used only for the scroll-driven camera move.
 */
export default function Hero() {
  const { t, lang } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "38%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const skylineY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-14%"]);
  const skylineScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.12]);

  const words = t.hero.title.split(" ");

  return (
    <div
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Atmosphere ------------------------------------------------ */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#16151300_10%,#0b0b0a_75%)]" />
        <motion.div
          className="absolute inset-x-0 bottom-0 h-[42vh] text-paper/[0.08]"
          style={{ y: skylineY, scale: skylineScale }}
        >
          <Skyline className="h-full w-full" />
        </motion.div>
        <div className="fog-layer" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-void via-void/70 to-transparent" />
        <div className="vignette" />
        <div className="grain" />
      </div>

      {/* Title ----------------------------------------------------- */}
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative flex w-full max-w-5xl flex-col items-center text-center"
      >
        <p className="type-label enter-soft text-paper/40" style={{ animationDelay: "0.05s" }}>
          {t.hero.label}
        </p>

        <div
          aria-hidden="true"
          className="enter-rule mt-6 h-px w-16 bg-gold/40"
          style={{ animationDelay: "0.15s" }}
        />

        <h1 id="hero-title" className="type-hero mt-8 text-paper">
          {words.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="enter-sharp inline-block"
              style={{ animationDelay: `${0.05 + i * 0.07}s` }}
            >
              {word}
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        {lang !== "ar" ? (
          <p
            className="script-arabic enter-soft mt-4 text-[clamp(1.4rem,3.6vw,2.4rem)] text-gold/70"
            style={{ animationDelay: "0.4s" }}
          >
            {t.hero.script}
          </p>
        ) : null}

        <div className="mt-10 flex flex-col items-center gap-1.5">
          {t.hero.subtitle.map((line, i) => (
            <p
              key={i}
              className="type-body enter max-w-xl text-balance text-paper/60"
              style={{ animationDelay: `${0.45 + i * 0.12}s` }}
            >
              {line}
            </p>
          ))}
        </div>
      </motion.div>

      {/* Scroll cue ------------------------------------------------ */}
      <motion.div
        className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-4"
        style={{ opacity: titleOpacity }}
      >
        <div
          className="enter-soft flex flex-col items-center gap-4"
          style={{ animationDelay: "1s" }}
        >
          <span className="type-label text-[9px] text-paper/35">{t.hero.scroll}</span>
          <span aria-hidden="true" className="relative block h-14 w-px bg-paper/12">
            <span className="animate-scroll-line absolute inset-0 block bg-gold/70" />
          </span>
        </div>
      </motion.div>
    </div>
  );
}

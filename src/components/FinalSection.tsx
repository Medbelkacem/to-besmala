"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useLanguage } from "@/lib/language";
import { EASE } from "@/lib/motion";
import Skyline from "./Skyline";

export default function FinalSection() {
  const { t } = useLanguage();
  const reduced = usePrefersReducedMotion();

  // "The End" only becomes a question a moment later.
  const suffix = t.final.titleAfter.startsWith(t.final.title)
    ? t.final.titleAfter.slice(t.final.title.length)
    : "?";

  return (
    <div className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 bottom-0 h-[34vh] text-paper/[0.05]">
          <Skyline className="h-full w-full" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-void to-transparent" />
        <div className="fog-layer opacity-70" />
        <div className="vignette" />
      </div>

      <div className="flex flex-col items-center text-center">
        <motion.p
          className="type-label text-paper/40"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: EASE, delay: 0.12 }}
        >
          {t.final.label}
        </motion.p>

        <h2 className="type-hero mt-8 text-paper">
          <motion.span
            className="inline-block"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 26, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            {t.final.title}
          </motion.span>
          <motion.span
            className="inline-block text-gold"
            initial={{ opacity: 0, scale: reduced ? 1 : 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: EASE, delay: reduced ? 0.2 : 1.7 }}
          >
            {suffix}
          </motion.span>
        </h2>

        <div className="mt-14 flex flex-col gap-3">
          {t.final.lines.map((linetext, i) => (
            <motion.p
              key={i}
              className="type-statement max-w-2xl text-balance text-paper/70"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 1.4,
                ease: EASE,
                delay: reduced ? 0.1 : 2.3 + i * 0.7,
              }}
            >
              {linetext}
            </motion.p>
          ))}
        </div>

        <motion.div
          className="mt-20 flex flex-col items-center gap-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.6, ease: EASE, delay: reduced ? 0.2 : 3.6 }}
        >
          <span aria-hidden="true" className="h-px w-20 bg-gold/30" />
          <p className="script-latin font-latin text-[1.5rem] italic tracking-[0.2em] text-paper/75">
            {t.final.signature}
          </p>
          <p className="type-label text-[10px] text-paper/40">{t.final.dedication}</p>
        </motion.div>
      </div>
    </div>
  );
}

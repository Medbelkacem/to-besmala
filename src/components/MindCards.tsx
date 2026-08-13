"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useLanguage } from "@/lib/language";
import { EASE, viewportSoft } from "@/lib/motion";
import ChapterHeader from "./ChapterHeader";

export default function MindCards() {
  const { t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="relative mx-auto w-full max-w-6xl px-6 py-28 md:py-40">
      <ChapterHeader
        label={t.mind.label}
        title={t.mind.title}
        kicker={t.mind.kicker}
        className="mb-14 md:mb-20"
      />

      <p className="type-label mb-8 text-[9px] text-paper/25">{t.mind.hint}</p>

      <ul className="grid grid-cols-1 gap-px overflow-hidden border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
        {t.mind.cards.map((card, i) => {
          const isOpen = open === i;
          return (
            <motion.li
              key={card.title}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportSoft}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.09 }}
              className="bg-void"
            >
              <button
                type="button"
                data-open={isOpen}
                data-cursor="link"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group relative flex h-full min-h-[19rem] w-full flex-col items-start justify-between gap-8 p-7 text-start transition-colors duration-700 hover:bg-shadow focus-visible:bg-shadow data-[open=true]:bg-shadow sm:min-h-[22rem]"
              >
                {/* ghosted numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute end-4 top-2 select-none font-latin text-[5.5rem] font-light leading-none text-paper/[0.04] transition-colors duration-700 group-hover:text-paper/[0.07]"
                >
                  {card.index}
                </span>

                <span className="type-numeral relative text-gold/70">{card.index}</span>

                <span className="relative flex w-full flex-col gap-4">
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-gold/40 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-16 group-focus-visible:w-16 group-data-[open=true]:w-16"
                  />
                  <span className="type-chapter text-[1.5rem] leading-tight text-paper/90 sm:text-[1.7rem]">
                    {card.title}
                  </span>
                  <span className="type-body block max-h-0 overflow-hidden text-[0.98rem] leading-relaxed opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-56 group-hover:opacity-100 group-focus-visible:max-h-56 group-focus-visible:opacity-100 group-data-[open=true]:max-h-56 group-data-[open=true]:opacity-100">
                    {card.reveal}
                  </span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

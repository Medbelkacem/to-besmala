"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { ROMAN } from "@/content/besmala";
import { useLanguage } from "@/lib/language";
import { EASE } from "@/lib/motion";
import { useActiveChapter } from "@/lib/useActiveChapter";

const DOUBLE_CLICK_WINDOW = 1400;

/**
 * The page number in the corner of the book — and the only secret here.
 * Two clicks and the page admits something.
 */
export default function PageMarker() {
  const { t } = useLanguage();
  const active = useActiveChapter();
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const clicks = useRef(0);
  const resetTimer = useRef<number | undefined>(undefined);
  const revealTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(resetTimer.current);
      window.clearTimeout(revealTimer.current);
    },
    [],
  );

  const close = useCallback(() => {
    setOpen(false);
    setRevealed(false);
    clicks.current = 0;
    window.clearTimeout(revealTimer.current);
  }, []);

  const onClick = useCallback(() => {
    clicks.current += 1;
    window.clearTimeout(resetTimer.current);
    if (clicks.current >= 2) {
      clicks.current = 0;
      setOpen(true);
      setRevealed(false);
      revealTimer.current = window.setTimeout(
        () => setRevealed(true),
        reduced ? 700 : 1900,
      );
      return;
    }
    resetTimer.current = window.setTimeout(() => {
      clicks.current = 0;
    }, DOUBLE_CLICK_WINDOW);
  }, [reduced]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        data-cursor="link"
        aria-label={`${t.ui.page} ${active + 1}`}
        className="type-numeral fixed bottom-5 start-5 z-40 hidden select-none px-2 py-1 text-[10px] text-paper/25 transition-colors duration-500 hover:text-gold/70 sm:block"
      >
        — {ROMAN[active]} —
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="easter-egg"
            role="dialog"
            aria-modal="true"
            aria-label={t.easterEgg.equation}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.2 : 0.9, ease: EASE }}
            onClick={close}
            className="fixed inset-0 z-[90] flex cursor-pointer flex-col items-center justify-center bg-void/98 px-6 text-center backdrop-blur-sm"
          >
            <div className="grain opacity-30" aria-hidden="true" />

            <AnimatePresence mode="wait">
              {!revealed ? (
                <motion.p
                  key="equation"
                  className="script-latin font-latin text-[clamp(3rem,14vw,8rem)] font-light tracking-[0.12em] text-paper"
                  initial={{ opacity: 0, scale: reduced ? 1 : 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, filter: reduced ? "none" : "blur(14px)" }}
                  transition={{ duration: reduced ? 0.2 : 1.2, ease: EASE }}
                >
                  {t.easterEgg.equation}
                </motion.p>
              ) : (
                <motion.div
                  key="truth"
                  className="flex flex-col items-center gap-3"
                  initial={{ opacity: 0, filter: reduced ? "none" : "blur(12px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0.2 : 1.6, ease: EASE }}
                >
                  {t.easterEgg.lines.map((linetext, i) => (
                    <motion.p
                      key={i}
                      className="type-statement max-w-2xl text-balance text-paper/85"
                      initial={{ opacity: 0, y: reduced ? 0 : 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduced ? 0.2 : 1.2,
                        ease: EASE,
                        delay: reduced ? 0 : i * 0.5,
                      }}
                    >
                      {linetext}
                    </motion.p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.span
              className="type-label absolute bottom-10 text-[9px] text-paper/25"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: reduced ? 0.2 : 2.6 }}
            >
              {t.easterEgg.dismiss}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

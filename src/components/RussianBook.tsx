"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { besmalaContent, facingLang } from "@/content/besmala";
import { useLanguage } from "@/lib/language";
import { EASE, viewportSoft } from "@/lib/motion";
import ChapterHeader from "./ChapterHeader";

const FIRST_PAGE = 12;

export default function RussianBook() {
  const { t, lang, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const bookRef = useRef<HTMLDivElement | null>(null);

  const arabicSpreads = besmalaContent.ar.book.spreads;
  const facingSpreads = besmalaContent[facingLang(lang)].book.spreads;
  const total = arabicSpreads.length;

  const go = useCallback(
    (next: number) => {
      setDirection(next > index ? 1 : -1);
      setIndex(Math.max(0, Math.min(total - 1, next)));
    },
    [index, total],
  );

  useEffect(() => {
    const node = bookRef.current;
    if (!node) return;
    const onKey = (e: KeyboardEvent) => {
      if (!node.contains(document.activeElement)) return;
      const forward = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      const back = dir === "rtl" ? "ArrowRight" : "ArrowLeft";
      if (e.key === forward) {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === back) {
        e.preventDefault();
        go(index - 1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dir, go, index]);

  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;
  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;

  const arabic = arabicSpreads[index];
  const facing = facingSpreads[index];
  const leftPageNumber = FIRST_PAGE + index * 2;

  return (
    <div className="relative mx-auto w-full max-w-6xl px-6 py-28 md:py-40">
      <ChapterHeader
        label={t.book.label}
        title={t.book.title}
        kicker={t.book.kicker}
        align="center"
        className="mb-14 md:mb-20"
      />

      <motion.div
        ref={bookRef}
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportSoft}
        transition={{ duration: 1.2, ease: EASE }}
        className="relative mx-auto w-full max-w-5xl"
        style={{ perspective: 2200 }}
      >
        <div className="relative">
          {/* the page block beneath the open spread */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 -bottom-2 top-3 rotate-[0.5deg] rounded-[2px] bg-paper-muted/25 blur-[1px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1 -bottom-1 top-2 -rotate-[0.35deg] rounded-[2px] bg-paper-muted/35"
          />

          <div
            className="paper-sheet relative overflow-hidden rounded-[3px]"
            data-cursor="link"
            data-cursor-label={t.ui.page}
          >
            <div className="paper-fibers" aria-hidden="true" />

            {/* spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-16 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(25,23,20,0.16),rgba(25,23,20,0.05),rgba(25,23,20,0.16),transparent)] md:block"
            />

            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                initial={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, rotateY: direction > 0 ? 16 : -16 }
                }
                animate={{ opacity: 1, rotateY: 0 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, rotateY: direction > 0 ? -16 : 16 }
                }
                transition={{ duration: reduced ? 0.25 : 0.75, ease: EASE }}
                drag={reduced ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                onDragEnd={(_, info) => {
                  const forward =
                    dir === "rtl" ? info.offset.x > 60 : info.offset.x < -60;
                  const back =
                    dir === "rtl" ? info.offset.x < -60 : info.offset.x > 60;
                  if (forward) go(index + 1);
                  else if (back) go(index - 1);
                }}
                className="relative grid touch-pan-y grid-cols-1 gap-10 p-8 sm:p-12 md:grid-cols-2 md:gap-14 md:p-14 lg:p-16"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Arabic page */}
                <article className="relative flex flex-col">
                  <p className="script-arabic type-numeral mb-6 text-ink/35">
                    {besmalaContent.ar.ui.page} {leftPageNumber}
                  </p>
                  <h3 className="script-arabic ink-bleed mb-6 text-[1.6rem] text-ink sm:text-[1.75rem]">
                    {arabic.title}
                  </h3>
                  <div className="script-arabic space-y-5 text-[1.02rem] text-ink/85 sm:text-[1.08rem]">
                    {arabic.paragraphs.map((p, i) => (
                      <p key={i} className="ink-bleed">
                        {p}
                      </p>
                    ))}
                  </div>
                </article>

                <div
                  aria-hidden="true"
                  className="h-px w-full bg-ink/10 md:hidden"
                />

                {/* Facing page — English or French */}
                <article className="relative flex flex-col">
                  <p className="type-numeral mb-6 text-end text-ink/35">
                    {besmalaContent[facingLang(lang)].ui.page}{" "}
                    {leftPageNumber + 1}
                  </p>
                  <h3 className="script-latin ink-bleed mb-6 font-latin text-[1.6rem] italic text-ink sm:text-[1.85rem]">
                    {facing.title}
                  </h3>
                  <div className="script-latin space-y-5 font-latin text-[1.05rem] leading-[1.85] text-ink/85 sm:text-[1.1rem]">
                    {facing.paragraphs.map((p, i) => (
                      <p key={i} className="ink-bleed">
                        {p}
                      </p>
                    ))}
                  </div>
                </article>
              </motion.div>
            </AnimatePresence>

            {/* inner shadow at the edges of the sheet */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_70px_rgba(60,50,35,0.28)]"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-center gap-8">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            aria-label={t.ui.previousPage}
            data-cursor="link"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/15 text-paper/60 transition-all duration-500 hover:border-gold/50 hover:text-gold disabled:pointer-events-none disabled:opacity-20"
          >
            <PrevIcon
              className="h-4 w-4"
              strokeWidth={1.25}
              aria-hidden="true"
            />
          </button>

          <div
            className="flex items-center gap-3"
            role="group"
            aria-label={t.book.title}
          >
            {arabicSpreads.map((spread, i) => (
              <button
                key={spread.title}
                type="button"
                aria-current={i === index ? "true" : undefined}
                aria-label={`${t.ui.page} ${FIRST_PAGE + i * 2}`}
                onClick={() => go(i)}
                data-cursor="link"
                className="group flex h-6 items-center px-1"
              >
                <span
                  className={`h-px transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    i === index
                      ? "w-10 bg-gold"
                      : "w-4 bg-paper/25 group-hover:w-7 group-hover:bg-paper/50"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === total - 1}
            aria-label={t.ui.nextPage}
            data-cursor="link"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/15 text-paper/60 transition-all duration-500 hover:border-gold/50 hover:text-gold disabled:pointer-events-none disabled:opacity-20"
          >
            <NextIcon
              className="h-4 w-4"
              strokeWidth={1.25}
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

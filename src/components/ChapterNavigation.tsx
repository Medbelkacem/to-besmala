"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { CHAPTER_IDS, ROMAN } from "@/content/besmala";
import { useLanguage } from "@/lib/language";
import { useActiveChapter } from "@/lib/useActiveChapter";

export default function ChapterNavigation() {
  const { t } = useLanguage();
  const active = useActiveChapter();
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      {/* Desktop: a quiet rail of numerals */}
      <nav
        aria-label={t.ui.chapters}
        className="pointer-events-none fixed end-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
      >
        <ul className="pointer-events-auto flex flex-col items-end gap-4">
          {CHAPTER_IDS.map((id, index) => {
            const isActive = index === active;
            return (
              <li key={id}>
                <a
                  href={`#chapter-${index + 1}`}
                  data-cursor="link"
                  aria-current={isActive ? "true" : undefined}
                  className="group flex items-center justify-end gap-3 py-0.5"
                >
                  <span
                    className={`type-label max-w-0 overflow-hidden whitespace-nowrap text-[9px] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-w-[16rem] group-hover:opacity-70 group-focus-visible:max-w-[16rem] group-focus-visible:opacity-70 ${
                      isActive ? "text-gold" : "text-paper"
                    }`}
                  >
                    {t.nav[index].title}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-px transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? "w-8 bg-gold"
                        : "w-3 bg-paper/30 group-hover:w-6 group-hover:bg-paper/60"
                    }`}
                  />
                  <span
                    className={`type-numeral w-8 text-end text-[10px] transition-colors duration-500 ${
                      isActive ? "text-gold" : "text-paper/35 group-hover:text-paper/70"
                    }`}
                  >
                    {ROMAN[index]}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile / tablet trigger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t.ui.menu}
        aria-expanded={open}
        data-cursor="link"
        className="fixed end-5 top-5 z-50 flex items-center gap-2 text-paper-muted transition-colors duration-300 hover:text-paper lg:hidden"
      >
        <span className="type-label text-[10px]">{ROMAN[active]}</span>
        <Menu className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="chapter-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.ui.chapters}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-void/97 backdrop-blur-md lg:hidden"
          >
            <div className="grain opacity-25" aria-hidden="true" />
            <button
              type="button"
              onClick={close}
              aria-label={t.ui.close}
              className="absolute end-5 top-5 z-10 text-paper-muted transition-colors hover:text-paper"
            >
              <X className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
            </button>

            <div className="relative flex h-full flex-col justify-center px-8 py-20">
              <p className="type-label mb-8 text-paper/35">{t.ui.chapters}</p>
              <ul className="flex flex-col gap-5 overflow-y-auto">
                {CHAPTER_IDS.map((id, index) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 + index * 0.045,
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <a
                      href={`#chapter-${index + 1}`}
                      onClick={close}
                      className="flex items-baseline gap-4"
                      aria-current={index === active ? "true" : undefined}
                    >
                      <span
                        className={`type-numeral w-8 shrink-0 text-[10px] ${
                          index === active ? "text-gold" : "text-paper/30"
                        }`}
                      >
                        {ROMAN[index]}
                      </span>
                      <span
                        className={`type-chapter text-[1.6rem] leading-tight ${
                          index === active ? "text-gold" : "text-paper/85"
                        }`}
                      >
                        {t.nav[index].title}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

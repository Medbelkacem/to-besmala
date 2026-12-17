"use client";

import { motion } from "motion/react";
import { LANGS, LANG_LABELS, LANG_NAMES } from "@/content/besmala";
import { useLanguage } from "@/lib/language";

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  return (
    <nav
      aria-label={t.ui.language}
      className="flex items-center gap-1"
      dir="ltr"
    >
      {LANGS.map((code, i) => {
        const isActive = code === lang;
        return (
          <span key={code} className="flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="mx-1 text-[10px] text-paper/25">
                /
              </span>
            )}
            <button
              type="button"
              onClick={() => setLang(code)}
              aria-current={isActive ? "true" : undefined}
              aria-label={LANG_NAMES[code]}
              data-cursor="link"
              className={`type-numeral relative px-1 py-1 text-[11px] transition-colors duration-500 ${
                isActive ? "text-gold" : "text-paper/40 hover:text-paper/80"
              }`}
            >
              {LANG_LABELS[code]}
              {isActive && (
                <motion.span
                  layoutId="lang-underline"
                  className="absolute inset-x-1 -bottom-0.5 h-px bg-gold"
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </button>
          </span>
        );
      })}
    </nav>
  );
}

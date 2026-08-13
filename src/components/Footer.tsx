"use client";

import { motion } from "motion/react";
import { useLanguage } from "@/lib/language";
import { EASE, viewportSoft } from "@/lib/motion";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-paper/8 px-6 py-14">
      <motion.div
        className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportSoft}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <p className="type-body text-[0.98rem] italic text-paper/35">
          {t.footer.line}
        </p>
        <span aria-hidden="true" className="hairline w-32" />
        <p className="type-numeral text-[9px] text-paper/20">{t.footer.year}</p>
      </motion.div>
    </footer>
  );
}

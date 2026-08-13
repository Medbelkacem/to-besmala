"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { EASE, viewportSoft } from "@/lib/motion";

interface ChapterHeaderProps {
  label: string;
  title: string;
  kicker?: string;
  align?: "start" | "center";
  className?: string;
}

export default function ChapterHeader({
  label,
  title,
  kicker,
  align = "start",
  className = "",
}: ChapterHeaderProps) {
  const reduced = usePrefersReducedMotion();
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-start";

  return (
    <header className={`flex flex-col ${alignment} ${className}`}>
      <motion.div
        className={`flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportSoft}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <span aria-hidden="true" className="h-px w-10 bg-gold/40" />
        <span className="type-label text-paper/45">{label}</span>
      </motion.div>

      <motion.h2
        className="type-chapter mt-6 text-balance text-paper"
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 26, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={viewportSoft}
        transition={{ duration: 1.1, ease: EASE, delay: 0.08 }}
      >
        {title}
      </motion.h2>

      {kicker ? (
        <motion.p
          className="type-label mt-5 text-paper/30"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportSoft}
          transition={{ duration: 1, ease: EASE, delay: 0.24 }}
        >
          {kicker}
        </motion.p>
      ) : null}

      <motion.div
        aria-hidden="true"
        className="mt-8 h-px w-full max-w-[9rem] origin-left bg-gradient-to-r from-gold/45 to-transparent rtl:origin-right rtl:bg-gradient-to-l"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewportSoft}
        transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
      />
    </header>
  );
}

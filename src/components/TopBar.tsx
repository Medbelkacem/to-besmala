"use client";

import { motion } from "motion/react";
import { EASE } from "@/lib/motion";
import LanguageSwitcher from "./LanguageSwitcher";
import MusicToggle from "./MusicToggle";

export default function TopBar() {
  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-6 px-5 py-5 sm:px-7"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease: EASE, delay: 1 }}
    >
      <div className="pointer-events-auto flex items-center gap-5 sm:gap-7">
        <LanguageSwitcher />
        <span aria-hidden="true" className="hidden h-4 w-px bg-paper/15 sm:block" />
        <MusicToggle />
      </div>
      {/* the chapter rail and menu button live in ChapterNavigation */}
      <div aria-hidden="true" className="h-4 w-12" />
    </motion.header>
  );
}

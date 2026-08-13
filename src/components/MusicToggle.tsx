"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useLanguage } from "@/lib/language";
import { createAtmosphere, type Atmosphere } from "@/lib/atmosphere";

const BAR_DELAYS = [0, 0.18, 0.36];

/** Ambient sound control. Never autoplays — it starts silent, by design. */
export default function MusicToggle() {
  const { t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [busy, setBusy] = useState(false);
  const ref = useRef<Atmosphere | null>(null);

  useEffect(() => {
    return () => {
      ref.current?.dispose();
      ref.current = null;
    };
  }, []);

  const toggle = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (!ref.current) ref.current = await createAtmosphere();
      if (playing) {
        ref.current.stop();
        setPlaying(false);
      } else {
        await ref.current.start();
        setPlaying(true);
      }
    } catch {
      setPlaying(false);
    } finally {
      setBusy(false);
    }
  }, [busy, playing]);

  const label = playing ? t.ui.musicOff : t.ui.musicOn;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={`${t.ui.musicAria} — ${label}`}
      data-cursor="link"
      className="group flex items-center gap-3 text-paper-muted transition-colors duration-500 hover:text-paper focus-visible:text-paper"
    >
      <span className="flex h-4 w-4 items-end justify-between" aria-hidden="true">
        {BAR_DELAYS.map((delay, i) => (
          <motion.span
            key={i}
            className="w-[1.5px] bg-current"
            initial={false}
            animate={
              playing && !reduced
                ? { height: ["25%", "100%", "45%", "80%", "25%"] }
                : { height: playing ? "70%" : ["30%", "55%", "38%"][i] }
            }
            transition={
              playing && !reduced
                ? { duration: 1.9, repeat: Infinity, delay, ease: "easeInOut" }
                : { duration: 0.4 }
            }
          />
        ))}
      </span>
      <span className="type-label hidden text-[10px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 md:inline">
        {label}
      </span>
    </button>
  );
}

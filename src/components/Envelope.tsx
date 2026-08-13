"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { EASE } from "@/lib/motion";

interface EnvelopeProps {
  open: boolean;
  onOpen: () => void;
  ariaLabel: string;
  cursorLabel?: string;
}

/**
 * A sealed envelope. The wax breaks first, then the flap falls back and the
 * page inside rises. Purely presentational — the parent owns the state.
 */
export default function Envelope({
  open,
  onOpen,
  ariaLabel,
  cursorLabel,
}: EnvelopeProps) {
  const reduced = usePrefersReducedMotion();
  const d = (value: number) => (reduced ? 0 : value);

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={open}
      aria-label={ariaLabel}
      data-cursor="link"
      data-cursor-label={cursorLabel}
      className="group relative block w-[min(23rem,78vw)] focus-visible:outline-offset-8 disabled:cursor-default"
    >
      <motion.div
        className="relative aspect-[1.58/1] w-full"
        style={{ perspective: 1400 }}
        animate={{ scale: open ? 0.97 : 1 }}
        whileHover={open || reduced ? undefined : { scale: 1.015, y: -3 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        {/* glow beneath */}
        <div
          aria-hidden="true"
          className="absolute -inset-8 -z-10 rounded-full opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 55%, rgba(184,155,99,0.22), transparent 70%)",
          }}
        />

        {/* envelope back */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[3px] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(25,23,20,0.10)]"
          style={{ background: "linear-gradient(160deg,#ded5c2,#b9af9d)" }}
        />

        {/* the page inside */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-[7%] bottom-[6%] top-[9%] rounded-[2px]"
          style={{ background: "linear-gradient(180deg,#f2ece0,#e2dac9)" }}
          animate={{ y: open ? "-42%" : "0%" }}
          transition={{ duration: d(1), ease: EASE, delay: d(0.55) }}
        >
          <span className="absolute inset-x-[14%] top-[18%] block h-px bg-ink/12" />
          <span className="absolute inset-x-[14%] top-[30%] block h-px bg-ink/10" />
          <span className="absolute inset-x-[22%] top-[42%] block h-px bg-ink/10" />
        </motion.div>

        {/* front pocket */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 rounded-[3px]"
          style={{
            clipPath: "polygon(0 24%, 50% 63%, 100% 24%, 100% 100%, 0 100%)",
            background: "linear-gradient(180deg,#e4dbc9,#c6bca7)",
          }}
        />
        {/* the shadow the flap casts into the pocket */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20"
          style={{
            clipPath: "polygon(0 24%, 50% 63%, 100% 24%, 100% 100%, 0 100%)",
            background:
              "linear-gradient(180deg, rgba(25,23,20,0.22), rgba(25,23,20,0.04) 26%, transparent 46%), linear-gradient(0deg, rgba(25,23,20,0.10), transparent 30%)",
          }}
        />

        {/* flap */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[70%] origin-top"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            background: "linear-gradient(180deg,#eae2d3,#d2c8b3)",
            filter: "drop-shadow(0 1px 1px rgba(25,23,20,0.18))",
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
          animate={{
            rotateX: open ? -168 : 0,
            zIndex: open ? 10 : 30,
          }}
          transition={{
            rotateX: { duration: d(1.1), ease: EASE, delay: d(0.28) },
            zIndex: { delay: d(0.4) },
          }}
        />

        {/* wax seal */}
        <motion.div
          aria-hidden="true"
          className="absolute left-1/2 top-[70%] z-40 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
          style={{
            background:
              "radial-gradient(60% 60% at 35% 30%, #a8303c, #8e2430 60%, #6d1a24)",
            boxShadow:
              "0 2px 6px rgba(0,0,0,0.55), inset 0 1px 2px rgba(255,255,255,0.25)",
          }}
          animate={
            open
              ? { opacity: 0, scale: 1.3, rotate: 14, y: 6 }
              : { opacity: 1, scale: 1, rotate: 0, y: 0 }
          }
          transition={{ duration: d(0.45), ease: EASE }}
        >
          <span
            className="font-arabic text-[1.1rem] leading-none text-paper/80"
            style={{ textShadow: "0 1px 1px rgba(0,0,0,0.4)" }}
          >
            ض
          </span>
        </motion.div>
      </motion.div>
    </button>
  );
}

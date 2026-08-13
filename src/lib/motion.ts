import type { Variants } from "motion/react";

/** Slow, filmic easing used across the whole experience. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** Viewport config for scroll-triggered reveals. */
export const viewportSoft = { once: true, amount: 0.2 } as const;

/**
 * Line-by-line reveal: blur-to-focus with a small upward drift.
 * `reduced` collapses everything to a plain fade.
 */
export function lineVariants(reduced: boolean): Variants {
  if (reduced) {
    return {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.3 } },
    };
  }
  return {
    hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1.05, ease: EASE },
    },
  };
}

export function staggerVariants(reduced: boolean, stagger = 0.14): Variants {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduced ? 0.04 : stagger,
        delayChildren: reduced ? 0 : 0.08,
      },
    },
  };
}

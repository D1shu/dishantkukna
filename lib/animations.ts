import type { Transition, Variants } from "framer-motion";

/**
 * Shared Framer Motion configuration for consistent, 60fps animations
 * across the portfolio (strictly animating `transform` and `opacity`).
 */

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const DEFAULT_TRANSITION: Transition = {
  duration: 0.48,
  ease: EASE_OUT_EXPO,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: DEFAULT_TRANSITION,
  },
};

export const fadeLeftVariant: Variants = {
  hidden: { opacity: 0, x: -12, y: 10 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const scaleInVariant: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_OUT_EXPO,
    },
  },
};

/**
 * Factory for staggered container variants so lists and grids can share
 * consistent reveal pacing without duplicating animation objects.
 */
export function createStaggerContainer(
  staggerChildren = 0.08,
  delayChildren = 0.04
): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export const staggerItemVariant: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: EASE_OUT_EXPO,
    },
  },
};

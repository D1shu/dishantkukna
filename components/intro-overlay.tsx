"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/animations";

interface IntroOverlayProps {
  initials: string;
}

/**
 * Brief page-load intro overlay displaying the monogram initials before
 * fading out into the main page. Disabled when `prefers-reduced-motion` is set.
 */
export function IntroOverlay({ initials }: IntroOverlayProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [show, setShow] = React.useState(true);

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      setShow(false);
    }, 480);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
          className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-background"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/35 bg-accent-soft shadow-accent-glow"
          >
            <span className="font-heading text-2xl font-bold tracking-tight text-accent-text">
              {initials}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const GLOW_HALF_SIZE = 160;
const POINTER_FINE_QUERY = "(pointer: fine) and (hover: hover)";

function subscribeFinePointer(callback: () => void): () => void {
  const mediaQuery = window.matchMedia(POINTER_FINE_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getFinePointerSnapshot(): boolean {
  return window.matchMedia(POINTER_FINE_QUERY).matches;
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Subtle desktop-only cursor glow following the pointer via GPU `transform`
 * (`x` / `y` springs). Automatically disabled on touch devices and when
 * `prefers-reduced-motion` is active.
 */
export function CursorGlow() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const isFinePointer = React.useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerSnapshot
  );
  const [visible, setVisible] = React.useState(false);

  const rawX = useMotionValue(-GLOW_HALF_SIZE * 2);
  const rawY = useMotionValue(-GLOW_HALF_SIZE * 2);

  const x = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 220, damping: 28, mass: 0.5 });

  const enabled = isFinePointer && !prefersReducedMotion;

  React.useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (event: MouseEvent) => {
      rawX.set(event.clientX - GLOW_HALF_SIZE);
      rawY.set(event.clientY - GLOW_HALF_SIZE);
      setVisible((prev) => (prev ? prev : true));
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      className="pointer-events-none fixed top-0 left-0 z-30 h-80 w-80 rounded-full bg-[radial-gradient(circle,var(--accent-glow)_0%,transparent_70%)] opacity-0 blur-2xl"
    />
  );
}

import type { MotionProps } from "framer-motion";

/** Shared ease-out curve used by every entrance animation. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Fade + rise when the element scrolls into view (runs once). */
export const revealOnScroll = (delay = 0): MotionProps => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay, ease: EASE_OUT },
});

/** Fade + rise on mount, for above-the-fold content. */
export const fadeUpOnMount = (delay = 0): MotionProps => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE_OUT },
});

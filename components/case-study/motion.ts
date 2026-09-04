"use client";

import { useReducedMotion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease, delay: 0.06 + i * 0.08 },
  }),
};

/** Later stagger so copy rises after the live hall has a frame on screen */
export const heroFadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease, delay: 0.35 + i * 0.12 },
  }),
};

export function useCaseStudyMotion() {
  return Boolean(useReducedMotion());
}

"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const revealEase = [0.22, 1, 0.36, 1] as const;

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.04 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.05, ease: revealEase },
  },
};

const revealItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.05, ease: revealEase, delay },
  }),
};

const tags = {
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  p: motion.p,
} as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "load" plays on mount. "view" plays the first time it enters the viewport. */
  when?: "load" | "view";
  as?: keyof typeof tags;
};

export function Reveal({
  children,
  className,
  delay = 0,
  when = "load",
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = tags[as];

  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Tag
      className={`motion-reveal ${className ?? ""}`}
      custom={delay}
      variants={revealItem}
      initial="hidden"
      animate={when === "load" ? "show" : undefined}
      whileInView={when === "view" ? "show" : undefined}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Tag>
  );
}

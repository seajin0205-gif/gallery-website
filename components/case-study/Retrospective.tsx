"use client";

import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: 0.05 + i * 0.08 },
  }),
};

const designLens = [
  "Visual Identity",
  "User Experience",
  "Motion Design",
] as const;

const engineeringLens = [
  "Performance",
  "Rendering",
  "Architecture",
] as const;

const learnings = [
  {
    title: "Canvas Optimization",
    detail:
      "Expertise in optimizing Canvas and 3D graphics rendering for stable 60fps spatial experiences.",
  },
  {
    title: "Micro Interaction",
    detail:
      "Fine-tuning UX-focused micro-interactions so motion feels intentional, not ornamental.",
  },
  {
    title: "Design System",
    detail:
      "Token-driven theming that keeps visual language consistent from foundation to page views.",
  },
  {
    title: "Front-end Development",
    detail:
      "Structural thinking that turns high-fidelity design intent into durable React architecture.",
  },
] as const;

export function Retrospective() {
  const prefersReduced = useReducedMotion();
  const reduceMotion = Boolean(prefersReduced);

  return (
    <section className="relative overflow-hidden bg-[var(--cs-bg)] text-[var(--cs-ink)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1920px]"
      >
        <div className="case-study-grid absolute inset-y-0 right-0 left-0 opacity-[0.35]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1920px] grid-cols-4 gap-x-5 px-6 py-20 md:grid-cols-8 md:gap-x-6 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-x-6 lg:px-14 lg:py-32 xl:px-20">
        <motion.header
          className="col-span-4 md:col-span-8 lg:col-span-12"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          custom={0}
        >
          <p className="font-sans text-[13px] tracking-[0.08em] text-[var(--cs-muted)]">
            06.
          </p>
          <p className="mt-1 font-sans text-[11px] tracking-[0.26em] text-[var(--cs-muted)] uppercase">
            Retrospective &amp; Impact
          </p>
          <motion.div
            className="mt-4 h-px origin-left bg-[var(--cs-line-strong)]"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.9, ease }}
            style={{ width: 48 }}
          />
          <motion.h2
            className="mt-8 max-w-[22ch] font-display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em]"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
          >
            Where visual intuition meets structural thinking
          </motion.h2>
        </motion.header>

        {/* Dual perspective */}
        <motion.div
          className="col-span-4 mt-14 md:col-span-8 lg:col-span-12 lg:mt-16"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          custom={2}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-10">
            {/* Design */}
            <div className="border border-[var(--cs-line)] bg-[var(--cs-surface)] px-6 py-7 md:px-8 md:py-8">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex h-8 w-8 items-center justify-center border border-[var(--cs-line-strong)]"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle
                      cx="8"
                      cy="8"
                      r="5.5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <circle cx="8" cy="8" r="2" fill="currentColor" />
                  </svg>
                </span>
                <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
                  Design Perspective
                </p>
              </div>
              <ul className="mt-8 space-y-5">
                {designLens.map((item) => (
                  <li key={item}>
                    <p className="font-display text-[1.35rem] tracking-[-0.01em] md:text-[1.5rem]">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bridge */}
            <div className="flex flex-col items-center justify-center gap-3 py-2 lg:py-0">
              <motion.span
                aria-hidden
                className="hidden font-sans text-lg text-[var(--cs-ink)]/35 lg:block"
                animate={
                  reduceMotion ? undefined : { opacity: [0.35, 0.8, 0.35] }
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                ↕
              </motion.span>
              <div className="border border-[var(--cs-ink)] bg-[var(--cs-ink)] px-5 py-3 text-center">
                <p className="font-sans text-[9px] tracking-[0.22em] text-[var(--cs-bg)]/50 uppercase">
                  Bridge
                </p>
                <p className="mt-1 font-display text-base tracking-[-0.01em] text-[var(--cs-bg)] md:text-lg">
                  Design Engineering
                </p>
              </div>
              <span
                aria-hidden
                className="font-sans text-lg text-[var(--cs-ink)]/35 lg:hidden"
              >
                ↕
              </span>
            </div>

            {/* Engineering */}
            <div className="border border-[var(--cs-line)] bg-[var(--cs-surface)] px-6 py-7 md:px-8 md:py-8">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex h-8 w-8 items-center justify-center border border-[var(--cs-line-strong)]"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect
                      x="2.5"
                      y="2.5"
                      width="11"
                      height="11"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M5.5 8h5M8 5.5v5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
                  Engineering Perspective
                </p>
              </div>
              <ul className="mt-8 space-y-5">
                {engineeringLens.map((item) => (
                  <li key={item}>
                    <p className="font-display text-[1.35rem] tracking-[-0.01em] md:text-[1.5rem]">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-8 max-w-[58ch] font-sans text-[14px] leading-relaxed text-[var(--cs-muted)]">
            Bridged the gap between design and development — connecting the
            visual intuition of designers with the structural thinking of
            front-end engineers.
          </p>
        </motion.div>

        {/* Key Learnings */}
        <motion.div
          className="col-span-4 mt-16 md:col-span-8 lg:col-span-12 lg:mt-20"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          custom={3}
        >
          <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
            Key Learnings
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {learnings.map((item, i) => (
              <motion.article
                key={item.title}
                className="flex flex-col border border-[var(--cs-line)] bg-[var(--cs-surface)] px-5 py-6 md:px-6 md:py-7"
                variants={fadeUp}
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true }}
                custom={4 + i}
              >
                <p className="font-sans text-[10px] tracking-[0.2em] text-[var(--cs-muted)] uppercase">
                  0{i + 1}
                </p>
                <h3 className="mt-3 font-display text-[1.2rem] leading-snug tracking-[-0.01em] md:text-[1.3rem]">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 font-sans text-[13px] leading-relaxed text-[var(--cs-muted)]">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Final Takeaway */}
        <motion.div
          className="col-span-4 mt-16 border-t border-[var(--cs-line)] pt-14 md:col-span-8 lg:col-span-12 lg:mt-20 lg:pt-16"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          custom={8}
        >
          <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
            Final Takeaway
          </p>
          <blockquote className="mt-6 max-w-[28ch] font-display text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.2] font-medium tracking-[-0.02em] text-[var(--cs-ink)] md:max-w-[22ch]">
            “I bridge visual design and engineering to create immersive digital
            experiences.”
          </blockquote>
          <p className="mt-8 max-w-[48ch] font-sans text-[14px] leading-relaxed text-[var(--cs-muted)]">
            What I learned: optimizing Canvas and 3D rendering, and sharpening
            UX-focused micro-interactions — so design intent survives all the
            way into production code.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

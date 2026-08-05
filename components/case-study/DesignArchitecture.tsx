"use client";

import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: 0.06 + i * 0.08 },
  }),
};

const hierarchy = [
  {
    label: "Design Tokens",
    detail: "Color · Typography · Spacing · Motion Curve",
  },
  {
    label: "Foundation",
    detail: "Buttons · Badges · Icons",
  },
  {
    label: "Gallery Modules",
    detail: "Artwork Frame · Exhibition Wall · Spotlight",
  },
  {
    label: "Page Views",
    detail: "Main Hall · Room A · Artwork Detail Modal",
  },
] as const;

const challenges = [
  { problem: "Large Images", solution: "Virtualization" },
  { problem: "Animation", solution: "Canvas" },
  { problem: "Scroll Lag", solution: "will-change" },
] as const;

const results = [
  "60 FPS",
  "Smooth Scroll",
  "Optimized Rendering",
  "Dynamic Theme",
] as const;

const tokenSwatches = [
  { name: "CS Bg", hex: "#141312" },
  { name: "Surface", hex: "#1F1E1C" },
  { name: "CS Ink", hex: "#F2F0EB", border: true },
  { name: "Muted", hex: "#9A9690" },
  { name: "Gallery", hex: "#FFFFFF", border: true },
  { name: "Product", hex: "#F8F7F5", border: true },
  { name: "G. Ink", hex: "#1C1B19" },
  { name: "Accent", hex: "#8A7A5C" },
] as const;

export function DesignArchitecture() {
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
        {/* Header */}
        <motion.header
          className="col-span-4 md:col-span-8 lg:col-span-12"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          custom={0}
        >
          <p className="font-sans text-[13px] tracking-[0.08em] text-[var(--cs-muted)]">
            04.
          </p>
          <p className="mt-1 font-sans text-[11px] tracking-[0.26em] text-[var(--cs-muted)] uppercase">
            Design System &amp; Engineering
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
            className="mt-8 max-w-[18ch] font-display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em]"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
          >
            Design System &amp; Engineering Architecture
          </motion.h2>
        </motion.header>

        {/* LEFT 55% — Hierarchy */}
        <motion.div
          className="col-span-4 mt-14 md:col-span-8 lg:col-span-7 lg:mt-16"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          custom={2}
        >
          <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
            Component Hierarchy
          </p>

          <ol className="mt-8 space-y-0">
            {hierarchy.map((node, i) => (
              <li key={node.label} className="relative flex gap-5 md:gap-6">
                <div className="flex w-5 shrink-0 flex-col items-center">
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full border border-[var(--cs-line-strong)] bg-[var(--cs-bg)]" />
                  {i < hierarchy.length - 1 ? (
                    <span
                      aria-hidden
                      className="mt-1 w-px flex-1 bg-[var(--cs-line)]"
                    />
                  ) : null}
                </div>
                <div className={i < hierarchy.length - 1 ? "pb-9" : "pb-0"}>
                  <p className="font-display text-[1.2rem] leading-snug tracking-[-0.01em] md:text-[1.35rem]">
                    {node.label}
                  </p>
                  <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-[var(--cs-muted)]">
                    {node.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* RIGHT 45% — Previews */}
        <motion.div
          className="col-span-4 mt-14 space-y-8 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-16"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          custom={3}
        >
          {/* Design Tokens */}
          <div>
            <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
              Design Tokens Preview
            </p>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-2.5">
              {tokenSwatches.map((swatch) => (
                <div key={swatch.name} className="group">
                  <div
                    className={`aspect-square ${swatch.border ? "border border-[var(--cs-line)]" : ""}`}
                    style={{ backgroundColor: swatch.hex }}
                    title={`${swatch.name} ${swatch.hex}`}
                  />
                  <p className="mt-1.5 truncate font-sans text-[9px] tracking-[0.12em] text-[var(--cs-muted)] uppercase">
                    {swatch.name}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-3 border-t border-[var(--cs-line)] pt-4">
              <div>
                <p className="font-sans text-[9px] tracking-[0.18em] text-[var(--cs-muted)] uppercase">
                  Display
                </p>
                <p className="mt-1 font-display text-xl tracking-[-0.01em]">
                  Newsreader
                </p>
              </div>
              <div>
                <p className="font-sans text-[9px] tracking-[0.18em] text-[var(--cs-muted)] uppercase">
                  Sans
                </p>
                <p className="mt-1 font-sans text-sm tracking-[0.04em]">
                  Source Sans 3
                </p>
              </div>
              <div>
                <p className="font-sans text-[9px] tracking-[0.18em] text-[var(--cs-muted)] uppercase">
                  Ease
                </p>
                <p className="mt-1 font-sans text-[12px] tracking-[0.02em] text-[var(--cs-muted)]">
                  0.22, 1, 0.36, 1
                </p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div>
            <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
              Buttons
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-[var(--cs-ink)] bg-[var(--cs-ink)] px-5 py-2.5 font-sans text-[11px] tracking-[0.18em] text-[var(--cs-bg)] uppercase">
                Primary
              </span>
              <span className="inline-flex items-center gap-2 border border-[var(--cs-line-strong)] px-5 py-2.5 font-sans text-[11px] tracking-[0.18em] text-[var(--cs-ink)] uppercase">
                Outline
              </span>
              <span className="group relative inline-flex items-center gap-2 pb-1 font-sans text-[11px] tracking-[0.16em] text-[var(--cs-ink)] uppercase">
                Text link
                <span aria-hidden>→</span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px bg-[var(--cs-line-strong)]"
                />
              </span>
            </div>
          </div>

          {/* Components */}
          <div>
            <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
              Components
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="border border-[var(--cs-line)] bg-[var(--cs-surface)] p-3">
                <div className="aspect-[4/3] bg-[var(--cs-bg-elevated)]">
                  <div className="flex h-full items-center justify-center border border-[var(--cs-line)] m-[8%] bg-[var(--cs-bg)]">
                    <span className="font-sans text-[9px] tracking-[0.16em] text-[var(--cs-muted)] uppercase">
                      Frame
                    </span>
                  </div>
                </div>
                <p className="mt-2 font-sans text-[10px] tracking-[0.14em] text-[var(--cs-muted)] uppercase">
                  Artwork Frame
                </p>
              </div>
              <div className="border border-[var(--cs-line)] bg-[var(--cs-ink)] p-3">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#2A2825]">
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse 55% 50% at 60% 40%, rgba(255,248,230,0.35) 0%, transparent 70%)",
                    }}
                  />
                  <div className="absolute inset-[18%] border border-white/20" />
                </div>
                <p className="mt-2 font-sans text-[10px] tracking-[0.14em] text-white/55 uppercase">
                  Spotlight
                </p>
              </div>
              <div className="col-span-2 flex items-center gap-3 border border-[var(--cs-line)] bg-[var(--cs-surface)] px-4 py-3">
                <span className="inline-flex h-6 items-center border border-[var(--cs-line-strong)] px-2 font-sans text-[9px] tracking-[0.16em] text-[var(--cs-muted)] uppercase">
                  Badge
                </span>
                <span className="font-display text-sm tracking-wide text-[var(--cs-ink)]">
                  Exhibition Wall · Caption
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="col-span-4 mt-16 h-px origin-left bg-[var(--cs-line)] md:col-span-8 lg:col-span-12 lg:mt-20"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
        />

        {/* Engineering Challenge */}
        <motion.div
          className="col-span-4 mt-12 md:col-span-8 lg:col-span-12 lg:mt-14"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          custom={4}
        >
          <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
            Engineering Challenge
          </p>
          <p className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed text-[var(--cs-muted)]">
            Scroll lag from high-resolution artwork and animation overlays —
            resolved through virtualization, Canvas rendering, and{" "}
            <code className="font-sans text-[13px] text-[var(--cs-ink)]">
              will-change
            </code>{" "}
            management to hold 60fps.
          </p>

          <div className="mt-8 flex flex-col gap-3 md:gap-4">
            {challenges.map((item, i) => (
              <motion.div
                key={item.problem}
                className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3 md:gap-5"
                variants={fadeUp}
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true }}
                custom={5 + i}
              >
                <div className="border border-[var(--cs-line)] bg-[var(--cs-surface)] px-4 py-4 md:px-6 md:py-5">
                  <p className="font-sans text-[9px] tracking-[0.2em] text-[var(--cs-muted)] uppercase">
                    Problem
                  </p>
                  <p className="mt-2 font-display text-[1.1rem] tracking-[-0.01em] md:text-[1.25rem]">
                    {item.problem}
                  </p>
                </div>
                <div className="flex items-center self-center font-sans text-sm tracking-[0.08em] text-[var(--cs-muted)]">
                  →
                </div>
                <div className="border border-[var(--cs-ink)] bg-[var(--cs-ink)] px-4 py-4 text-[var(--cs-bg)] md:px-6 md:py-5">
                  <p className="font-sans text-[9px] tracking-[0.2em] text-[var(--cs-bg)]/50 uppercase">
                    Solution
                  </p>
                  <p className="mt-2 font-display text-[1.1rem] tracking-[-0.01em] md:text-[1.25rem]">
                    {item.solution}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 max-w-[60ch] border-l border-[var(--cs-line-strong)] pl-5">
            <p className="font-sans text-[10px] tracking-[0.22em] text-[var(--cs-muted)] uppercase">
              Design Token Theming
            </p>
            <p className="mt-2 font-sans text-[13px] leading-relaxed text-[var(--cs-muted)]">
              A dynamic token schema updates color, type, and motion globally
              per exhibition theme — traditional art to contemporary media —
              without rewriting page views.
            </p>
          </div>
        </motion.div>

        {/* Performance Result */}
        <motion.div
          className="col-span-4 mt-14 md:col-span-8 lg:col-span-12 lg:mt-16"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          custom={8}
        >
          <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
            Performance Result
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:gap-x-10">
            {results.map((result, i) => (
              <motion.li
                key={result}
                className="flex items-baseline gap-2.5"
                variants={fadeUp}
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true }}
                custom={9 + i}
              >
                <span
                  aria-hidden
                  className="font-sans text-[13px] text-[var(--cs-ink)]/55"
                >
                  ✔
                </span>
                <span className="font-display text-[1.15rem] tracking-[-0.01em] md:text-[1.25rem]">
                  {result}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ease, fadeUp, useCaseStudyMotion } from "./motion";

const hierarchy = [
  {
    label: "Design Tokens",
    detail: "Color · Typography · Spacing · Motion curves",
  },
  {
    label: "Foundation",
    detail: "Buttons · Tabs · Icons",
  },
  {
    label: "Gallery Modules",
    detail: "Artwork frames · Gallery wall · Lighting modes",
  },
  {
    label: "Page Views",
    detail: "Home · Gallery wall · Artwork detail",
  },
] as const;

const challenges = [
  {
    problem: "WebGL on load",
    problemDetail:
      "A full hall on first paint would compete with the rest of the page.",
    solution: "Mount in view",
    solutionDetail:
      "HallScene is dynamically imported and mounted after an IntersectionObserver sees the section.",
  },
  {
    problem: "Pointer zoom",
    problemDetail:
      "Re-rendering the image on every pointer move would work the main thread.",
    solution: "Transform + rAF",
    solutionDetail:
      "ZoomViewer sets transform-origin inside requestAnimationFrame and marks that layer with will-change.",
  },
  {
    problem: "Scroll on touch",
    problemDetail:
      "Inertial scrolling on every device fights the browser’s own touch scroll.",
    solution: "Lenis, desktop only",
    solutionDetail:
      "Lenis runs for fine pointers on desktop. Touch and reduced motion keep native scroll.",
  },
] as const;

const results = [
  "Hall in view",
  "Pointer zoom",
  "Three light modes",
  "Reduced motion",
] as const;

const tokenSwatches = [
  { name: "Bg", hex: "#FFFFFF", border: true },
  { name: "Bright", hex: "#FFFFFF", border: true },
  { name: "Ink", hex: "#1C1B19" },
  { name: "Muted", hex: "#6B6862" },
  { name: "Accent", hex: "#8A7A5C" },
  { name: "Overlay", hex: "#12110F" },
  { name: "Line", hex: "#E8E7E4", border: true },
  { name: "Select", hex: "#D4CBB8", border: true },
] as const;

export function DesignArchitecture() {
  const reduceMotion = useCaseStudyMotion();

  return (
    <section className="relative overflow-hidden bg-[var(--cs-section)] text-[var(--cs-ink)]">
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
                  <p className="mt-1.5 font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
                    {node.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* RIGHT 45% — Gallery design system, case-study chrome */}
        <motion.div
          className="col-span-4 mt-14 space-y-10 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-16"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          custom={3}
        >
          {/* Design Tokens */}
          <div>
            <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
              Gallery Design Tokens
            </p>
            <p className="mt-2 font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
              These swatches are the gallery product: a white field, ink, and a muted accent. This case study uses a separate dark set.
            </p>
            <div className="mt-5 grid grid-cols-4 gap-2.5">
              {tokenSwatches.map((swatch) => (
                <div key={swatch.name}>
                  <div
                    className="aspect-square border border-[var(--cs-line)]"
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
                <p className="mt-1 font-display text-xl tracking-[-0.01em] text-[var(--cs-ink)]">
                  Newsreader
                </p>
              </div>
              <div>
                <p className="font-sans text-[9px] tracking-[0.18em] text-[var(--cs-muted)] uppercase">
                  Sans
                </p>
                <p className="mt-1 font-sans text-sm tracking-[0.04em] text-[var(--cs-ink)]">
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
              <span className="relative inline-flex items-center gap-2 pb-1.5 font-sans text-[11px] tracking-[0.14em] text-[var(--cs-ink)] uppercase">
                Enter the space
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
              <div className="col-span-2 border border-[var(--cs-line)] bg-[var(--cs-surface)] px-5 py-5">
                <p className="font-sans text-[10px] tracking-[0.22em] text-[var(--cs-muted)] uppercase">
                  Gallery Product UI
                </p>
                <p className="mt-2.5 font-display text-lg tracking-[-0.01em] text-[var(--cs-ink)]">
                  Bright museum white
                </p>
                <p className="mt-2 max-w-[36ch] font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
                  White walls, soft ink, and a restrained accent — exhibition UI
                  made for visitors.
                </p>
                <div className="mt-4 flex gap-2">
                  <span className="h-6 w-6 border border-[var(--cs-line)] bg-white" />
                  <span className="h-6 w-6 border border-[var(--cs-line)] bg-[#f8f7f5]" />
                  <span className="h-6 w-6 border border-[var(--cs-line)] bg-[#1c1b19]" />
                  <span className="h-6 w-6 border border-[var(--cs-line)] bg-[#8a7a5c]" />
                </div>
              </div>
              <div className="border border-[var(--cs-line)] bg-[var(--cs-surface)] p-3">
                <div className="aspect-[4/3] bg-[var(--cs-bg)]">
                  <div className="m-[8%] flex h-full items-center justify-center border border-[var(--cs-line)] bg-[var(--cs-section)]">
                    <span className="font-sans text-[9px] tracking-[0.16em] text-[var(--cs-muted)] uppercase">
                      Frame
                    </span>
                  </div>
                </div>
                <p className="mt-2 font-sans text-[10px] tracking-[0.14em] text-[var(--cs-muted)] uppercase">
                  Artwork Frame
                </p>
              </div>
              <div className="border border-[var(--cs-line)] bg-[var(--cs-surface)] p-3">
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--cs-bg)]">
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse 55% 50% at 60% 40%, color-mix(in srgb, #8a7a5c 40%, transparent) 0%, transparent 70%)",
                    }}
                  />
                  <div className="absolute inset-[18%] border border-[var(--cs-line-strong)]" />
                </div>
                <p className="mt-2 font-sans text-[10px] tracking-[0.14em] text-[var(--cs-muted)] uppercase">
                  Spotlight
                </p>
              </div>
              <div className="col-span-2 flex items-center gap-3 border border-[var(--cs-line)] bg-[var(--cs-surface)] px-4 py-3">
                <span className="inline-flex h-6 items-center border border-[var(--cs-accent)]/45 px-2 font-sans text-[9px] tracking-[0.16em] text-[var(--cs-accent)] uppercase">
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
          <p className="mt-3 max-w-[52ch] font-sans text-[16px] leading-relaxed text-[var(--cs-muted)]">
            The hall waits until it is near the viewport. Zoom follows the
            pointer on a transform. Smooth scroll is limited to desktop
            pointers. None of this was timed, so no frame rate is stated.
          </p>

          {/* Column headers — desktop */}
          <div className="mt-8 hidden grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] gap-x-4 md:grid lg:gap-x-5">
            <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
              Problem
            </p>
            <span aria-hidden />
            <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-accent)] uppercase">
              Solution
            </p>
          </div>

          <div className="mt-3 flex flex-col gap-4 md:mt-4 md:gap-4">
            {challenges.map((item, i) => (
              <motion.div
                key={item.problem}
                className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] md:gap-x-4 lg:gap-x-5"
                variants={fadeUp}
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true }}
                custom={5 + i}
              >
                {/* Problem */}
                <div className="flex gap-4 border border-[var(--cs-line)] bg-[var(--cs-surface)] px-5 py-5 md:px-6 md:py-6">
                  <span
                    aria-hidden
                    className="font-sans text-[11px] tracking-[0.16em] text-[var(--cs-muted)] tabular-nums"
                  >
                    0{i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-[9px] tracking-[0.2em] text-[var(--cs-muted)] uppercase md:hidden">
                      Problem
                    </p>
                    <p className="font-display text-[1.15rem] tracking-[-0.01em] text-[var(--cs-ink)] md:text-[1.25rem]">
                      {item.problem}
                    </p>
                    <p className="mt-2 max-w-[36ch] font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
                      {item.problemDetail}
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center">
                  <span
                    aria-hidden
                    className="font-sans text-sm text-[var(--cs-accent)]"
                  >
                    <span className="md:hidden">↓</span>
                    <span className="hidden md:inline">→</span>
                  </span>
                </div>

                {/* Solution */}
                <div className="flex gap-4 border border-[var(--cs-accent)]/35 bg-[color-mix(in_srgb,var(--cs-accent)_12%,var(--cs-surface))] px-5 py-5 md:px-6 md:py-6">
                  <span
                    aria-hidden
                    className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--cs-accent)]"
                  />
                  <div className="min-w-0">
                    <p className="font-sans text-[9px] tracking-[0.2em] text-[var(--cs-accent)] uppercase md:hidden">
                      Solution
                    </p>
                    <p className="font-display text-[1.15rem] tracking-[-0.01em] text-[var(--cs-ink)] md:text-[1.25rem]">
                      {item.solution}
                    </p>
                    <p className="mt-2 max-w-[36ch] font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
                      {item.solutionDetail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 max-w-[60ch] border-l border-[var(--cs-accent)] pl-5">
            <p className="font-sans text-[10px] tracking-[0.22em] text-[var(--cs-muted)] uppercase">
              Shared tokens
            </p>
            <p className="mt-2 font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
              Color, type, and easing live in CSS variables. The gallery and
              this case study use different sets. There is no runtime switch
              that rethemes an exhibition by swapping tokens. Day, night, and
              spotlight are lighting modes inside the hall.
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
            What you can verify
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

"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease, delay: 0.06 + i * 0.09 },
  }),
};

const flatGridImages = [
  { src: "/violet-v2.png", alt: "Violet Impasto" },
  { src: "/verdant.png", alt: "Verdant Interval" },
  { src: "/large-abstract.png", alt: "Large abstract" },
  { src: "/silver-v2.png", alt: "Silver Aperture" },
  { src: "/green.png", alt: "Green field" },
  { src: "/bronze-gallery-v4.png", alt: "Bronze Ascent" },
] as const;

const problems = [
  {
    title: "Flat grid layout",
    detail: "Images tile evenly — no depth, scale, or room to breathe.",
  },
  {
    title: "No viewing flow",
    detail: "Grandeur and spatial pacing of a museum visit are lost.",
  },
  {
    title: "Beauty vs. performance",
    detail: "Motion and polish often collide with speed and accessibility.",
  },
] as const;

const goals = [
  {
    title: "Spatial Experience",
    detail: "Scroll and pointer become walking through a physical hall.",
    icon: IconSpatial,
  },
  {
    title: "Scalable Design System",
    detail: "Modular captions, modes, and grids — one consistent language.",
    icon: IconSystem,
  },
  {
    title: "Smooth Interaction",
    detail: "60fps motion without frame drops across the experience.",
    icon: IconMotion,
  },
] as const;

function IconSpatial() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path
        d="M5 22V8l9-3 9 3v14"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M14 5v17M5 22h18"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M10 14h2.5M15.5 14H18"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSystem() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <rect
        x="4"
        y="4"
        width="8.5"
        height="8.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="15.5"
        y="4"
        width="8.5"
        height="8.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="4"
        y="15.5"
        width="8.5"
        height="8.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="15.5"
        y="15.5"
        width="8.5"
        height="8.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function IconMotion() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path
        d="M5 14c3-5 6-5 9 0s6 5 9 0"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M5 19c3-5 6-5 9 0s6 5 9 0"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.45"
      />
      <circle cx="22" cy="9" r="2" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function ProblemObjective() {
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
        {/* Section label */}
        <motion.header
          className="col-span-4 md:col-span-8 lg:col-span-12"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          custom={0}
        >
          <p className="font-sans text-[13px] tracking-[0.08em] text-[var(--cs-muted)]">
            02.
          </p>
          <p className="mt-1 font-sans text-[11px] tracking-[0.26em] text-[var(--cs-muted)] uppercase">
            Problem &amp; Objective
          </p>
          <motion.div
            className="mt-4 h-px origin-left bg-[var(--cs-line-strong)]"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.9, ease }}
            style={{ width: 48 }}
          />
        </motion.header>

        {/* Top — flat grid wireframe / mock */}
        <motion.div
          className="col-span-4 mt-12 md:col-span-8 md:mt-14 lg:col-span-12 lg:mt-16"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          custom={1}
        >
          <div className="overflow-hidden border border-[var(--cs-line)] bg-[#1E1E1E]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <p className="ml-3 font-sans text-[10px] tracking-[0.18em] text-white/40 uppercase">
                Typical web gallery — flat grid
              </p>
            </div>
            <div className="grid grid-cols-3 gap-px bg-white/10 p-px sm:grid-cols-6">
              {flatGridImages.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-square overflow-hidden bg-[#2a2927]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 33vw, 16vw"
                    className="object-cover opacity-90"
                  />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 max-w-[48ch] font-sans text-[13px] leading-relaxed text-[var(--cs-muted)]">
            Existing galleries stack images in equal tiles — grandeur, flow, and
            spatial depth never arrive.
          </p>
        </motion.div>

        {/* Middle — three problems */}
        <div className="col-span-4 mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 md:col-span-8 md:mt-20 md:gap-8 lg:col-span-12 lg:gap-10">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              variants={fadeUp}
              initial={reduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              custom={2 + i}
            >
              <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
                Problem 0{i + 1}
              </p>
              <h3 className="mt-3 font-display text-[1.35rem] leading-snug tracking-[-0.01em] text-[var(--cs-ink)] md:text-[1.5rem]">
                {problem.title}
              </h3>
              <p className="mt-3 max-w-[28ch] font-sans text-[13px] leading-relaxed text-[var(--cs-muted)]">
                {problem.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Arrow — why → how */}
        <motion.div
          className="col-span-4 mt-14 flex flex-col items-center md:col-span-8 md:mt-16 lg:col-span-12"
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="h-10 w-px bg-[var(--cs-line)] md:h-14" />
          <motion.span
            aria-hidden
            className="mt-1 font-sans text-lg leading-none text-[var(--cs-ink)]/55"
            animate={
              reduceMotion
                ? undefined
                : { y: [0, 5, 0], opacity: [0.4, 0.9, 0.4] }
            }
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ↓
          </motion.span>
          <p className="mt-3 font-sans text-[10px] tracking-[0.28em] text-[var(--cs-muted)] uppercase">
            From problem to goal
          </p>
        </motion.div>

        {/* Bottom — three goal cards */}
        <div className="col-span-4 mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3 md:col-span-8 md:mt-14 md:gap-6 lg:col-span-12 lg:gap-7">
          {goals.map((goal, i) => {
            const Icon = goal.icon;
            return (
              <motion.article
                key={goal.title}
                className="border border-[var(--cs-line)] bg-[var(--cs-bg)] px-6 py-7 md:px-7 md:py-8"
                variants={fadeUp}
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.35 }}
                custom={5 + i}
              >
                <div className="text-[var(--cs-ink)]">
                  <Icon />
                </div>
                <p className="mt-6 font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
                  Goal 0{i + 1}
                </p>
                <h3 className="mt-2.5 font-display text-[1.25rem] leading-snug tracking-[-0.01em] text-[var(--cs-ink)] md:text-[1.35rem]">
                  {goal.title}
                </h3>
                <p className="mt-3 max-w-[26ch] font-sans text-[13px] leading-relaxed text-[var(--cs-muted)]">
                  {goal.detail}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

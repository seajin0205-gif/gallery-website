"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ease, fadeUp, useCaseStudyMotion } from "./motion";

const flatGridImages = [
  { src: "/violet-impasto.png", alt: "Violet Impasto" },
  { src: "/ember-field.png", alt: "Ember Field" },
  { src: "/gold-arc.png", alt: "Gold Arc" },
  { src: "/silver-aperture-texture.png", alt: "Silver Aperture" },
  { src: "/verdant-interval.png", alt: "Verdant Interval" },
  { src: "/bronze-ascent.png", alt: "Bronze Ascent" },
] as const;

const problems = [
  {
    title: "Flat grid layout",
    detail:
      "Equal tiles hide real scale. The wall sizes each work from its dimensions; the hall is where the room gets depth.",
  },
  {
    title: "No viewing flow",
    detail:
      "A grid has no path. In the hall you hold to walk and drag to look. The plan marks where the current work sits.",
  },
  {
    title: "Beauty vs. performance",
    detail:
      "Motion has a cost. The hall mounts when it enters view, smooth scroll stays on desktop, and reduced motion turns both off.",
  },
] as const;

const goals = [
  {
    title: "Spatial Experience",
    detail:
      "One hall, walked in first person. Day, night, and spotlight change the light, not the layout.",
    icon: IconSpatial,
  },
  {
    title: "Scalable Design System",
    detail:
      "Color, type, and easing are tokens. The white gallery and this dark study each read their own set.",
    icon: IconSystem,
  },
  {
    title: "Considered Motion",
    detail:
      "Zoom and the hall use transforms. Frame rate was not measured, so none is claimed.",
    icon: IconMotion,
  },
] as const;

function IconSpatial() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      {/* Louvre pyramid silhouette */}
      <path
        d="M14 3.5L25.5 23.5H2.5L14 3.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Center ridge — near edge */}
      <path
        d="M14 3.5V23.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Left face grid */}
      <path
        d="M14 3.5L8.5 23.5M14 3.5L5.2 23.5"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M10.8 9.2H14M8.4 14.2H14M5.8 19.2H14"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      {/* Right face grid */}
      <path
        d="M14 3.5L19.5 23.5M14 3.5L22.8 23.5"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M14 9.2H17.2M14 14.2H19.6M14 19.2H22.2"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      {/* Base plaza line */}
      <path
        d="M1.5 23.5H26.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSystem() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      {/* Stacked layers — modular system */}
      <path
        d="M5 10.5L14 6l9 4.5-9 4.5L5 10.5z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M5 14.5l9 4.5 9-4.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M5 18.5l9 4.5 9-4.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMotion() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      {/* Play — interaction */}
      <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M12 10.5v7l6.5-3.5L12 10.5z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProblemObjective() {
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
          <div className="overflow-hidden border border-[var(--cs-line)] bg-[var(--cs-bg)]">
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
                  className="relative aspect-square overflow-hidden bg-[var(--cs-surface)]"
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
          <p className="mt-4 max-w-[48ch] font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
            Most gallery sites use one tile size. This project does not treat that as a finding from user research. It is the constraint the wall and the hall were designed against.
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
              <p className="mt-3 max-w-[34ch] font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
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
                className="border border-[var(--cs-line)] bg-[var(--cs-surface)] px-6 py-7 md:px-7 md:py-8"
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
                <p className="mt-3 max-w-[32ch] font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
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

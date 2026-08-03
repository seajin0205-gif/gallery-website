"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { GalleryComposition } from "./GalleryComposition";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease, delay: 0.15 + i * 0.1 },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: (i: number) => ({
    opacity: 1,
    transition: { duration: 0.85, ease, delay: 0.55 + i * 0.12 },
  }),
};

const overviewLines = [
  "Instead of presenting artworks in a traditional grid,",
  "this project transforms the web into an immersive gallery experience,",
  "allowing visitors to slowly wander through digital exhibition spaces",
  "using motion, typography, whitespace, and interaction.",
];

export function CaseStudyCover() {
  const prefersReduced = useReducedMotion();
  const reduceMotion = Boolean(prefersReduced);

  return (
    <motion.section
      className="case-study-cover relative min-h-[100svh] overflow-hidden bg-[#F8F7F5] text-[#1E1E1E]"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease }}
    >
      {/* Subtle 12-col grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1920px]"
      >
        <div className="case-study-grid absolute inset-y-0 right-0 left-0 opacity-[0.35]" />
      </div>

      {/* Large faded background number */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-[8%] left-[4%] select-none font-display text-[min(42vw,520px)] leading-none font-medium tracking-[-0.04em] text-[#1E1E1E]/[0.035] md:left-[6%]"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      >
        01
      </motion.div>

      {/* Geometric accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 right-[18%] hidden h-3 w-3 border border-[#1E1E1E]/20 lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[12%] bottom-[22%] hidden h-px w-16 bg-[#1E1E1E]/15 lg:block"
      />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1920px] grid-cols-4 gap-x-5 px-6 pt-9 pb-10 md:grid-cols-8 md:gap-x-6 md:px-10 lg:grid-cols-12 lg:gap-x-6 lg:px-14 xl:px-20">
        {/* Top label */}
        <motion.header
          className="col-span-4 md:col-span-8 lg:col-span-5"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          custom={0}
        >
          <p className="font-sans text-[11px] tracking-[0.28em] text-[#6D6D6D] uppercase">
            Case Study
          </p>
          <p className="mt-1.5 font-sans text-[11px] tracking-[0.22em] text-[#6D6D6D]">
            2026
          </p>
          <motion.div
            className="mt-3 h-px origin-left bg-[#1E1E1E]/25"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.45, duration: 0.9, ease }}
            style={{ width: 48 }}
          />
        </motion.header>

        {/* Spacer for top right on large */}
        <div className="col-span-4 hidden lg:col-span-7 lg:block" />

        {/* Left column — content */}
        <div className="col-span-4 mt-10 flex flex-col md:col-span-8 lg:col-span-5 lg:mt-12 xl:mt-14">
          <motion.div
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={1}
          >
            <p className="font-sans text-[13px] tracking-[0.08em] text-[#6D6D6D]">
              01.
            </p>
            <p className="mt-1 font-sans text-[11px] tracking-[0.26em] text-[#6D6D6D] uppercase">
              Cover & Overview
            </p>
          </motion.div>

          <motion.h1
            className="mt-6 max-w-[22ch] font-display text-[clamp(2.05rem,3.4vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.015em] text-[#1E1E1E]"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={2}
          >
            Walking Through Space:
            <span className="mt-1 block font-normal text-[#1E1E1E]/90">
              A New Dimension of Digital Gallery
            </span>
          </motion.h1>

          <motion.div
            className="mt-8 h-px origin-left bg-[#1E1E1E]/18"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.7, duration: 1, ease }}
          />

          {/* Meta grid */}
          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3">
            <motion.div
              variants={fadeIn}
              initial={reduceMotion ? false : "hidden"}
              animate="show"
              custom={0}
            >
              <p className="font-sans text-[10px] tracking-[0.24em] text-[#6D6D6D] uppercase">
                Project Name
              </p>
              <p className="mt-3 font-display text-2xl tracking-[0.04em] text-[#1E1E1E]">
                AURA
              </p>
              <p className="mt-1.5 max-w-[16ch] font-sans text-[13px] leading-relaxed text-[#6D6D6D]">
                Digital Gallery Experience
              </p>
            </motion.div>

            <motion.div
              variants={fadeIn}
              initial={reduceMotion ? false : "hidden"}
              animate="show"
              custom={1}
            >
              <p className="font-sans text-[10px] tracking-[0.24em] text-[#6D6D6D] uppercase">
                Role
              </p>
              <ul className="mt-3 space-y-1 font-sans text-[13px] leading-relaxed text-[#1E1E1E]">
                <li>Lead UI/UX Design</li>
                <li>Front-end Development</li>
                <li className="text-[#6D6D6D]">100% Ownership</li>
              </ul>
            </motion.div>

            <motion.div
              className="col-span-2 sm:col-span-1"
              variants={fadeIn}
              initial={reduceMotion ? false : "hidden"}
              animate="show"
              custom={2}
            >
              <p className="font-sans text-[10px] tracking-[0.24em] text-[#6D6D6D] uppercase">
                Key Concept
              </p>
              <ul className="mt-3 space-y-1 font-sans text-[13px] leading-relaxed text-[#1E1E1E]">
                <li>Spatial Experience</li>
                <li>Minimalism</li>
                <li>Smooth Motion</li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            className="mt-8 h-px origin-left bg-[#1E1E1E]/18"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.0, duration: 1, ease }}
          />

          {/* Overview */}
          <div className="mt-8 max-w-[38ch]">
            <motion.p
              className="font-sans text-[10px] tracking-[0.24em] text-[#6D6D6D] uppercase"
              variants={fadeIn}
              initial={reduceMotion ? false : "hidden"}
              animate="show"
              custom={3}
            >
              Overview
            </motion.p>
            <div className="mt-4 space-y-0">
              {overviewLines.map((line, i) => (
                <motion.p
                  key={line}
                  className="font-sans text-[15px] leading-[1.75] text-[#6D6D6D]"
                  variants={fadeIn}
                  initial={reduceMotion ? false : "hidden"}
                  animate="show"
                  custom={4 + i}
                >
                  {line}
                </motion.p>
              ))}
            </div>
          </div>

          <motion.div
            className="mt-10"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={8}
          >
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-3 border border-[#1E1E1E]/55 px-7 py-3.5 font-sans text-[12px] tracking-[0.2em] text-[#1E1E1E] uppercase transition-colors duration-300 hover:border-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-[#F8F7F5]"
            >
              View Prototype
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Right column — gallery composition */}
        <div className="col-span-4 mt-12 md:col-span-8 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:mt-4 xl:mt-0">
          <div className="relative aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-auto lg:h-[min(72svh,760px)]">
            <GalleryComposition reduceMotion={reduceMotion} />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="col-span-4 mt-8 mb-2 flex flex-col items-center justify-self-center md:col-span-8 lg:col-span-12 lg:mt-6"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <motion.span
            aria-hidden
            className="font-sans text-sm leading-none text-[#1E1E1E]/55"
            animate={
              reduceMotion
                ? undefined
                : { y: [0, 6, 0], opacity: [0.45, 0.85, 0.45] }
            }
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ↓
          </motion.span>
          <p className="mt-2 font-sans text-[10px] tracking-[0.32em] text-[#6D6D6D] uppercase">
            Scroll
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}

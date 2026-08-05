"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease, delay: 0.08 + i * 0.08 },
  }),
};

const meta = [
  {
    label: "Project Name",
    body: (
      <>
        <p className="font-display text-2xl tracking-[0.03em] text-[#1E1E1E]">
          Aura Gallery
        </p>
        <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-[#6D6D6D]">
          Interactive Digital Gallery
        </p>
      </>
    ),
  },
  {
    label: "Role",
    body: (
      <ul className="space-y-1 font-sans text-[13px] leading-relaxed text-[#1E1E1E]">
        <li>Design Engineer</li>
        <li className="text-[#6D6D6D]">
          Planning, UI/UX Design, 100% Front-end Development
        </li>
      </ul>
    ),
  },
  {
    label: "Duration",
    body: (
      <p className="font-sans text-[13px] leading-relaxed tracking-[0.04em] text-[#1E1E1E]">
        2026.01 – 2026.08
      </p>
    ),
  },
  {
    label: "Tech Stack",
    body: (
      <p className="max-w-[28ch] font-sans text-[13px] leading-relaxed text-[#1E1E1E]">
        Figma, Next.js, React, TypeScript, Three.js, Framer Motion, Tailwind CSS
      </p>
    ),
  },
  {
    label: "Key Output",
    body: (
      <p className="max-w-[30ch] font-sans text-[13px] leading-relaxed text-[#1E1E1E]">
        Interactive web gallery site focused on spatial immersion & Design
        System
      </p>
    ),
  },
] as const;

export function ProjectOverview() {
  const prefersReduced = useReducedMotion();
  const reduceMotion = Boolean(prefersReduced);

  return (
    <section className="relative overflow-hidden bg-[#F8F7F5] text-[#1E1E1E]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1920px]"
      >
        <div className="case-study-grid absolute inset-y-0 right-0 left-0 opacity-[0.28]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1920px] grid-cols-4 gap-x-5 px-6 py-20 md:grid-cols-8 md:gap-x-6 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-x-6 lg:px-14 lg:py-32 xl:px-20">
        <motion.header
          className="col-span-4 md:col-span-8 lg:col-span-4"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          custom={0}
        >
          <p className="font-sans text-[13px] tracking-[0.08em] text-[#6D6D6D]">
            01.
          </p>
          <p className="mt-1 font-sans text-[11px] tracking-[0.26em] text-[#6D6D6D] uppercase">
            Project Overview
          </p>
          <motion.div
            className="mt-4 h-px origin-left bg-[#1E1E1E]/25"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.9, ease }}
            style={{ width: 48 }}
          />
        </motion.header>

        <motion.div
          className="col-span-4 mt-10 md:col-span-8 lg:col-span-8 lg:col-start-5 lg:mt-0"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          custom={1}
        >
          <h2 className="max-w-[28ch] font-display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.18] font-medium tracking-[-0.015em] text-[#1E1E1E]">
            An online gallery platform that recreates the spatial immersion of a
            physical art museum through web interactions and a sophisticated
            design system.
          </h2>
        </motion.div>

        <motion.div
          className="col-span-4 mt-12 h-px origin-left bg-[#1E1E1E]/15 md:col-span-8 lg:col-span-12 lg:mt-16"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 1, ease }}
        />

        <div className="col-span-4 mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 md:col-span-8 md:mt-12 lg:col-span-12 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
          {meta.map((item, i) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              initial={reduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              custom={2 + i}
            >
              <p className="font-sans text-[10px] tracking-[0.24em] text-[#6D6D6D] uppercase">
                {item.label}
              </p>
              <div className="mt-3">{item.body}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="col-span-4 mt-14 md:col-span-8 lg:col-span-12 lg:mt-16"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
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
    </section>
  );
}

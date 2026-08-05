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
        <p className="font-display text-2xl tracking-[0.03em] text-[var(--cs-ink)]">
          Aura Gallery
        </p>
        <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-[var(--cs-muted)]">
          Interactive Digital Gallery
        </p>
      </>
    ),
  },
  {
    label: "Role",
    body: (
      <ul className="space-y-1 font-sans text-[13px] leading-relaxed text-[var(--cs-ink)]">
        <li>Design Engineer</li>
        <li className="text-[var(--cs-muted)]">
          Planning, UI/UX Design, 100% Front-end Development
        </li>
      </ul>
    ),
  },
  {
    label: "Duration",
    body: (
      <p className="font-sans text-[13px] leading-relaxed tracking-[0.04em] text-[var(--cs-ink)]">
        2026.01 – 2026.08
      </p>
    ),
  },
  {
    label: "Tech Stack",
    body: (
      <p className="max-w-[28ch] font-sans text-[13px] leading-relaxed text-[var(--cs-ink)]">
        Figma, Next.js, React, TypeScript, Three.js, Framer Motion, Tailwind CSS
      </p>
    ),
  },
  {
    label: "Key Output",
    body: (
      <p className="max-w-[30ch] font-sans text-[13px] leading-relaxed text-[var(--cs-ink)]">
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
    <section className="relative overflow-hidden bg-[var(--cs-bg)] text-[var(--cs-ink)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1920px]"
      >
        <div className="case-study-grid absolute inset-y-0 right-0 left-0 opacity-[0.35]" />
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
          <p className="font-sans text-[13px] tracking-[0.08em] text-[var(--cs-muted)]">
            01.
          </p>
          <p className="mt-1 font-sans text-[11px] tracking-[0.26em] text-[var(--cs-muted)] uppercase">
            Project Overview
          </p>
          <motion.div
            className="mt-4 h-px origin-left bg-[var(--cs-line-strong)]"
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
          <h2 className="max-w-[28ch] font-display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.18] font-medium tracking-[-0.015em] text-[var(--cs-ink)]">
            An online gallery platform that recreates the spatial immersion of a
            physical art museum through web interactions and a sophisticated
            design system.
          </h2>
        </motion.div>

        {/* Visual language contrast — portfolio shell vs gallery product */}
        <motion.div
          className="col-span-4 mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-8 lg:col-span-12 lg:mt-14"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          custom={2}
        >
          <div className="border border-[var(--cs-line)] bg-[var(--cs-surface)] p-5 md:p-6">
            <p className="font-sans text-[10px] tracking-[0.22em] text-[var(--cs-muted)] uppercase">
              Case Study UI
            </p>
            <p className="mt-3 font-display text-xl tracking-[-0.01em] text-[var(--cs-ink)]">
              Dark editorial shell
            </p>
            <p className="mt-2 max-w-[32ch] font-sans text-[13px] leading-relaxed text-[var(--cs-muted)]">
              Charcoal studio ground, warm paper type, and hairline grid —
              documentation space for process and systems.
            </p>
            <div className="mt-5 flex gap-2">
              <span className="h-7 w-7 border border-[var(--cs-line)] bg-[#141312]" />
              <span className="h-7 w-7 border border-[var(--cs-line)] bg-[#1f1e1c]" />
              <span className="h-7 w-7 border border-[var(--cs-line)] bg-[#f2f0eb]" />
              <span className="h-7 w-7 border border-[var(--cs-line)] bg-[#9a9690]" />
            </div>
          </div>
          <div className="border border-[var(--cs-line)] bg-[var(--cs-product)] p-5 text-[#1c1b19] md:p-6">
            <p className="font-sans text-[10px] tracking-[0.22em] text-[#6b6862] uppercase">
              Gallery Product UI
            </p>
            <p className="mt-3 font-display text-xl tracking-[-0.01em] text-[#1c1b19]">
              Bright museum white
            </p>
            <p className="mt-2 max-w-[32ch] font-sans text-[13px] leading-relaxed text-[#6b6862]">
              Pure white walls, soft ink, and quiet accent — the visitor-facing
              exhibition experience.
            </p>
            <div className="mt-5 flex gap-2">
              <span className="h-7 w-7 border border-[#1c1b19]/12 bg-white" />
              <span className="h-7 w-7 border border-[#1c1b19]/12 bg-[#f8f7f5]" />
              <span className="h-7 w-7 border border-[#1c1b19]/12 bg-[#1c1b19]" />
              <span className="h-7 w-7 border border-[#1c1b19]/12 bg-[#8a7a5c]" />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="col-span-4 mt-12 h-px origin-left bg-[var(--cs-line)] md:col-span-8 lg:col-span-12 lg:mt-16"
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
              custom={3 + i}
            >
              <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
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
            className="group inline-flex items-center gap-3 border border-[var(--cs-line-strong)] px-7 py-3.5 font-sans text-[12px] tracking-[0.2em] text-[var(--cs-ink)] uppercase transition-colors duration-300 hover:border-[var(--cs-ink)] hover:bg-[var(--cs-ink)] hover:text-[var(--cs-bg)]"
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

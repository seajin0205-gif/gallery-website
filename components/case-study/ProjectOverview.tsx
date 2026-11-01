"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Magnetic } from "@/components/motion/Magnetic";
import { ease, fadeUp, useCaseStudyMotion } from "./motion";

const meta = [
  {
    label: "Project Name",
    body: (
      <>
        <p className="font-display text-2xl tracking-[0.03em] text-[var(--cs-ink)]">
          Aura Gallery
        </p>
        <p className="mt-1.5 font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
          Personal concept · not client work
        </p>
      </>
    ),
  },
  {
    label: "Role",
    body: (
      <ul className="space-y-1 font-sans text-[15px] leading-relaxed text-[var(--cs-ink)]">
        <li>Design Engineer</li>
        <li className="text-[var(--cs-muted)]">
          Solo — concept, UI/UX, and frontend
        </li>
      </ul>
    ),
  },
  {
    label: "Duration",
    body: (
      <p className="font-sans text-[15px] leading-relaxed tracking-[0.04em] text-[var(--cs-ink)]">
        August 2026 · 3 Weeks
      </p>
    ),
  },
  {
    label: "Tech Stack",
    body: (
      <p className="max-w-[28ch] font-sans text-[15px] leading-relaxed text-[var(--cs-ink)]">
        Figma, Next.js, React, TypeScript, Three.js, Framer Motion, Tailwind CSS, Lenis
      </p>
    ),
  },
  {
    label: "Key Output",
    body: (
      <p className="max-w-[30ch] font-sans text-[15px] leading-relaxed text-[var(--cs-ink)]">
        Gallery wall, artwork zoom, walkable hall, spatial plan, and this case study
      </p>
    ),
  },
] as const;

export function ProjectOverview() {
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
          <h2 className="max-w-[28ch] font-display text-[clamp(1.55rem,2.4vw,2.35rem)] leading-[1.25] font-medium tracking-[-0.015em] text-[var(--cs-ink)]">
            A personal concept for viewing art in space: a wall, a zoomed
            detail, and a hall you can walk.
          </h2>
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
              custom={2 + i}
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
          custom={7}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.22}>
              <Link
                href="/gallery"
                className="group inline-flex items-center gap-3 border border-[var(--cs-line-strong)] px-7 py-3.5 font-sans text-[12px] tracking-[0.2em] text-[var(--cs-ink)] uppercase transition-colors duration-300 hover:border-[var(--cs-ink)] hover:bg-[var(--cs-ink)] hover:text-[var(--cs-bg)]"
              >
                View live gallery
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </Magnetic>
            <Link
              href="/artwork/violet-impasto#virtual-hall"
              className="inline-flex items-center gap-3 border border-[var(--cs-line)] px-7 py-3.5 font-sans text-[12px] tracking-[0.2em] text-[var(--cs-muted)] uppercase transition-colors duration-300 hover:border-[var(--cs-ink)] hover:text-[var(--cs-ink)]"
            >
              Open the hall
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

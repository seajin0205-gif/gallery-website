"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease, delay: 0.35 + i * 0.12 },
  }),
};

const HeroHallPreview = dynamic(
  () =>
    import("@/components/virtual-hall/HeroHallPreview").then(
      (m) => m.HeroHallPreview,
    ),
  { ssr: false },
);

export function PortfolioHero() {
  const prefersReduced = useReducedMotion();
  const reduceMotion = Boolean(prefersReduced);

  return (
    <section className="relative h-[100svh] overflow-hidden bg-[var(--cs-bg)] text-[var(--cs-ink)]">
      {/* Live hall — off-axis camera, sculptures as depth markers */}
      <motion.div
        className="absolute inset-0"
        initial={reduceMotion ? false : { scale: 1.04, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.7, ease }}
      >
        {/* Static fallback while WebGL mounts */}
        <Image
          src="/virtual-hall-3d.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_48%]"
          aria-hidden
        />
        <HeroHallPreview
          reduceMotion={reduceMotion}
          className="absolute inset-0"
        />
      </motion.div>

      {/* Keep hall depth readable on the right; darken copy column */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--cs-bg)]/78 via-[var(--cs-bg)]/14 to-transparent md:via-[var(--cs-bg)]/6"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--cs-bg)]/90 via-[var(--cs-bg)]/18 to-[var(--cs-bg)]/8"
      />

      <div className="relative z-10 mx-auto grid h-full max-w-[1920px] grid-cols-4 gap-x-5 px-6 md:grid-cols-8 md:gap-x-6 md:px-10 lg:grid-cols-12 lg:gap-x-6 lg:px-14 xl:px-20">
        <div className="col-span-4 flex flex-col justify-end pb-20 md:col-span-6 md:pb-24 lg:col-span-6 lg:pb-28">
          <motion.p
            className="font-sans text-[11px] tracking-[0.28em] text-[var(--cs-ink)]/65 uppercase"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={0}
          >
            Case Study
          </motion.p>

          <motion.h1
            className="mt-5 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.92] font-normal tracking-[-0.02em] text-[var(--cs-ink)]"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={1}
          >
            Aura Gallery
          </motion.h1>

          <motion.p
            className="mt-6 max-w-[36ch] font-display text-[clamp(1.15rem,2.2vw,1.65rem)] leading-snug font-normal tracking-[0.01em] text-[var(--cs-ink)]/90"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={2}
          >
            Spatial immersion, rebuilt for the web.
          </motion.p>

          <motion.p
            className="mt-5 max-w-[44ch] font-sans text-[17px] leading-relaxed text-[var(--cs-ink)]/70 md:text-lg"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={3}
          >
            실제 미술관의 공간 경험을 웹으로 재해석하고, 3D 공간과 인터랙션을
            통해 작품을 감상하는 경험 자체를 디자인하고 구현했습니다.
          </motion.p>
        </div>

        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center md:bottom-10"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <motion.span
            aria-hidden
            className="font-sans text-sm leading-none text-[var(--cs-ink)]/55"
            animate={
              reduceMotion
                ? undefined
                : { y: [0, 6, 0], opacity: [0.4, 0.85, 0.4] }
            }
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ↓
          </motion.span>
          <p className="mt-2 font-sans text-[10px] tracking-[0.32em] text-[var(--cs-ink)]/50 uppercase">
            Scroll
          </p>
        </motion.div>
      </div>
    </section>
  );
}

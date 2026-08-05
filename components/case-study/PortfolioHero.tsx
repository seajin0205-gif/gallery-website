"use client";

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

export function PortfolioHero() {
  const prefersReduced = useReducedMotion();
  const reduceMotion = Boolean(prefersReduced);

  return (
    <section className="relative h-[100svh] overflow-hidden bg-[#12110f] text-white">
      <motion.div
        className="absolute inset-0"
        initial={reduceMotion ? false : { scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease }}
      >
        <Image
          src="/aura-gallery-exterior.png"
          alt="Aura Gallery exterior — white concrete, limestone, and glass facade"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12110f]/85 via-[#12110f]/35 to-[#12110f]/20"
      />

      <div className="relative z-10 mx-auto grid h-full max-w-[1920px] grid-cols-4 gap-x-5 px-6 md:grid-cols-8 md:gap-x-6 md:px-10 lg:grid-cols-12 lg:gap-x-6 lg:px-14 xl:px-20">
        <div className="col-span-4 flex flex-col justify-end pb-20 md:col-span-8 md:pb-24 lg:col-span-8 lg:pb-28">
          <motion.p
            className="font-sans text-[11px] tracking-[0.28em] text-white/65 uppercase"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={0}
          >
            Case Study
          </motion.p>

          <motion.h1
            className="mt-5 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.92] font-normal tracking-[-0.02em] text-white"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={1}
          >
            Aura Gallery
          </motion.h1>

          <motion.p
            className="mt-6 max-w-[36ch] font-display text-[clamp(1.15rem,2.2vw,1.65rem)] leading-snug font-normal tracking-[0.01em] text-white/90"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={2}
          >
            Spatial immersion, rebuilt for the web
          </motion.p>

          <motion.p
            className="mt-5 max-w-[42ch] font-sans text-[15px] leading-relaxed text-white/70 md:text-base"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            custom={3}
          >
            An online gallery platform that recreates the spatial immersion of a
            physical art museum through web interactions and a sophisticated
            design system.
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
            className="font-sans text-sm leading-none text-white/55"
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
          <p className="mt-2 font-sans text-[10px] tracking-[0.32em] text-white/50 uppercase">
            Scroll
          </p>
        </motion.div>
      </div>
    </section>
  );
}

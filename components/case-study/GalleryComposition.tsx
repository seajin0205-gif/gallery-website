"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

type GalleryCompositionProps = {
  reduceMotion: boolean;
};

export function GalleryComposition({ reduceMotion }: GalleryCompositionProps) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 22, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 40, damping: 22, mass: 0.6 });

  const layerFarX = useTransform(sx, [-1, 1], [-8, 8]);
  const layerFarY = useTransform(sy, [-1, 1], [-6, 6]);
  const layerMidX = useTransform(sx, [-1, 1], [-14, 14]);
  const layerMidY = useTransform(sy, [-1, 1], [-10, 10]);
  const layerNearX = useTransform(sx, [-1, 1], [-22, 22]);
  const layerNearY = useTransform(sy, [-1, 1], [-16, 16]);
  const layerAccentX = useTransform(sx, [-1, 1], [-10, 10]);
  const layerAccentY = useTransform(sy, [-1, 1], [-8, 8]);

  useEffect(() => {
    if (reduceMotion) return;

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mx.set(x);
      my.set(y);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduceMotion]);

  const midParallax = reduceMotion
    ? undefined
    : { x: layerMidX, y: layerMidY };
  const nearParallax = reduceMotion
    ? undefined
    : { x: layerNearX, y: layerNearY };
  const farParallax = reduceMotion
    ? undefined
    : { x: layerFarX, y: layerFarY };
  const accentParallax = reduceMotion
    ? undefined
    : { x: layerAccentX, y: layerAccentY };

  return (
    <motion.div
      className="relative h-full min-h-[520px] w-full overflow-hidden"
      initial={reduceMotion ? false : { scale: 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
    >
      <motion.div className="absolute inset-0" style={farParallax}>
        <Image
          src="/gallery-room-bg.png"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 58% 35%, rgba(255,252,245,0.28) 0%, transparent 62%), linear-gradient(180deg, rgba(248,247,245,0.12) 0%, transparent 35%, rgba(30,30,30,0.08) 100%)",
          }}
        />
      </motion.div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <motion.figure
        className="absolute top-[16%] left-[18%] w-[38%] max-w-[340px]"
        style={midParallax}
      >
        <div className="gallery-frame relative aspect-[3/4] bg-[#f2f0eb] p-[3%]">
          <div className="relative h-full w-full overflow-hidden bg-[#ebe8e2]">
            <Image
              src="/large-abstract.png"
              alt="Large abstract painting in gallery"
              fill
              sizes="340px"
              className="object-cover"
            />
          </div>
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
          <span className="font-sans text-[10px] tracking-[0.22em] text-[#6D6D6D] uppercase">
            Untitled No. 07
          </span>
          <span className="font-sans text-[10px] tracking-[0.14em] text-[#6D6D6D]">
            2024
          </span>
        </div>
      </motion.figure>

      <motion.figure
        className="absolute top-[22%] right-[10%] w-[28%] max-w-[240px]"
        style={nearParallax}
      >
        <div className="gallery-frame relative aspect-[4/5] bg-[#f2f0eb] p-[3%]">
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src="/verdant-v2.png"
              alt="Abstract landscape painting"
              fill
              sizes="240px"
              className="object-cover"
            />
          </div>
        </div>
      </motion.figure>

      <motion.figure
        className="absolute bottom-[14%] left-[42%] w-[24%] max-w-[200px]"
        style={accentParallax}
      >
        <div className="gallery-frame-sm relative aspect-[5/3] bg-[#f2f0eb] p-[2.5%]">
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src="/main.png"
              alt="Warm abstract field painting"
              fill
              sizes="200px"
              className="object-cover"
            />
          </div>
        </div>
      </motion.figure>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-[14%] right-[8%] h-[42%] w-[34%]"
        style={nearParallax}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <div className="absolute -top-px -left-px h-5 w-5 border-t border-l border-[#1E1E1E]/60" />
        <div className="absolute -top-px -right-px h-5 w-5 border-t border-r border-[#1E1E1E]/60" />
        <div className="absolute -bottom-px -left-px h-5 w-5 border-b border-l border-[#1E1E1E]/60" />
        <div className="absolute -right-px -bottom-px h-5 w-5 border-r border-b border-[#1E1E1E]/60" />
      </motion.div>

      <motion.div
        className="absolute top-[18%] left-[8%] border border-[#1E1E1E]/25 bg-[#F8F7F5]/95 px-3 py-2"
        style={nearParallax}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-sans text-[9px] tracking-[0.24em] text-[#6D6D6D] uppercase">
          Spatial Cursor
        </p>
        <p className="mt-1 font-sans text-[11px] tracking-[0.06em] text-[#1E1E1E]">
          x 0.42 / y 0.18 / depth 3.2m
        </p>
      </motion.div>

      <motion.div
        className="absolute right-[12%] bottom-[18%] max-w-[180px] border border-[#1E1E1E]/20 bg-[#F8F7F5]/92 px-4 py-3"
        style={midParallax}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-sans text-[9px] tracking-[0.22em] text-[#6D6D6D] uppercase">
          Now Viewing
        </p>
        <p className="mt-1.5 font-display text-sm leading-snug text-[#1E1E1E]">
          Hall A — Quiet Light
        </p>
        <div className="mt-2.5 h-px w-8 bg-[#1E1E1E]/30" />
        <p className="mt-2 font-sans text-[10px] leading-relaxed tracking-[0.04em] text-[#6D6D6D]">
          Walk / Pause / Look
        </p>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute top-[12%] bottom-[12%] left-[6%] w-px origin-top bg-[#1E1E1E]/15"
        initial={reduceMotion ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.9, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.div
        aria-hidden
        className="absolute top-[12%] left-[6%] h-2 w-2 -translate-x-1/2 border border-[#1E1E1E]/35"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      />
    </motion.div>
  );
}

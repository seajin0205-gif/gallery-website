"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue } from "framer-motion";
import { brand } from "@/lib/brand";
import { artworks, getFeaturedArtwork } from "@/data/artworks";
import { CtaLink } from "@/components/CtaLink";
import { EntranceTransition } from "@/components/entrance/EntranceTransition";
import { HeroStage } from "@/components/hero/HeroStage";
import {
  staggerContainer,
  staggerItem,
} from "@/components/motion/Reveal";
import { useLenis } from "@/components/motion/SmoothScroll";

const LOAD_MS = 2000;
const HOLD_MS = 320;
const FADE_MS = 1800;

const RING_R = 20;

function IntroGauge() {
  const ringRef = useRef<SVGCircleElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring) return;

    const startedAt = performance.now();
    let raf = 0;
    let lastShown = -1;

    const tick = (now: number) => {
      const t = Math.min((now - startedAt) / LOAD_MS, 1);
      ring.setAttribute("stroke-dashoffset", String(100 * (1 - t)));
      if (t > 0.02) ring.setAttribute("stroke-linecap", "round");
      const shown = Math.round(t * 100);
      if (label && shown !== lastShown) {
        lastShown = shown;
        label.textContent = String(shown);
      }
      if (t < 1) raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative size-[3.25rem] md:size-[3.75rem]" aria-hidden>
      <svg
        viewBox="0 0 56 56"
        className="absolute inset-0 size-full -rotate-90"
      >
        <circle
          cx="28"
          cy="28"
          r={RING_R + 3}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="0.75"
          strokeDasharray="2 3.2"
        />
        <circle
          cx="28"
          cy="28"
          r={RING_R}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.25"
        />
        <circle
          ref={ringRef}
          cx="28"
          cy="28"
          r={RING_R}
          fill="none"
          stroke="rgba(255,255,255,0.95)"
          strokeWidth="1.5"
          strokeLinecap="butt"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset="100"
        />
      </svg>

      <div className="absolute inset-0 grid place-items-center">
        <p className="flex items-baseline justify-center font-display text-[0.7rem] leading-none tabular-nums tracking-[0.04em] text-white md:text-[0.8rem]">
          <span ref={labelRef}>0</span>
          <span className="ml-[0.12em] text-[0.52em] tracking-[0.1em] text-white/50">
            %
          </span>
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  const featured = getFeaturedArtwork();
  const hall = useMemo(
    () =>
      artworks.filter(
        (work) => work.slug !== featured.slug && work.kind === "painting",
      ),
    [featured.slug],
  );
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const scrollTilt = useMotionValue(0);
  const scrollFade = useMotionValue(1);
  const scrollScale = useMotionValue(1);
  const enteringLock = useRef(false);
  const [veilGone, setVeilGone] = useState(false);
  const [veilFading, setVeilFading] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [entering, setEntering] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setReduceMotion(prefersReduced);

    if (prefersReduced) {
      setVeilGone(true);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let holdTimer = 0;
    let doneTimer = 0;
    const loadTimer = window.setTimeout(() => {
      holdTimer = window.setTimeout(() => {
        setVeilFading(true);
        doneTimer = window.setTimeout(() => setVeilGone(true), FADE_MS);
      }, HOLD_MS);
    }, LOAD_MS);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(loadTimer);
      window.clearTimeout(holdTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  useEffect(() => {
    if (!veilGone || entering) return;
    document.body.style.overflow = "";
  }, [veilGone, entering]);

  useEffect(() => {
    const sources = [featured.image, ...hall.map((work) => work.image)];
    for (const src of sources) {
      const image = new window.Image();
      image.src = src;
    }
  }, [featured.image, hall]);

  const finishEntrance = useCallback(() => {
    router.push("/gallery");
  }, [router]);

  const onEnter = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      reduceMotion
    ) {
      return;
    }
    event.preventDefault();
    if (enteringLock.current) return;
    enteringLock.current = true;
    setEntering(true);
  };

  useEffect(() => {
    if (!entering) return;
    lenis?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      lenis?.start();
    };
  }, [entering, lenis]);

  useEffect(() => {
    if (!lenis || reduceMotion || veilGone) return;
    lenis.stop();
    return () => {
      lenis.start();
    };
  }, [lenis, reduceMotion, veilGone]);

  useEffect(() => {
    const update = () => {
      frameRef.current = null;
      const max = Math.min(window.innerHeight * 0.85, 800);
      const progress = Math.min(Math.max(window.scrollY / max, 0), 1);

      if (overlayRef.current) {
        overlayRef.current.style.opacity = String(0.38 - progress * 0.28);
      }

      if (reduceMotion) {
        scrollTilt.set(0);
        scrollFade.set(1);
        scrollScale.set(1);
        return;
      }

      scrollTilt.set(progress * 35);
      scrollFade.set(1 - progress * 0.28);
      scrollScale.set(1 - progress * 0.06);
    };

    const onScroll = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const unsubscribe = lenis?.on("scroll", onScroll);

    return () => {
      unsubscribe?.();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [reduceMotion, lenis, scrollFade, scrollScale, scrollTilt]);

  return (
    <section className="relative h-[165vh]">
      {!veilGone && !reduceMotion ? (
        <div
          className={`hero-intro-veil fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 ${
            veilFading ? "hero-intro-veil-out" : ""
          }`}
          role="status"
          aria-live="polite"
          aria-label="Loading"
        >
          <IntroGauge />
        </div>
      ) : null}

      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#12110f]">
        <HeroStage
          src={featured.image}
          alt={featured.title}
          play={reduceMotion || veilFading || veilGone}
          reduceMotion={reduceMotion}
          scrollTilt={scrollTilt}
          scrollFade={scrollFade}
          scrollScale={scrollScale}
        />

        {/* Scroll readability wash */}
        <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(18,17,15)] via-[rgb(18,17,15)]/30 to-transparent will-change-[opacity]"
          style={{ opacity: 0.38 }}
          aria-hidden
        />

        <div className="relative z-10 flex h-full flex-col justify-end pb-16 pt-28 md:pb-20">
          <motion.div
            className="page-gutter motion-reveal"
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion || veilFading ? "show" : "hidden"}
            variants={staggerContainer}
          >
            <motion.p
              variants={staggerItem}
              className="font-display text-[clamp(3.25rem,12vw,9rem)] font-normal leading-[0.9] tracking-[-0.01em] text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]"
            >
              {brand.name}
            </motion.p>

            <motion.h1
              variants={staggerItem}
              className="mt-8 max-w-xl font-display text-2xl font-normal leading-snug tracking-[0.01em] text-white/95 md:mt-10 md:text-3xl"
            >
              {brand.tagline}
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="mt-5 max-w-md text-sm leading-relaxed text-white/80 md:text-[0.95rem] md:leading-[1.65]"
            >
              {brand.description}
            </motion.p>
            <motion.div variants={staggerItem} className="mt-5 pt-2">
              <CtaLink href="/gallery" onClick={onEnter}>
                {brand.cta}
              </CtaLink>
            </motion.div>
          </motion.div>
        </div>
      </div>
      {entering ? (
        <EntranceTransition
          featured={featured}
          hall={hall}
          onComplete={finishEntrance}
        />
      ) : null}
    </section>
  );
}

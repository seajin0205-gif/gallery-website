"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { brand } from "@/lib/brand";
import { getFeaturedArtwork } from "@/data/artworks";
import { CtaLink } from "@/components/CtaLink";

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
  const overlayRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const [veilGone, setVeilGone] = useState(false);
  const [veilFading, setVeilFading] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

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
    if (!veilGone) return;
    document.body.style.overflow = "";
  }, [veilGone]);

  useEffect(() => {
    const update = () => {
      frameRef.current = null;
      const max = Math.min(window.innerHeight * 0.85, 800);
      const progress = Math.min(Math.max(window.scrollY / max, 0), 1);

      if (overlayRef.current) {
        overlayRef.current.style.opacity = String(0.38 - progress * 0.28);
      }

      if (mediaRef.current && !reduceMotion) {
        const scale = 1.06 - progress * 0.04;
        const translateY = progress * 2.5;
        mediaRef.current.style.transform = `scale(${scale}) translate3d(0, ${translateY}%, 0)`;
      }
    };

    const onScroll = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [reduceMotion]);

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
        {/* Full-bleed painting */}
        <div
          ref={mediaRef}
          className="absolute inset-0 will-change-transform"
          style={{ transform: "scale(1.06)" }}
        >
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Scroll readability wash */}
        <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(18,17,15)] via-[rgb(18,17,15)]/30 to-transparent will-change-[opacity]"
          style={{ opacity: 0.38 }}
          aria-hidden
        />

        <div
          className={`relative z-10 flex h-full flex-col justify-end pb-16 pt-28 md:pb-20 ${
            reduceMotion ? "hero-copy-instant" : "hero-copy-after-intro"
          }`}
        >
          <div className="page-gutter">
            <p className="hero-rise font-display text-[clamp(3.25rem,12vw,9rem)] font-normal leading-[0.9] tracking-[-0.01em] text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]">
              {brand.name}
            </p>

            <div className="mt-8 flex max-w-xl flex-col gap-5 md:mt-10">
              <h1 className="hero-rise hero-rise-delay-1 font-display text-2xl font-normal leading-snug tracking-[0.01em] text-white/95 md:text-3xl">
                {brand.tagline}
              </h1>
              <p className="hero-rise hero-rise-delay-2 max-w-md text-sm leading-relaxed text-white/80 md:text-[0.95rem] md:leading-[1.65]">
                {brand.description}
              </p>
              <div className="hero-rise hero-rise-delay-3 pt-2">
                <CtaLink href="/gallery">{brand.cta}</CtaLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

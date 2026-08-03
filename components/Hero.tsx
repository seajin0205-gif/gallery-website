"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { brand } from "@/lib/brand";
import { getFeaturedArtwork } from "@/data/artworks";
import { CtaLink } from "@/components/CtaLink";

export function Hero() {
  const featured = getFeaturedArtwork();
  const overlayRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const [veilGone, setVeilGone] = useState(false);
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

    // Remove veil node after CSS intro finishes (2s hold + 2.4s fade)
    const doneTimer = window.setTimeout(() => setVeilGone(true), 4600);
    return () => window.clearTimeout(doneTimer);
  }, []);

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
            priority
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

        {/* CSS-driven intro: 2s dark, then soft fade to light (no hard edge) */}
        {!veilGone && !reduceMotion ? (
          <div
            className="hero-intro-veil pointer-events-none absolute inset-0 z-[5]"
            aria-hidden
          />
        ) : null}

        <div
          className={`relative z-10 flex h-full flex-col justify-end px-6 pb-16 pt-28 md:px-10 md:pb-20 ${
            reduceMotion ? "hero-copy-instant" : "hero-copy-after-intro"
          }`}
        >
          <div className="mx-auto w-full max-w-[1600px]">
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

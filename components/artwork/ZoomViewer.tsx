"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { artworkTexture, type Artwork } from "@/data/artworks";
import { Kicker } from "@/components/Kicker";

type ZoomViewerProps = {
  work: Artwork;
};

const ZOOM_SCALE = 2.75;

export function ZoomViewer({ work }: ZoomViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const originRef = useRef({ x: 50, y: 50 });
  const frameRef = useRef<number | null>(null);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const applyOrigin = useCallback((x: number, y: number) => {
    originRef.current = { x, y };

    if (mediaRef.current) {
      mediaRef.current.style.transformOrigin = `${x}% ${y}%`;
    }
    if (lensRef.current) {
      lensRef.current.style.left = `${x}%`;
      lensRef.current.style.top = `${y}%`;
    }
  }, []);

  const queueOrigin = useCallback(
    (clientX: number, clientY: number, immediate = false) => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = Math.min(
        Math.max(((clientX - rect.left) / rect.width) * 100, 0),
        100,
      );
      const y = Math.min(
        Math.max(((clientY - rect.top) / rect.height) * 100, 0),
        100,
      );

      if (immediate) {
        if (frameRef.current !== null) {
          window.cancelAnimationFrame(frameRef.current);
          frameRef.current = null;
        }
        pendingRef.current = null;
        applyOrigin(x, y);
        return;
      }

      pendingRef.current = { x, y };

      if (frameRef.current !== null) return;

      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        const next = pendingRef.current;
        if (!next) return;
        pendingRef.current = null;
        applyOrigin(next.x, next.y);
      });
    },
    [applyOrigin],
  );

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <figure className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <Kicker>Texture viewer</Kicker>
        <p className="text-[11px] tracking-[0.12em] uppercase text-muted/80">
          {zoomed ? "Inspecting matière" : "Impasto · surface"}
        </p>
      </div>

      {/* White-cube stage */}
      <div
        className="relative px-4 py-8 md:px-10 md:py-12"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, #ffffff 0%, #f7f7f5 58%, #f0f0ee 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-x-[8%] top-[14%] h-px bg-ink/[0.04]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-[8%] bottom-[18%] h-px bg-ink/[0.035]"
          aria-hidden
        />

        <div
          ref={containerRef}
          className={`relative mx-auto w-full max-w-3xl overflow-hidden bg-white shadow-[0_28px_64px_rgba(28,27,25,0.1)] outline-none ring-1 ring-ink/[0.06] focus-visible:ring-2 focus-visible:ring-accent ${
            zoomed ? "cursor-none" : "cursor-zoom-in"
          }`}
          style={{
            aspectRatio: `${work.imageWidth} / ${work.imageHeight}`,
          }}
          onClick={(e) => {
            queueOrigin(e.clientX, e.clientY, true);
            setZoomed((v) => !v);
          }}
          onMouseMove={(e) => {
            if (!zoomed) return;
            queueOrigin(e.clientX, e.clientY);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setZoomed((v) => !v);
            }
          }}
          role="button"
          tabIndex={0}
          aria-pressed={zoomed}
          aria-label={
            zoomed ? "Exit texture zoom" : "Zoom into surface texture"
          }
        >
          <div
            ref={mediaRef}
            className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
            style={{
              transform: zoomed ? `scale(${ZOOM_SCALE})` : "scale(1)",
              transformOrigin: `${originRef.current.x}% ${originRef.current.y}%`,
            }}
          >
            <Image
              src={artworkTexture(work)}
              alt={`${work.title} surface detail`}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-contain"
              loading="eager"
            />
          </div>

          {zoomed && (
            <div
              ref={lensRef}
              className="pointer-events-none absolute size-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 shadow-[0_0_0_1px_rgba(28,27,25,0.15)] will-change-[left,top] md:size-36"
              style={{
                left: `${originRef.current.x}%`,
                top: `${originRef.current.y}%`,
                background:
                  "radial-gradient(circle, transparent 55%, rgba(18,17,15,0.08) 100%)",
              }}
              aria-hidden
            />
          )}
        </div>
      </div>

      <figcaption className="text-xs leading-relaxed tracking-[0.04em] text-muted">
        {zoomed
          ? "Move across the surface to read brush and knife — click to return."
          : "Click any point to magnify texture. Built for close looking at impasto and matière."}
      </figcaption>
    </figure>
  );
}

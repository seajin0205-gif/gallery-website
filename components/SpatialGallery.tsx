"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  type Artwork,
  type ArtworkCategory,
  artworks,
  filterLabels,
  formatDimensions,
} from "@/data/artworks";

type FilterKey = ArtworkCategory | "all";

const FILTER_EASE = [0.22, 1, 0.36, 1] as const;
const FILTER_DURATION = 0.5;

function ScaleMarker({ work }: { work: Artwork }) {
  return (
    <div className="pointer-events-none absolute bottom-2 right-2 flex items-end gap-2 text-[10px] tracking-[0.12em] text-ink/70 md:bottom-3 md:right-3">
      <span className="border border-ink/25 bg-bg-bright/80 px-1.5 py-1 backdrop-blur-sm">
        {formatDimensions(work)}
      </span>
    </div>
  );
}

/** Remap physical width into a readable display range (keeps relative scale). */
const DISPLAY_MIN_PCT = 55;

/** Curated display widths — Ember largest, then Violet, then Verdant. */
const DISPLAY_WIDTH_PCT: Partial<Record<string, number>> = {
  "ember-field": 100,
  "violet-impasto": 84,
  "verdant-interval": 82,
};

function displayWidthPct(
  work: Artwork,
  minWidthCm: number,
  maxWidthCm: number,
) {
  const curated = DISPLAY_WIDTH_PCT[work.slug];
  if (curated != null) return curated;

  if (maxWidthCm <= minWidthCm) return 100;
  const t = (work.widthCm - minWidthCm) / (maxWidthCm - minWidthCm);
  return DISPLAY_MIN_PCT + t * (100 - DISPLAY_MIN_PCT);
}

function WallPiece({
  work,
  index,
  minWidthCm,
  maxWidthCm,
}: {
  work: Artwork;
  index: number;
  minWidthCm: number;
  maxWidthCm: number;
}) {
  const widthPct = displayWidthPct(work, minWidthCm, maxWidthCm);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const loaded = loadedSrc === work.image;

  return (
    <Link
      href={`/artwork/${work.slug}`}
      className="group relative flex cursor-pointer flex-col outline-none focus-visible:ring-2 focus-visible:ring-accent"
      draggable={false}
    >
      <div className="flex min-h-[12rem] flex-1 items-end justify-center sm:min-h-[14rem] lg:min-h-[16rem]">
        <div
          className="exhibition-panel relative overflow-hidden transition-shadow duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:shadow-[0_10px_28px_rgba(28,27,25,0.06)] motion-reduce:transition-none motion-reduce:group-hover:shadow-none"
          style={{
            width: `${widthPct}%`,
            aspectRatio: `${work.imageWidth} / ${work.imageHeight}`,
          }}
        >
          <div
            className={`artwork-skeleton absolute inset-0 transition-opacity duration-300 ease-out ${
              loaded ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
            aria-hidden
          />
          <Image
            src={work.image}
            alt={work.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`pointer-events-none object-contain transition-[transform,opacity,filter] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 exhibition-grade ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            priority={index < 3}
            draggable={false}
            onLoad={() => setLoadedSrc(work.image)}
          />
          {loaded ? <ScaleMarker work={work} /> : null}
        </div>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p className="font-display text-lg font-medium tracking-wide text-ink transition-colors duration-[350ms] group-hover:text-[#12110f] md:text-xl">
          {work.title}
        </p>
        <p className="shrink-0 text-[11px] tracking-[0.14em] text-muted/80">
          {work.year}
        </p>
      </div>
      <p className="mt-1.5 text-[11px] tracking-[0.12em] text-muted/75">
        {work.medium}
      </p>
    </Link>
  );
}

const artworkWidths = artworks.map((work) => work.widthCm);
const minWidthCm = Math.min(...artworkWidths);
const maxWidthCm = Math.max(...artworkWidths);

export function SpatialGallery() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = Boolean(prefersReducedMotion);

  const visible = useMemo(() => {
    const list =
      filter === "all"
        ? artworks
        : filter === "chronological"
          ? [...artworks].sort((a, b) => b.year - a.year)
          : artworks.filter((work) => work.category.includes(filter));
    return list;
  }, [filter]);

  const filters: FilterKey[] = [
    "all",
    "curated",
    "large-canvas",
    "architectural",
    "chronological",
  ];

  return (
    <div className="min-h-[100svh] bg-bg-bright">
      <div className="border-b border-ink/10 px-6 pb-6 pt-28 md:px-10">
        <div className="mx-auto max-w-[1600px]">
          <p className="text-xs tracking-[0.2em] uppercase text-muted">
            Spatial Gallery
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-wide text-ink md:text-6xl">
            On the wall
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted md:text-base">
            Works arranged in rows of three — each piece sized to its real
            dimensions so scale reads at a glance.
          </p>

          <div
            className="mt-8 flex flex-wrap gap-x-6 gap-y-3"
            role="tablist"
            aria-label="Gallery filters"
          >
            {filters.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(key)}
                  className={`border-b pb-1 text-xs tracking-[0.16em] uppercase transition-colors ${
                    active
                      ? "border-ink text-ink"
                      : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {filterLabels[key]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className="relative px-6 py-12 md:px-10 md:py-16"
        style={{
          background:
            "linear-gradient(180deg, #f7f5f1 0%, #f3f1ec 45%, #eeebe5 100%)",
        }}
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-end gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          {reduceMotion ? (
            visible.map((work, index) => (
              <WallPiece
                key={work.slug}
                work={work}
                index={index}
                minWidthCm={minWidthCm}
                maxWidthCm={maxWidthCm}
              />
            ))
          ) : (
            <AnimatePresence mode="popLayout">
              {visible.map((work, index) => (
                <motion.div
                  key={work.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: FILTER_DURATION,
                    ease: FILTER_EASE,
                    layout: {
                      duration: FILTER_DURATION,
                      ease: FILTER_EASE,
                    },
                  }}
                >
                  <WallPiece
                    work={work}
                    index={index}
                    minWidthCm={minWidthCm}
                    maxWidthCm={maxWidthCm}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}

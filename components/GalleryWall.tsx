"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  type Artwork,
  artworks,
  filterKeys,
  filterLabels,
  formatDimensions,
} from "@/data/artworks";
import { TextTabs } from "@/components/TextTabs";
import { Kicker } from "@/components/Kicker";
import { TiltCard } from "@/components/motion/TiltCard";
import { staggerContainer, staggerItem } from "@/components/motion/Reveal";

type FilterKey = (typeof filterKeys)[number];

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

/** Curated display widths — Ember largest; Bronze modest so it sits above its title. */
const DISPLAY_WIDTH_PCT: Partial<Record<string, number>> = {
  "ember-field": 100,
  "violet-impasto": 84,
  "verdant-interval": 82,
  "bronze-ascent": 68,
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
      data-cursor="view"
      className="group relative flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-accent"
      draggable={false}
    >
      <div className="flex min-h-[12rem] flex-1 items-end justify-center sm:min-h-[14rem] lg:min-h-[16rem]">
        <TiltCard
          className="relative"
          style={{
            width: `${widthPct}%`,
            aspectRatio: `${work.imageWidth} / ${work.imageHeight}`,
          }}
        >
        <div className="exhibition-panel relative h-full w-full overflow-hidden transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:shadow-[0_16px_36px_rgba(28,27,25,0.1)] motion-reduce:transition-none motion-reduce:group-hover:shadow-none">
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
            className={`pointer-events-none object-contain transition-[transform,opacity] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100 exhibition-grade ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            loading={index < 3 ? "eager" : undefined}
            fetchPriority={index === 0 ? "high" : undefined}
            draggable={false}
            onLoad={() => setLoadedSrc(work.image)}
          />
          {loaded ? <ScaleMarker work={work} /> : null}
        </div>
        </TiltCard>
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

export function GalleryWall() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = Boolean(prefersReducedMotion);

  const visible = useMemo(() => {
    if (filter === "all") return artworks;
    if (filter === "chronological") {
      return [...artworks].sort((a, b) => b.year - a.year);
    }
    return artworks.filter((work) => work.category.includes(filter));
  }, [filter]);

  return (
    <div className="min-h-[100svh] bg-bg-bright">
      <div className="page-gutter border-b border-ink/10 pb-6 pt-28">
        <motion.div
          className="motion-reveal"
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem}>
            <Kicker>Spatial Gallery</Kicker>
          </motion.div>
          <motion.h1
            variants={staggerItem}
            className="mt-3 font-display text-4xl font-medium tracking-wide text-ink md:text-6xl"
          >
            On the wall
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="mt-3 max-w-lg text-sm leading-relaxed text-muted md:text-base"
          >
            Works arranged in rows of three — each piece sized to its real
            dimensions so scale reads at a glance.
          </motion.p>
        </motion.div>

        <div className="mt-8">
          <TextTabs
            ariaLabel="Gallery filters"
            value={filter}
            onChange={setFilter}
            options={filterKeys.map((key) => ({
              id: key,
              label: filterLabels[key],
            }))}
          />
        </div>
      </div>

      <div className="page-gutter relative bg-white py-12 md:py-16">
        <div className="grid grid-cols-1 items-end gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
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

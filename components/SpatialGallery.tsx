"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  type Artwork,
  type ArtworkCategory,
  artworks,
  filterLabels,
  formatDimensions,
} from "@/data/artworks";

type FilterKey = ArtworkCategory | "all";

function ScaleMarker({ work }: { work: Artwork }) {
  return (
    <div className="pointer-events-none absolute bottom-2 right-2 flex items-end gap-2 text-[10px] tracking-[0.12em] text-ink/70 md:bottom-3 md:right-3">
      <span className="border border-ink/25 bg-bg-bright/80 px-1.5 py-1 backdrop-blur-sm">
        {formatDimensions(work)}
      </span>
    </div>
  );
}

function WallPiece({ work, index }: { work: Artwork; index: number }) {
  return (
    <Link
      href={`/artwork/${work.slug}`}
      className="group relative outline-none transition-opacity hover:opacity-95 focus-visible:ring-2 focus-visible:ring-accent"
      draggable={false}
    >
      <div className="relative bg-[#f7f6f2]">
        <Image
          src={work.image}
          alt={work.title}
          width={work.imageWidth}
          height={work.imageHeight}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="pointer-events-none h-auto w-full object-contain"
          priority={index < 3}
          draggable={false}
        />
        <ScaleMarker work={work} />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3 opacity-80 transition-opacity group-hover:opacity-100">
        <p className="font-display text-lg tracking-wide text-ink md:text-xl">
          {work.title}
        </p>
        <p className="shrink-0 text-xs tracking-[0.14em] text-muted">
          {work.year}
        </p>
      </div>
      <p className="mt-1 text-[11px] tracking-[0.12em] uppercase text-muted">
        {work.kind}
      </p>
    </Link>
  );
}

export function SpatialGallery() {
  const [filter, setFilter] = useState<FilterKey>("all");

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
            Works arranged in rows of three — filter by curatorial lens, read
            scale at the corner of each piece.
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
            "linear-gradient(180deg, #f7f6f2 0%, #efeee8 45%, #e6e4dd 100%)",
        }}
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          {visible.map((work, index) => (
            <WallPiece key={work.slug} work={work} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

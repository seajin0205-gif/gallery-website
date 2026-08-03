import Image from "next/image";
import type { Artwork } from "@/data/artworks";
import { formatDimensions } from "@/data/artworks";

/** ~170 cm adult reference for wall scale */
const HUMAN_CM = 170;

type ScalePreviewProps = {
  work: Artwork;
};

export function ScalePreview({ work }: ScalePreviewProps) {
  const maxSide = Math.max(work.heightCm, HUMAN_CM);
  const artHeightPct = (work.heightCm / maxSide) * 100;
  const humanHeightPct = (HUMAN_CM / maxSide) * 100;
  const physicalAspect = work.widthCm / work.heightCm;

  return (
    <section className="overflow-hidden border border-ink/10 bg-[#fafaf8]">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 px-6 py-4 md:px-8">
        <p className="text-xs tracking-[0.18em] uppercase text-muted">
          Virtual wall preview
        </p>
        <p className="text-[11px] tracking-[0.12em] uppercase text-muted/80">
          Human scale · {HUMAN_CM} cm
        </p>
      </div>

      <div
        className="relative flex h-64 items-end justify-center gap-8 px-6 pb-12 pt-8 md:h-80 md:gap-12 md:px-12 md:pb-14"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #f7f6f2 62%, #eceae4 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-10 h-px bg-ink/[0.08] md:bottom-12"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#e4e2db]/80 to-transparent md:h-12"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(28,27,25,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,27,25,0.035) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "linear-gradient(180deg, black 0%, black 70%, transparent 100%)",
          }}
          aria-hidden
        />

        <div className="relative z-[1] flex h-full items-end">
          <div
            className="relative bg-white shadow-[0_16px_36px_rgba(28,27,25,0.12)] ring-1 ring-ink/[0.06]"
            style={{
              height: `${artHeightPct}%`,
              aspectRatio: `${physicalAspect}`,
              maxWidth: "min(52vw, 280px)",
            }}
          >
            <Image
              src={work.image}
              alt=""
              fill
              sizes="280px"
              className="object-contain"
            />
            <span className="absolute top-full left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-[0.12em] text-muted">
              {work.heightCm} cm
            </span>
          </div>
        </div>

        <div
          className="relative z-[1] flex flex-col items-center justify-end"
          style={{ height: `${humanHeightPct}%` }}
          aria-hidden
        >
          <svg
            viewBox="0 0 48 120"
            className="h-full w-auto text-ink/20"
            fill="currentColor"
          >
            <circle cx="24" cy="12" r="8" />
            <path d="M24 22c-9 0-15 7-15 18v24h7v42h5l2.5-28L26 106h5V64h7V40c0-11-6-18-14-18z" />
          </svg>
          <span className="absolute top-full left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-[0.12em] text-muted">
            Visitor
          </span>
        </div>
      </div>

      <p className="border-t border-ink/10 px-6 py-4 text-sm leading-relaxed text-muted md:px-8">
        {work.title} at {formatDimensions(work)}, shown beside a standing
        visitor so scale reads at a glance — as on the gallery wall.
      </p>
    </section>
  );
}

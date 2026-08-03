import type { Artwork } from "@/data/artworks";
import { formatDimensions } from "@/data/artworks";

const HUMAN_CM = 170;

type VirtualWallSceneProps = {
  work: Artwork;
};

/**
 * Pre-composited museum photo (visitor + canvas baked into one image).
 * Placed directly under the exhibition catalog — no CSS overlay.
 */
export function VirtualWallScene({ work }: VirtualWallSceneProps) {
  const src = `/virtual-wall/${work.slug}.png?v=7`;

  const isSculpture = work.kind === "sculpture";

  return (
    <section
      id="virtual-wall"
      className="border-t border-ink/10 bg-[#f7f6f2]"
    >
      <div className="mx-auto max-w-[1600px] px-6 pt-12 md:px-10 md:pt-16">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-xs tracking-[0.2em] uppercase text-muted">
            Virtual wall preview
          </p>
          <p className="text-[11px] tracking-[0.12em] uppercase text-muted/80">
            {formatDimensions(work)} · visitor {HUMAN_CM} cm
          </p>
        </div>
        <h2 className="mt-3 font-display text-2xl font-medium tracking-wide text-ink md:text-3xl">
          {isSculpture ? "In the room" : "On the wall"}
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          {isSculpture
            ? "Soft museum light — a visitor standing beside the work on its pedestal, so scale reads at a glance."
            : "Soft natural gallery light — a visitor in a black turtleneck before the work, hung at monumental scale."}
        </p>
      </div>

      <div className="mx-auto mt-8 w-full max-w-[1600px] bg-[#e8e6e1] md:mt-10">
        {/* Single baked image — always visible */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={
            isSculpture
              ? `${work.title} on a pedestal beside a visitor`
              : `${work.title} on the gallery wall beside a visitor`
          }
          width={1475}
          height={983}
          className="block h-auto w-full"
          decoding="async"
          loading="eager"
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-6 pb-16 pt-6 md:px-10 md:pb-24">
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          {isSculpture
            ? `${work.title} — placed beside the body, so presence and height read before the label.`
            : `${work.title} — hung larger than the body beside it, so presence reads before the label.`}
        </p>
      </div>
    </section>
  );
}

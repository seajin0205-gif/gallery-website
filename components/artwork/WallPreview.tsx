import type { Artwork } from "@/data/artworks";
import { formatDimensions } from "@/data/artworks";
import { ArtworkSection } from "@/components/ArtworkSection";

const VISITOR_HEIGHT_CM = 170;

type WallPreviewProps = {
  work: Artwork;
};

/**
 * Pre-composited museum photo (visitor + work baked into one image).
 */
export function WallPreview({ work }: WallPreviewProps) {
  const isSculpture = work.kind === "sculpture";

  return (
    <ArtworkSection
      id="virtual-wall"
      kicker="Virtual wall preview"
      meta={`${formatDimensions(work)} · visitor ${VISITOR_HEIGHT_CM} cm`}
      title={isSculpture ? "In the room" : "On the wall"}
      description={
        isSculpture
          ? "Soft museum light — a visitor standing beside the work on its pedestal, so scale reads at a glance."
          : "Soft natural gallery light — a visitor in a black turtleneck before the work, hung at monumental scale."
      }
      footer={
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          {isSculpture
            ? `${work.title} — placed beside the body, so presence and height read before the label.`
            : `${work.title} — hung larger than the body beside it, so presence reads before the label.`}
        </p>
      }
    >
      <div className="bg-[#f0f0ee]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/virtual-wall/${work.slug}.png`}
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
    </ArtworkSection>
  );
}

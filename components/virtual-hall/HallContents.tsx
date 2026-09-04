"use client";

import { ContactShadows, Environment } from "@react-three/drei";
import { Suspense } from "react";
import { silenceR3FClockDeprecation } from "@/lib/three-compat";
import { artworksBySlug } from "@/data/artworks";
import { ArtworkMesh } from "./ArtworkMesh";
import { HallLights } from "./HallLights";
import { Room } from "./Room";
import { PLACEMENTS, ROOM, type HallPlacement, type LightMode } from "./types";

silenceR3FClockDeprecation();

export type HallArtworkOverride = {
  position: [number, number, number];
  scaleMultiplier?: number;
};

type HallContentsProps = {
  mode?: LightMode;
  spotIntensity?: number;
  currentSlug?: string;
  selectedSlug?: string | null;
  onSelect?: (slug: string) => void;
  overridePlacement?: (placement: HallPlacement) => HallArtworkOverride | null;
};

export function HallContents({
  mode = "day",
  spotIntensity = 1.05,
  currentSlug,
  selectedSlug = null,
  onSelect,
  overridePlacement,
}: HallContentsProps) {
  const handleSelect = onSelect ?? (() => {});

  return (
    <>
      <HallLights mode={mode} spotIntensity={spotIntensity} />
      <Room />
      <ContactShadows
        frames={1}
        position={[0, 0.015, 0]}
        opacity={0.38}
        scale={Math.max(ROOM.width, ROOM.depth) + 4}
        blur={2.6}
        far={9}
        resolution={512}
        color="#2a2620"
      />
      <Suspense fallback={null}>
        {PLACEMENTS.map((placement) => {
          const work = artworksBySlug.get(placement.slug);
          if (!work) return null;
          const override = overridePlacement?.(placement);
          return (
            <ArtworkMesh
              key={placement.slug}
              work={work}
              position={override?.position ?? placement.position}
              rotationY={placement.rotationY}
              isCurrent={placement.slug === currentSlug}
              isSelected={placement.slug === selectedSlug}
              onSelect={handleSelect}
              scaleMultiplier={override?.scaleMultiplier}
            />
          );
        })}
      </Suspense>
      <Suspense fallback={null}>
        <Environment preset="apartment" environmentIntensity={0.28} />
      </Suspense>
    </>
  );
}

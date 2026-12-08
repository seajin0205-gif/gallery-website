import type { ArtworkSlug } from "@/data/artworks";

export type LightMode = "day" | "night" | "spotlight";

export type HallPlacement = {
  slug: ArtworkSlug;
  /** World position of artwork center */
  position: [number, number, number];
  /** Yaw in radians — 0 faces +Z */
  rotationY: number;
};

/** Room extents in meters (1 unit = 1 m) */
export const ROOM = {
  width: 12,
  depth: 18,
  height: 4.2,
  wallInset: 0.08,
} as const;

export const EYE_HEIGHT = 1.62;
export const WALK_SPEED = 3.2;
export const PLAYER_RADIUS = 0.35;

type PlacementPose = Omit<HallPlacement, "slug">;

/** Every catalog slug must have a pose. Insertion order is the hall order. */
function definePlacements(
  poses: Record<ArtworkSlug, PlacementPose>,
): HallPlacement[] {
  return (Object.entries(poses) as [ArtworkSlug, PlacementPose][]).map(
    ([slug, pose]) => ({ slug, ...pose }),
  );
}

export const PLACEMENTS: HallPlacement[] = definePlacements({
  "ember-field": {
    position: [-ROOM.width / 2 + 0.06, 1.7, -5.6],
    rotationY: Math.PI / 2,
  },
  "verdant-interval": {
    position: [-ROOM.width / 2 + 0.06, 1.5, 6.8],
    rotationY: Math.PI / 2,
  },
  // Right wall (+X)
  "violet-impasto": {
    position: [ROOM.width / 2 - 0.06, 1.65, -4.8],
    rotationY: -Math.PI / 2,
  },
  "gold-arc": {
    position: [ROOM.width / 2 - 0.06, 1.45, 6.4],
    rotationY: -Math.PI / 2,
  },
  // Bronze left of painting / nearer camera; silver on the right
  "bronze-ascent": {
    position: [-1.35, 0, 3.35],
    rotationY: 1.05,
  },
  "silver-aperture": {
    position: [1.85, 0, 0.15],
    rotationY: 0.9,
  },
});

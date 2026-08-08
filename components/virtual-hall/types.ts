export type LightMode = "day" | "night" | "spotlight";

export type HallPlacement = {
  slug: string;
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

/** Wall / pedestal placements for all six works */
export const PLACEMENTS: HallPlacement[] = [
  {
    slug: "ember-field",
    position: [-ROOM.width / 2 + 0.06, 1.7, -5.6],
    rotationY: Math.PI / 2,
  },
  {
    slug: "verdant-interval",
    position: [-ROOM.width / 2 + 0.06, 1.5, 6.8],
    rotationY: Math.PI / 2,
  },
  // Right wall (+X)
  {
    slug: "violet-impasto",
    position: [ROOM.width / 2 - 0.06, 1.65, -4.8],
    rotationY: -Math.PI / 2,
  },
  {
    slug: "gold-arc",
    position: [ROOM.width / 2 - 0.06, 1.45, 6.4],
    rotationY: -Math.PI / 2,
  },
  // Bronze left of painting / nearer camera; silver on the right
  {
    slug: "bronze-ascent",
    position: [-1.35, 0, 3.35],
    rotationY: 1.05,
  },
  {
    slug: "silver-aperture",
    position: [1.85, 0, 0.15],
    rotationY: 0.9,
  },
];

import { ROOM } from "./types";

/** SVG units: 1m = 20 units. Room 12 × 18 → 240 × 360 */
export const SCALE = 20;
export const PAD = 48;
export const PAD_BOTTOM = 64;
export const WALL = 5;
export const W = ROOM.width * SCALE;
export const D = ROOM.depth * SCALE;
export const VIEW_W = W + PAD * 2;
export const VIEW_D = D + PAD + PAD_BOTTOM;

export function toPlan(x: number, z: number) {
  // World: x ∈ [-w/2,w/2], z ∈ [-d/2,d/2]
  // SVG: origin top-left of room, +x right, +z down (north at top)
  const px = PAD + (x + ROOM.width / 2) * SCALE;
  const py = PAD + (z + ROOM.depth / 2) * SCALE;
  return { px, py };
}

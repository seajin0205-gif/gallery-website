import sharp from "sharp";
import { existsSync } from "fs";

/**
 * Remove any white mat around the hung work, then place ONLY
 * public/verdant.png (full-bleed original) at an ember-like height.
 */
const SCENE = "public/virtual-wall/verdant-interval-sides-bak.png";
const ART = "public/verdant.png";
const OUT = "public/virtual-wall/verdant-interval.png";

if (!existsSync(SCENE) || !existsSync(ART)) throw new Error("missing assets");

const { data, info } = await sharp(SCENE)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels } = info;
const out = Buffer.from(data);

function get(x, y) {
  const i =
    (Math.max(0, Math.min(H - 1, y | 0)) * W +
      Math.max(0, Math.min(W - 1, x | 0))) *
    channels;
  return [data[i], data[i + 1], data[i + 2]];
}
function set(x, y, r, g, b) {
  const i = (y * W + x) * channels;
  out[i] = r;
  out[i + 1] = g;
  out[i + 2] = b;
}

// Colorful paint bounds
let cL = W,
  cR = 0,
  cT = H,
  cB = 0;
for (let y = Math.floor(H * 0.1); y < Math.floor(H * 0.85); y++) {
  for (let x = Math.floor(W * 0.28); x < W; x++) {
    const [r, g, b] = get(x, y);
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    if (chroma > 28 && luma > 40 && luma < 245) {
      if (x < cL) cL = x;
      if (x > cR) cR = x;
      if (y < cT) cT = y;
      if (y > cB) cB = y;
    }
  }
}

// Expand to include white mat: walk outward while near-white / low-chroma
function isMat(x, y) {
  const [r, g, b] = get(x, y);
  const luma = 0.299 * r + 0.587 * g + 0.114 * b;
  const chroma = Math.max(r, g, b) - Math.min(r, g, b);
  return luma > 200 && chroma < 25;
}
let mL = cL,
  mR = cR,
  mT = cT,
  mB = cB;
for (let i = 0; i < 40; i++) {
  let moved = false;
  // left
  let hit = 0,
    n = 0;
  for (let y = cT; y <= cB; y += 3) {
    n++;
    if (isMat(mL - 1, y)) hit++;
  }
  if (mL > 10 && hit / n > 0.35) {
    mL--;
    moved = true;
  }
  hit = 0;
  n = 0;
  for (let y = cT; y <= cB; y += 3) {
    n++;
    if (isMat(mR + 1, y)) hit++;
  }
  if (mR < W - 10 && hit / n > 0.35) {
    mR++;
    moved = true;
  }
  hit = 0;
  n = 0;
  for (let x = cL; x <= cR; x += 3) {
    n++;
    if (isMat(x, mT - 1)) hit++;
  }
  if (mT > 10 && hit / n > 0.35) {
    mT--;
    moved = true;
  }
  hit = 0;
  n = 0;
  for (let x = cL; x <= cR; x += 3) {
    n++;
    if (isMat(x, mB + 1)) hit++;
  }
  if (mB < H - 10 && hit / n > 0.35) {
    mB++;
    moved = true;
  }
  if (!moved) break;
}

let floorY = Math.floor(H * 0.84);
for (let y = H - 40; y > Math.floor(H * 0.55); y--) {
  let dark = 0;
  for (let x = Math.floor(W * 0.45); x < Math.floor(W * 0.9); x += 2) {
    if (0.299 * get(x, y)[0] + 0.587 * get(x, y)[1] + 0.114 * get(x, y)[2] < 90)
      dark++;
  }
  if (dark > 18) {
    floorY = y;
    break;
  }
}

const artMeta = await sharp(ART).metadata();
const aspect = artMeta.width / artMeta.height;
const artH = cB - cT + 1;
const artW = Math.round(artH * aspect);
const left = cL;
const targetGap = Math.round(H * 0.11);
const top = floorY - targetGap - artH;

console.log({
  color: { cL, cR, cT, cB },
  mat: { mL, mR, mT, mB },
  place: { left, top, artW, artH },
});

// Fill mat+paint rect with wall from left of zone (person–canvas gap)
const sampleX = Math.max(20, mL - 60);
for (let y = Math.max(0, Math.min(mT, top) - 12); y <= Math.min(H - 1, Math.max(mB, top + artH) + 16); y++) {
  const [wr, wg, wb] = get(sampleX, y);
  for (let x = Math.max(0, Math.min(mL, left) - 8); x <= Math.min(W - 1, Math.max(mR, left + artW) + 8); x++) {
    const j = ((x * 17 + y * 11) % 3) - 1;
    set(
      x,
      y,
      Math.max(0, Math.min(255, wr + j)),
      Math.max(0, Math.min(255, wg + j)),
      Math.max(0, Math.min(255, wb + j)),
    );
  }
}

const blank = await sharp(out, {
  raw: { width: W, height: H, channels },
}).png().toBuffer();

const painting = await sharp(ART)
  .resize(artW, artH, { fit: "fill", kernel: sharp.kernel.lanczos3 })
  .png()
  .toBuffer();

await sharp(blank)
  .composite([{ input: painting, left, top: Math.max(4, top) }])
  .png()
  .toFile(OUT);

console.log("wrote", OUT);

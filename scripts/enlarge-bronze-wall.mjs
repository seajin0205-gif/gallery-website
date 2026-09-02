import sharp from "sharp";
import { copyFileSync, existsSync } from "fs";

/**
 * Enlarge Bronze Ascent in virtual-wall scene.
 * Clears silver-aperture room, places monumental bronze + plinth.
 */
const SILVER = "public/virtual-wall/silver-aperture.png";
const BACKUP = "public/virtual-wall/bronze-ascent-prev.png";
const ISOLATED = "public/bronze-sculpture-isolated.png";
const OUT = "public/virtual-wall/bronze-ascent.png";

if (!existsSync(BACKUP)) {
  copyFileSync(OUT, BACKUP);
}

const { data, info } = await sharp(SILVER)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels } = info;
const out = Buffer.from(data);

function get(buf, x, y) {
  const xx = Math.max(0, Math.min(W - 1, x | 0));
  const yy = Math.max(0, Math.min(H - 1, y | 0));
  const i = (yy * W + xx) * channels;
  return [buf[i], buf[i + 1], buf[i + 2]];
}

function set(x, y, r, g, b) {
  const i = (y * W + x) * channels;
  out[i] = r;
  out[i + 1] = g;
  out[i + 2] = b;
}

const wallRef = get(data, Math.floor(W * 0.45), Math.floor(H * 0.15));
const clearLeft = Math.floor(W * 0.46);

for (let y = 0; y < H; y++) {
  const onFloor = y > H * 0.7;
  for (let x = clearLeft; x < W; x++) {
    const [r0, g0, b0] = get(data, x, y);
    const luma = 0.299 * r0 + 0.587 * g0 + 0.114 * b0;
    const chroma = Math.max(r0, g0, b0) - Math.min(r0, g0, b0);
    const d =
      Math.abs(r0 - wallRef[0]) +
      Math.abs(g0 - wallRef[1]) +
      Math.abs(b0 - wallRef[2]);
    const isContent = luma < 58 || chroma > 11 || d > 20;
    if (!isContent && !(onFloor && x > W * 0.52 && x < W * 0.92)) continue;
    if (onFloor) {
      const [fr, fg, fb] = get(data, clearLeft - 70, y);
      set(x, y, fr, fg, fb);
    } else {
      const [sr, sg, sb] = get(data, clearLeft - 45 - ((x + y) % 20), y);
      set(
        x,
        y,
        Math.round(sr * 0.8 + wallRef[0] * 0.2),
        Math.round(sg * 0.8 + wallRef[1] * 0.2),
        Math.round(sb * 0.8 + wallRef[2] * 0.2),
      );
    }
  }
}

for (let y = 0; y < Math.floor(H * 0.74); y++) {
  for (let x = clearLeft; x < W; x++) {
    const i = (y * W + x) * channels;
    const r = out[i],
      g = out[i + 1],
      b = out[i + 2];
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    if (luma < 62 || chroma > 12) {
      const [sr, sg, sb] = get(data, clearLeft - 60, y);
      set(x, y, sr, sg, sb);
    }
  }
}

const blank = await sharp(out, {
  raw: { width: W, height: H, channels },
}).png().toBuffer();

const iso = await sharp(ISOLATED).ensureAlpha().raw().toBuffer({
  resolveWithObject: true,
});
const iw = iso.info.width;
const ih = iso.info.height;
const id = iso.data;
let tMinX = iw,
  tMinY = ih,
  tMaxX = 0,
  tMaxY = 0;
for (let y = 0; y < ih; y++) {
  for (let x = 0; x < iw; x++) {
    if (id[(y * iw + x) * 4 + 3] > 16) {
      if (x < tMinX) tMinX = x;
      if (y < tMinY) tMinY = y;
      if (x > tMaxX) tMaxX = x;
      if (y > tMaxY) tMaxY = y;
    }
  }
}
const trimW = tMaxX - tMinX + 1;
const trimH = tMaxY - tMinY + 1;
const trimmed = await sharp(ISOLATED)
  .extract({ left: tMinX, top: tMinY, width: trimW, height: trimH })
  .png()
  .toBuffer();

// Monumental: tip near ceiling, lower plinth, ~32% wider for presence
const topMargin = Math.round(H * 0.015);
const plinthH = Math.round(H * 0.055);
const plinthTop = Math.round(H * 0.84);
const artH = plinthTop - topMargin;
const artW = Math.round(artH * (trimW / trimH) * 1.32);
const plinthW = Math.round(artW * 1.12);
const plinthLeft = Math.round(W * 0.52);
const artLeft = plinthLeft + Math.round((plinthW - artW) / 2);
const artTop = topMargin;

const shadowSvg = `<svg width="${plinthW + 56}" height="${Math.round(plinthH * 0.7)}">
  <ellipse cx="${(plinthW + 56) / 2}" cy="${Math.round(plinthH * 0.32)}" rx="${plinthW * 0.52}" ry="${plinthH * 0.22}" fill="rgba(0,0,0,0.22)"/>
</svg>`;
const contactShadow = await sharp(Buffer.from(shadowSvg)).blur(8).png().toBuffer();

const plinthSvg = `<svg width="${plinthW}" height="${plinthH}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d2cfc8"/>
      <stop offset="55%" stop-color="#bcb8b0"/>
      <stop offset="100%" stop-color="#a9a49c"/>
    </linearGradient>
  </defs>
  <rect width="${plinthW}" height="${plinthH}" fill="url(#g)"/>
  <rect y="0" width="${plinthW}" height="2" fill="rgba(255,255,255,0.28)"/>
  <rect y="${plinthH - 2}" width="${plinthW}" height="2" fill="rgba(0,0,0,0.14)"/>
</svg>`;
const plinthBuf = await sharp(Buffer.from(plinthSvg)).png().toBuffer();

const artBuf = await sharp(trimmed)
  .resize(artW, artH, { fit: "fill" })
  .png()
  .toBuffer();

await sharp(blank)
  .composite([
    {
      input: contactShadow,
      top: plinthTop + plinthH - 12,
      left: plinthLeft - 28,
    },
    { input: plinthBuf, top: plinthTop, left: plinthLeft },
    { input: artBuf, top: artTop, left: artLeft },
  ])
  .png()
  .toFile(OUT);

console.log("wrote", OUT, {
  art: `${artW}x${artH}`,
  artTop,
  artLeft,
  plinth: `${plinthW}x${plinthH}`,
  plinthTop,
});

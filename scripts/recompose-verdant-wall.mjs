import sharp from "sharp";

const backupPath = "public/virtual-wall/verdant-interval-old.png";
const artPath = "public/verdant.png";
const outPath = "public/virtual-wall/verdant-interval.png";

const { data, info } = await sharp(backupPath)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels } = info;
const out = Buffer.from(data);

function get(x, y) {
  const xx = Math.max(0, Math.min(W - 1, x | 0));
  const yy = Math.max(0, Math.min(H - 1, y | 0));
  const i = (yy * W + xx) * channels;
  return [data[i], data[i + 1], data[i + 2]];
}

function set(x, y, r, g, b) {
  const i = (y * W + x) * channels;
  out[i] = r;
  out[i + 1] = g;
  out[i + 2] = b;
}

function dist(a, b) {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
}

// Sample wall above the canvas
const wallRef = get(Math.floor(W * 0.55), Math.floor(H * 0.08));

// Detect old canvas bbox (exclude dark person on left)
let minX = W,
  minY = H,
  maxX = 0,
  maxY = 0;
for (let y = Math.floor(H * 0.08); y < Math.floor(H * 0.78); y++) {
  for (let x = Math.floor(W * 0.32); x < Math.floor(W * 0.98); x++) {
    const p = get(x, y);
    const luma = 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2];
    if (dist(p, wallRef) > 40 && luma > 50) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}
// Pad slightly to clear soft edges / shadow
minX = Math.max(Math.floor(W * 0.32), minX - 6);
minY = Math.max(0, minY - 4);
maxX = Math.min(W - 1, maxX + 6);
maxY = Math.min(Math.floor(H * 0.78), maxY + 4);
console.log("old canvas", { minX, minY, maxX, maxY, w: maxX - minX + 1, h: maxY - minY + 1 });

// Fill with locally sampled wall (horizontal gradient of nearby wall strip)
for (let y = minY; y <= maxY; y++) {
  for (let x = minX; x <= maxX; x++) {
    const above = get(x, Math.max(0, minY - 8));
    const left = get(Math.max(0, minX - 12), Math.min(y, minY + 20));
    const r = Math.round(above[0] * 0.7 + left[0] * 0.3);
    const g = Math.round(above[1] * 0.7 + left[1] * 0.3);
    const b = Math.round(above[2] * 0.7 + left[2] * 0.3);
    set(x, y, r, g, b);
  }
}

// Soften floor reflection under canvas
const floorTop = maxY + 1;
const floorBottom = Math.min(H - 1, maxY + 100);
for (let y = floorTop; y <= floorBottom; y++) {
  const t = (y - floorTop) / (floorBottom - floorTop + 1);
  const k = (1 - t) * 0.9;
  for (let x = minX; x <= maxX; x++) {
    const [r, g, b] = get(x, y);
    const [fr, fg, fb] = get(minX - 50, y);
    set(
      x,
      y,
      Math.round(r * (1 - k) + fr * k),
      Math.round(g * (1 - k) + fg * k),
      Math.round(b * (1 - k) + fb * k),
    );
  }
}

const blank = await sharp(out, {
  raw: { width: W, height: H, channels },
}).png().toBuffer();

// Monumental canvas — match prior verdant/ember scale (~55% scene width max)
const verdantMeta = await sharp(artPath).metadata();
const aspect = verdantMeta.width / verdantMeta.height;
const slotW = maxX - minX + 1;
const slotH = maxY - minY + 1;
let artW = slotW;
let artH = Math.round(artW / aspect);
if (artH > slotH) {
  artH = slotH;
  artW = Math.round(artH * aspect);
}
const left = minX + Math.round((slotW - artW) / 2);
const top = minY + Math.round((slotH - artH) * 0.28);

const artBuf = await sharp(artPath)
  .resize(artW, artH, { fit: "fill" })
  .png()
  .toBuffer();

const svg = `<svg width="${artW + 10}" height="${artH + 10}">
  <rect x="5" y="5" width="${artW}" height="${artH}" fill="rgba(0,0,0,0.16)"/>
</svg>`;
const shadow = await sharp(Buffer.from(svg)).blur(2.8).png().toBuffer();

await sharp(blank)
  .composite([
    { input: shadow, top: top + 4, left: left + 4 },
    { input: artBuf, top, left },
  ])
  .png()
  .toFile(outPath);

console.log("wrote", outPath, `${artW}x${artH}`, "at", left, top);

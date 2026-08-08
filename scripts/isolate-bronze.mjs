import sharp from "sharp";

/**
 * Isolate bronze sculpture from studio photo.
 * Source: public/sculpture.png
 * Output: public/bronze-sculpture-isolated.png
 *
 * Keeps the full gold foot down to the photo pedestal contact (y < PED_TOP),
 * clears wall / floor / stone slab / aperture, preserves dark metal reflections.
 */
const INPUT = "public/sculpture.png";
const OUTPUT = "public/bronze-sculpture-isolated.png";
/** Stone slab contact row in sculpture.png — metal tip ends just above */
const PED_TOP = 1260;

const { data, info } = await sharp(INPUT)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height } = info;
const N = width * height;
const idx = (x, y) => (y * width + x) * 4;
const luma = (o) => 0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2];
const chroma = (o) =>
  Math.max(data[o], data[o + 1], data[o + 2]) -
  Math.min(data[o], data[o + 1], data[o + 2]);
const warm = (o) => data[o] - data[o + 2];

let br = 0;
let bg = 0;
let bb = 0;
let bn = 0;
for (let y = 0; y < Math.floor(height * 0.06); y++) {
  for (let x = 0; x < Math.floor(width * 0.28); x++) {
    const o = idx(x, y);
    br += data[o];
    bg += data[o + 1];
    bb += data[o + 2];
    bn++;
  }
  for (let x = Math.floor(width * 0.72); x < width; x++) {
    const o = idx(x, y);
    br += data[o];
    bg += data[o + 1];
    bb += data[o + 2];
    bn++;
  }
}
br /= bn;
bg /= bn;
bb /= bn;
const dist = (o) => Math.hypot(data[o] - br, data[o + 1] - bg, data[o + 2] - bb);
console.log("wall", +br.toFixed(1), +bg.toFixed(1), +bb.toFixed(1));

const contrast = new Float32Array(N);
for (let y = 1; y < height - 1; y++) {
  for (let x = 1; x < width - 1; x++) {
    let minL = 255;
    let maxL = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const l = luma(idx(x + dx, y + dy));
        if (l < minL) minL = l;
        if (l > maxL) maxL = l;
      }
    }
    contrast[y * width + x] = maxL - minL;
  }
}

/** Structured / specular bronze — flat warm wall is NOT metal */
function isMetal(o, i) {
  const d = dist(o);
  const l = luma(o);
  const c = chroma(o);
  const wrm = warm(o);
  const ct = contrast[i];
  if (ct < 10 && d < 40 && l > 80 && l < 180) return false;
  if (l >= 205 && wrm >= 10) return true;
  if (l <= 70) return true; // dark reflections stay
  if (l <= 95 && ct >= 10 && (wrm >= 12 || c >= 12)) return true;
  if (wrm >= 42 && c >= 30 && ct >= 14) return true;
  if (ct >= 40 && d >= 14) return true;
  if (d >= 32 && wrm >= 24 && c >= 20 && ct >= 12) return true;
  if (d >= 24 && l <= 130 && wrm >= 20 && ct >= 18) return true;
  return false;
}

function isBg(o, i) {
  const l = luma(o);
  // Never flood-clear dark pixels — protects bronze reflections
  if (l < 88) return false;
  if (isMetal(o, i)) return false;
  const d = dist(o);
  const c = chroma(o);
  const ct = contrast[i];
  const wrm = warm(o);
  if (d < 40) return true;
  if (ct < 26 && l > 90 && l < 210 && c < 50) return true;
  if (ct < 22 && wrm < 55 && l > 85) return true;
  return false;
}

const alpha = new Uint8Array(N);
alpha.fill(255);
const visited = new Uint8Array(N);
const q = new Int32Array(N);
let qs = 0;
let qe = 0;

function tryClear(i) {
  if (i < 0 || i >= N || visited[i]) return;
  if (!isBg(i * 4, i)) return;
  visited[i] = 1;
  alpha[i] = 0;
  q[qe++] = i;
}

for (let x = 0; x < width; x++) {
  tryClear(x);
  tryClear((height - 1) * width + x);
}
for (let y = 0; y < height; y++) {
  tryClear(y * width);
  tryClear(y * width + width - 1);
}
while (qs < qe) {
  const i = q[qs++];
  const x = i % width;
  const y = (i - x) / width;
  if (x > 0) tryClear(i - 1);
  if (x < width - 1) tryClear(i + 1);
  if (y > 0) tryClear(i - width);
  if (y < height - 1) tryClear(i + width);
}
console.log(
  "after wall opaque",
  alpha.reduce((a, v) => a + (v ? 1 : 0), 0),
);

// Aperture — only eat light wall-like fill, never dark metal
const visA = new Uint8Array(N);
qs = 0;
qe = 0;
function tryAper(i) {
  if (i < 0 || i >= N || visA[i]) return;
  const o = i * 4;
  const x = i % width;
  const y = (i - x) / width;
  if (x < width * 0.28 || x > width * 0.65 || y < height * 0.42 || y > height * 0.76)
    return;
  if (isMetal(o, i)) return;
  if (luma(o) < 95) return; // don't eat dark residuals as "hole"
  visA[i] = 1;
  alpha[i] = 0;
  q[qe++] = i;
}
for (let y = Math.floor(height * 0.48); y < Math.floor(height * 0.68); y += 2) {
  for (let x = Math.floor(width * 0.4); x < Math.floor(width * 0.55); x += 2) {
    tryAper(y * width + x);
  }
}
while (qs < qe) {
  const i = q[qs++];
  tryAper(i - 1);
  tryAper(i + 1);
  tryAper(i - width);
  tryAper(i + width);
}

// Pedestal + lower side cleanup — keep centered gold foot
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const i = y * width + x;
    if (!alpha[i]) continue;
    const o = i * 4;
    if (y >= PED_TOP) {
      alpha[i] = 0;
      continue;
    }
    if (y >= 1180) {
      const l = luma(o);
      const c = chroma(o);
      const ct = contrast[i];
      const wrm = warm(o);
      const stone =
        (l >= 235 && c <= 15) ||
        (l >= 115 && l <= 200 && c <= 48 && ct <= 18 && wrm <= 52);
      if (stone) {
        alpha[i] = 0;
        continue;
      }
      if (!isMetal(o, i) && Math.abs(x - width / 2) > width * 0.28) alpha[i] = 0;
    }
    // Drop leftover flat wall only (never dark)
    if (!isMetal(o, i) && luma(o) > 90 && dist(o) < 28 && contrast[i] < 20) {
      alpha[i] = 0;
    }
  }
}

// Largest component
const label = new Int32Array(N).fill(-1);
qs = 0;
qe = 0;
let lab = 0;
const sizes = [];
for (let s = 0; s < N; s++) {
  if (!alpha[s] || label[s] >= 0) continue;
  let a = 0;
  let b = 0;
  q[b++] = s;
  label[s] = lab;
  let c = 0;
  while (a < b) {
    const i = q[a++];
    c++;
    const x = i % width;
    const y = (i - x) / width;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const xx = x + dx;
        const yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= width || yy >= height) continue;
        const j = yy * width + xx;
        if (!alpha[j] || label[j] >= 0) continue;
        label[j] = lab;
        q[b++] = j;
      }
    }
  }
  sizes.push(c);
  lab++;
}
let best = 0;
for (let i = 1; i < sizes.length; i++) if (sizes[i] > sizes[best]) best = i;
for (let i = 0; i < N; i++) {
  if (label[i] >= 0 && label[i] !== best) alpha[i] = 0;
}
console.log("components", sizes.length, "kept", sizes[best]);

// Heal interior pinholes: fill transparent regions that are neither exterior nor aperture
const exterior = new Uint8Array(N);
qs = 0;
qe = 0;
const pushE = (i) => {
  if (i < 0 || i >= N || alpha[i] || exterior[i]) return;
  exterior[i] = 1;
  q[qe++] = i;
};
for (let x = 0; x < width; x++) {
  pushE(x);
  pushE((height - 1) * width + x);
}
for (let y = 0; y < height; y++) {
  pushE(y * width);
  pushE(y * width + width - 1);
}
while (qs < qe) {
  const i = q[qs++];
  const x = i % width;
  const y = (i - x) / width;
  if (x > 0) pushE(i - 1);
  if (x < width - 1) pushE(i + 1);
  if (y > 0) pushE(i - width);
  if (y < height - 1) pushE(i + width);
}

const aper = new Uint8Array(N);
qs = 0;
qe = 0;
const pushA = (i) => {
  if (i < 0 || i >= N || alpha[i] || exterior[i] || aper[i]) return;
  aper[i] = 1;
  q[qe++] = i;
};
for (let y = Math.floor(height * 0.52); y < Math.floor(height * 0.7); y++) {
  for (let x = Math.floor(width * 0.42); x < Math.floor(width * 0.55); x++) {
    pushA(y * width + x);
  }
}
while (qs < qe) {
  const i = q[qs++];
  const x = i % width;
  const y = (i - x) / width;
  if (x > 0) pushA(i - 1);
  if (x < width - 1) pushA(i + 1);
  if (y > 0) pushA(i - width);
  if (y < height - 1) pushA(i + width);
}

let filled = 0;
for (let i = 0; i < N; i++) {
  if (alpha[i] || exterior[i] || aper[i]) continue;
  alpha[i] = 255;
  filled++;
}
console.log("filled interior holes", filled, "aperture", aper.reduce((a, v) => a + v, 0));

// Soft-round the flat pedestal contact so the foot doesn't read as guillotined
let minX = width;
let minY = height;
let maxX = 0;
let maxY = 0;
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    if (!alpha[y * width + x]) continue;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
}
let pMin = width;
let pMax = 0;
const probe = Math.max(minY, maxY - 28);
for (let x = minX; x <= maxX; x++) {
  if (alpha[probe * width + x]) {
    pMin = Math.min(pMin, x);
    pMax = Math.max(pMax, x);
  }
}
const mid = (pMin + pMax) / 2;
const frx = Math.max(28, (pMax - pMin) / 2);
const fry = 72;
for (let y = maxY - fry; y <= maxY; y++) {
  const t = (y - (maxY - fry)) / fry;
  // Stronger taper so the contact reads as a rounded foot, not a flat cut
  const half = frx * Math.sqrt(Math.max(0, 1 - t * t * 0.97));
  for (let x = 0; x < width; x++) {
    if (Math.abs(x - mid) > half) alpha[y * width + x] = 0;
  }
}
// Wipe near-white / beige fringe on the contact band
for (let y = Math.max(0, maxY - 18); y <= maxY; y++) {
  for (let x = 0; x < width; x++) {
    const i = y * width + x;
    if (!alpha[i]) continue;
    const o = i * 4;
    const l = luma(o);
    const c = chroma(o);
    const ct = contrast[i];
    if ((l >= 175 && c <= 42) || (l >= 140 && c <= 32 && ct <= 16)) alpha[i] = 0;
  }
}

minX = width;
minY = height;
maxX = 0;
maxY = 0;
let count = 0;
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    if (!alpha[y * width + x]) continue;
    count++;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
}
console.log("opaque", count, "bbox", minX, minY, maxX, maxY, "span", maxX - minX);
if (count < 5000) throw new Error("cutout failed");

const side = 40;
const top = 40;
const bottom = 10;
const cw = maxX - minX + 1;
const ch = maxY - minY + 1;
const ow = cw + side * 2;
const oh = ch + top + bottom;
const out = Buffer.alloc(ow * oh * 4);
for (let y = 0; y < ch; y++) {
  for (let x = 0; x < cw; x++) {
    const si = idx(minX + x, minY + y);
    const di = ((y + top) * ow + (x + side)) * 4;
    if (!alpha[(minY + y) * width + (minX + x)]) continue;
    out[di] = data[si];
    out[di + 1] = data[si + 1];
    out[di + 2] = data[si + 2];
    out[di + 3] = 255;
  }
}

await sharp(out, { raw: { width: ow, height: oh, channels: 4 } })
  .png()
  .toFile(OUTPUT);

const meta = await sharp(OUTPUT).metadata();
console.log("wrote", OUTPUT, meta.width + "x" + meta.height);

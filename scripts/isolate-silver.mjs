import sharp from "sharp";

/**
 * Isolate silver sculpture from studio photo.
 * Source: public/silver-sculpture.png (same pixels as silver-v2 / silver-aperture).
 * Output: transparent PNG — exterior + aperture clear, metal preserved.
 */
const INPUT = "public/silver-sculpture.png";
const OUTPUT = "public/silver-sculpture-isolated.png";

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

// --- Wall color from top corners ---
let br = 0;
let bg = 0;
let bb = 0;
let bn = 0;
const sample = (x, y) => {
  const o = idx(Math.max(0, Math.min(width - 1, x)), Math.max(0, Math.min(height - 1, y)));
  br += data[o];
  bg += data[o + 1];
  bb += data[o + 2];
  bn++;
};
for (let y = 0; y < Math.floor(height * 0.08); y++) {
  for (let x = 0; x < Math.floor(width * 0.22); x++) sample(x, y);
  for (let x = Math.floor(width * 0.78); x < width; x++) sample(x, y);
}
br /= bn;
bg /= bn;
bb /= bn;
const dist = (o) => Math.hypot(data[o] - br, data[o + 1] - bg, data[o + 2] - bb);
console.log("wall", +br.toFixed(1), +bg.toFixed(1), +bb.toFixed(1));

// --- Local contrast (3x3) ---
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

/**
 * Protect reflective metal. Drop flat wall-colored / pedestal pixels.
 */
function isMetal(o, i) {
  const d = dist(o);
  const l = luma(o);
  const c = chroma(o);
  const ct = contrast[i];
  const x = i % width;
  const y = (i - x) / width;

  // Hot specular highlights on chrome
  if (l >= 215) return true;
  // Right tip wing only (not top wall strip)
  if (x > width * 0.68 && y > height * 0.2 && y < height * 0.38) {
    if (l >= 185) return true;
    if (d >= 22) return true;
    if (l <= 120 && d >= 14) return true;
  }
  // Colored / structured reflections
  if (c >= 18 && ct >= 18 && d >= 12) return true;
  if (ct >= 45 && d >= 10) return true;
  // Far from wall color = sculpture body
  if (d >= 45) return true;
  // Dark structured chrome (not matte pedestal)
  if (l < 85 && ct >= 35) return true;
  if (d >= 32 && ct >= 22) return true;
  return false;
}

function isBackground(o, i) {
  if (isMetal(o, i)) return false;
  const d = dist(o);
  const l = luma(o);
  const c = chroma(o);
  const ct = contrast[i];

  // Wall
  if (d < 22) return true;
  if (d < 32 && ct < 28 && c < 20) return true;
  if (d < 40 && ct < 18 && c < 16 && l > 100 && l < 190) return true;
  return false;
}

const alpha = new Uint8Array(N);
for (let i = 0; i < N; i++) {
  alpha[i] = isBackground(i * 4, i) ? 0 : 255;
}

// Flood-fill connected background from borders (catches soft fringes)
{
  const visited = new Uint8Array(N);
  const q = new Int32Array(N);
  let qs = 0;
  let qe = 0;
  const push = (i) => {
    if (i < 0 || i >= N || visited[i]) return;
    visited[i] = 1;
    q[qe++] = i;
  };
  for (let x = 0; x < width; x++) {
    push(x);
    push((height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    push(y * width);
    push(y * width + width - 1);
  }
  while (qs < qe) {
    const i = q[qs++];
    const o = i * 4;
    if (isMetal(o, i)) continue;
    // expand through bg / near-wall fringe
    if (!(alpha[i] === 0 || (dist(o) < 38 && contrast[i] < 30 && chroma(o) < 20))) {
      continue;
    }
    alpha[i] = 0;
    const x = i % width;
    const y = (i - x) / width;
    if (x > 0) push(i - 1);
    if (x < width - 1) push(i + 1);
    if (y > 0) push(i - width);
    if (y < height - 1) push(i + width);
  }
}

// Flood-fill aperture (enclosed wall region)
{
  const visited = new Uint8Array(N);
  const q = new Int32Array(N);
  let qs = 0;
  let qe = 0;
  const push = (i) => {
    if (i < 0 || i >= N || visited[i]) return;
    visited[i] = 1;
    q[qe++] = i;
  };
  for (let y = Math.floor(height * 0.3); y < Math.floor(height * 0.65); y += 3) {
    for (let x = Math.floor(width * 0.35); x < Math.floor(width * 0.65); x += 3) {
      const i = y * width + x;
      const o = i * 4;
      if (isBackground(o, i) || (dist(o) < 30 && contrast[i] < 25)) push(i);
    }
  }
  while (qs < qe) {
    const i = q[qs++];
    const o = i * 4;
    if (isMetal(o, i) && dist(o) > 18) continue;
    if (dist(o) > 38 && contrast[i] > 40) continue;
    alpha[i] = 0;
    const x = i % width;
    const y = (i - x) / width;
    if (x > 0) push(i - 1);
    if (x < width - 1) push(i + 1);
    if (y > 0) push(i - width);
    if (y < height - 1) push(i + width);
  }
}

// Remove dark cylindrical photo-pedestal — keep only metal above the foot line
{
  let footY = -1;
  for (let y = 0; y < height; y++) {
    let best = 0;
    let run = 0;
    for (let x = 0; x < width; x++) {
      if (alpha[y * width + x] >= 128) {
        run++;
        if (run > best) best = run;
      } else run = 0;
    }
    if (best >= 120) footY = y;
  }
  if (footY > 0) {
    for (let y = footY + 1; y < height; y++) {
      for (let x = 0; x < width; x++) alpha[y * width + x] = 0;
    }
    // matte pedestal rim bleed on last few foot rows
    for (let y = Math.max(0, footY - 4); y <= footY; y++) {
      for (let x = 0; x < width; x++) {
        const i = y * width + x;
        if (!alpha[i]) continue;
        const o = i * 4;
        const l = luma(o);
        const c = chroma(o);
        if (l < 45 && c < 25) alpha[i] = 0;
      }
    }
    console.log("silver footY", footY);
  } else {
    for (let y = Math.floor(height * 0.7); y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = y * width + x;
        if (!alpha[i]) continue;
        const o = i * 4;
        const l = luma(o);
        const c = chroma(o);
        const ct = contrast[i];
        if (l < 100 && c < 42 && ct < 55) alpha[i] = 0;
        else if (y > height * 0.85 && l < 145 && c < 36 && ct < 45) alpha[i] = 0;
        else if (y > height * 0.92) alpha[i] = 0;
      }
    }
  }
}

// Final wall sweep
for (let i = 0; i < N; i++) {
  if (!alpha[i]) continue;
  const o = i * 4;
  if (dist(o) < 20 && contrast[i] < 22 && chroma(o) < 16) alpha[i] = 0;
}

// Close 1px gaps inside metal only
for (let y = 1; y < height - 1; y++) {
  for (let x = 1; x < width - 1; x++) {
    const i = y * width + x;
    if (alpha[i]) continue;
    const o = i * 4;
    if (dist(o) < 24 && contrast[i] < 20) continue;
    let n = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (alpha[(y + dy) * width + (x + dx)]) n++;
      }
    }
    if (n >= 7) alpha[i] = 255;
  }
}

// Despeckle exterior noise
for (let y = 1; y < height - 1; y++) {
  for (let x = 1; x < width - 1; x++) {
    const i = y * width + x;
    if (!alpha[i]) continue;
    let n = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (alpha[(y + dy) * width + (x + dx)]) n++;
      }
    }
    if (n <= 3) alpha[i] = 0;
  }
}

for (let i = 0; i < N; i++) data[i * 4 + 3] = alpha[i];

let minX = width;
let minY = height;
let maxX = 0;
let maxY = 0;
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
console.log("opaque", count, "bbox", minX, minY, maxX, maxY);
if (count < 1000) throw new Error("cutout failed — too few pixels");

// Pad around full silhouette (transparent) — do not trim sculpture pixels
const side = 36;
const top = 36;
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
    out[di] = data[si];
    out[di + 1] = data[si + 1];
    out[di + 2] = data[si + 2];
    out[di + 3] = data[si + 3];
  }
}

await sharp(out, { raw: { width: ow, height: oh, channels: 4 } })
  .png()
  .toFile(OUTPUT);

const meta = await sharp(OUTPUT).metadata();
console.log("wrote", OUTPUT, meta.width + "x" + meta.height);

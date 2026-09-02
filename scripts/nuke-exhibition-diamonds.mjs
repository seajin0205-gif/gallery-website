import sharp from "sharp";
import { copyFileSync, existsSync, unlinkSync } from "fs";

/**
 * Remove 4-point diamond/sparkle watermarks from exhibition catalog images.
 */

async function coverStar(srcPath, outPath, { cx, cy, radius, srcDX, srcDY }) {
  const meta = await sharp(srcPath).metadata();
  const pad = Math.ceil(radius * 1.45);
  const left = Math.max(0, Math.round(cx - pad));
  const top = Math.max(0, Math.round(cy - pad));
  const width = Math.min(meta.width - left, pad * 2);
  const height = Math.min(meta.height - top, pad * 2);
  const srcLeft = Math.max(0, Math.min(meta.width - width, left + srcDX));
  const srcTop = Math.max(0, Math.min(meta.height - height, top + srcDY));

  const patch = await sharp(srcPath)
    .extract({ left: srcLeft, top: srcTop, width, height })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.from(patch.data);
  const lcx = cx - left;
  const lcy = cy - top;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const nx = (x - lcx) / radius;
      const ny = (y - lcy) / radius;
      const d = Math.pow(Math.abs(nx), 0.65) + Math.pow(Math.abs(ny), 0.65);
      let a = 0;
      if (d < 0.8) a = 1;
      else if (d < 1.25) a = 1 - (d - 0.8) / 0.45;
      out[i + 3] = Math.round(255 * Math.max(0, Math.min(1, a)));
    }
  }

  const overlay = await sharp(out, {
    raw: { width, height, channels: 4 },
  })
    .png()
    .toBuffer();

  await sharp(srcPath)
    .composite([{ input: overlay, left, top }])
    .png()
    .toFile(outPath);
}

async function findStar(path) {
  const { data, info } = await sharp(path)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels } = info;
  const get = (x, y) => {
    const xx = Math.max(0, Math.min(W - 1, x | 0));
    const yy = Math.max(0, Math.min(H - 1, y | 0));
    const i = (yy * W + xx) * channels;
    return [data[i], data[i + 1], data[i + 2]];
  };

  // Search bottom-right quadrant (and a bit of lower-right third)
  const x0 = Math.floor(W * 0.55);
  const y0 = Math.floor(H * 0.55);
  let best = null;

  for (let cy = y0; cy < H - 8; cy += 2) {
    for (let cx = x0; cx < W - 8; cx += 2) {
      const [r, g, b] = get(cx, cy);
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      if (luma < 210) continue;

      // Need darker paint nearby (star sits on artwork)
      let darkNear = 0;
      for (const [dx, dy] of [
        [18, 0],
        [-18, 0],
        [0, 18],
        [0, -18],
        [14, 14],
        [-14, 14],
        [14, -14],
        [-14, -14],
      ]) {
        const [rr, gg, bb] = get(cx + dx, cy + dy);
        if (0.299 * rr + 0.587 * gg + 0.114 * bb < 160) darkNear++;
      }
      if (darkNear < 2) continue;

      let arm = 0;
      let diag = 0;
      for (let d = 2; d <= 18; d++) {
        for (const [dx, dy] of [
          [d, 0],
          [-d, 0],
          [0, d],
          [0, -d],
        ]) {
          const [rr, gg, bb] = get(cx + dx, cy + dy);
          if (0.299 * rr + 0.587 * gg + 0.114 * bb > 200) arm++;
        }
        for (const [dx, dy] of [
          [d, d],
          [d, -d],
          [-d, d],
          [-d, -d],
        ]) {
          const [rr, gg, bb] = get(cx + dx, cy + dy);
          if (0.299 * rr + 0.587 * gg + 0.114 * bb > 200) diag++;
        }
      }
      const score = arm - diag * 0.7 + luma / 80 + darkNear;
      if (arm > diag + 4 && (!best || score > best.score)) {
        best = { cx, cy, score, arm, diag, luma };
      }
    }
  }
  return best;
}

async function nukeFile(relPath) {
  const path = relPath.startsWith("public/") ? relPath : `public/${relPath.replace(/^\//, "")}`;
  if (!existsSync(path)) {
    console.log("skip missing", path);
    return false;
  }

  const star = await findStar(path);
  if (!star) {
    console.log("no star", path);
    return false;
  }

  const bak = path + ".diamond-bak";
  if (!existsSync(bak)) copyFileSync(path, bak);

  const tmp = path + ".tmp";
  const radius = Math.max(28, Math.round(Math.min(star.cx, star.cy, 60) * 0.04 + 32));
  await coverStar(path, tmp, {
    cx: star.cx,
    cy: star.cy,
    radius,
    srcDX: -Math.round(radius * 2.2),
    srcDY: -Math.round(radius * 0.3),
  });
  // Second softer pass
  await coverStar(tmp, path, {
    cx: star.cx,
    cy: star.cy,
    radius: Math.round(radius * 1.35),
    srcDX: -Math.round(radius * 2.8),
    srcDY: Math.round(radius * 0.2),
  });
  unlinkSync(tmp);

  console.log("nuked", path, `at (${star.cx},${star.cy}) r=${radius} score=${star.score.toFixed(1)}`);
  return true;
}

// Exhibition catalog images (+ texture / aliases used by the site)
const targets = [
  "public/violet-v2.png",
  "public/violet-impasto.png",
  "public/purple-yellow-texture.png",
  "public/ember main.png",
  "public/main.png",
  "public/verdant.png",
  "public/green.png",
  "public/silver-gallery-v3.png",
  "public/silver-v2.png",
  "public/silver-sculpture.png",
  "public/silver-aperture.png",
  "public/large-abstract.png",
  "public/bronze-gallery-v4.png",
  "public/bronze-gallery-v3.png",
  "public/bronze-ascent-gallery.png",
  "public/sculpture.png",
  // virtual-wall composites (painting BR diamonds)
  "public/virtual-wall/ember-field.png",
  "public/virtual-wall/verdant-interval.png",
  "public/virtual-wall/violet-impasto.png",
  "public/virtual-wall/gold-arc.png",
];

let n = 0;
for (const t of targets) {
  if (await nukeFile(t)) n++;
}
console.log(`done — removed diamonds from ${n} files`);

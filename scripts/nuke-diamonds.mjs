import sharp from "sharp";
import { copyFile, mkdir } from "fs/promises";

/**
 * Cover a 4-point sparkle by cloning nearby paint into a star-shaped mask.
 * Star mask: points along axes, concave sides (approx. |x|^0.7 + |y|^0.7).
 */
async function coverStar(srcPath, outPath, { cx, cy, radius, srcDX, srcDY }) {
  const meta = await sharp(srcPath).metadata();
  const pad = Math.ceil(radius * 1.35);
  const left = Math.max(0, Math.round(cx - pad));
  const top = Math.max(0, Math.round(cy - pad));
  const width = Math.min(meta.width - left, pad * 2);
  const height = Math.min(meta.height - top, pad * 2);

  const srcLeft = Math.max(
    0,
    Math.min(meta.width - width, left + srcDX),
  );
  const srcTop = Math.max(
    0,
    Math.min(meta.height - height, top + srcDY),
  );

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
      // soft diamond / 4-point star (concave sides)
      const d =
        Math.pow(Math.abs(nx), 0.65) + Math.pow(Math.abs(ny), 0.65);
      let a = 0;
      if (d < 0.85) a = 1;
      else if (d < 1.15) a = 1 - (d - 0.85) / 0.3;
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

async function solidStar(srcPath, outPath, { cx, cy, radius, sampleX, sampleY }) {
  const meta = await sharp(srcPath).metadata();
  const pad = Math.ceil(radius * 1.35);
  const left = Math.max(0, Math.round(cx - pad));
  const top = Math.max(0, Math.round(cy - pad));
  const width = Math.min(meta.width - left, pad * 2);
  const height = Math.min(meta.height - top, pad * 2);

  const sample = await sharp(srcPath)
    .extract({
      left: Math.max(0, sampleX),
      top: Math.max(0, sampleY),
      width: 12,
      height: 12,
    })
    .raw()
    .toBuffer({ resolveWithObject: true });

  let r = 0,
    g = 0,
    b = 0,
    n = sample.info.width * sample.info.height;
  const ch = sample.info.channels;
  for (let i = 0; i < n; i++) {
    r += sample.data[i * ch];
    g += sample.data[i * ch + 1];
    b += sample.data[i * ch + 2];
  }
  r = Math.round(r / n);
  g = Math.round(g / n);
  b = Math.round(b / n);

  const buf = Buffer.alloc(width * height * 4);
  const lcx = cx - left;
  const lcy = cy - top;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      buf[i] = r;
      buf[i + 1] = g;
      buf[i + 2] = b;
      const nx = (x - lcx) / radius;
      const ny = (y - lcy) / radius;
      const d =
        Math.pow(Math.abs(nx), 0.65) + Math.pow(Math.abs(ny), 0.65);
      let a = 0;
      if (d < 0.9) a = 1;
      else if (d < 1.25) a = 1 - (d - 0.9) / 0.35;
      buf[i + 3] = Math.round(255 * Math.max(0, Math.min(1, a)));
    }
  }

  const overlay = await sharp(buf, {
    raw: { width, height, channels: 4 },
  })
    .png()
    .toBuffer();

  await sharp(srcPath)
    .composite([{ input: overlay, left, top }])
    .png()
    .toFile(outPath);
}

async function qa(src, left, top, w, h, out) {
  const m = await sharp(src).metadata();
  left = Math.max(0, Math.min(left, m.width - 1));
  top = Math.max(0, Math.min(top, m.height - 1));
  w = Math.min(w, m.width - left);
  h = Math.min(h, m.height - top);
  await sharp(src)
    .extract({ left, top, width: w, height: h })
    .resize(400, 400, { fit: "inside", kernel: "nearest" })
    .png()
    .toFile(out);
}

await mkdir("scripts/_corners", { recursive: true });

// Restore originals with diamonds, then nuke
await copyFile(
  "scripts/_corners/bak-purple-yellow-texture.png",
  "public/violet-impasto.png",
);
await coverStar("public/violet-impasto.png", "public/violet-impasto.png.tmp", {
  cx: 1114,
  cy: 754,
  radius: 42,
  srcDX: -160,
  srcDY: 20,
});
await copyFile("public/violet-impasto.png.tmp", "public/violet-impasto.png");

await copyFile("scripts/_corners/bak-green.png", "public/verdant-interval.png");
await coverStar(
  "public/verdant-interval.png",
  "public/verdant-interval.png.tmp",
  {
    cx: 1114,
    cy: 780,
    radius: 48,
    srcDX: -180,
    srcDY: -10,
  },
);
await copyFile(
  "public/verdant-interval.png.tmp",
  "public/verdant-interval.png",
);

await copyFile(
  "scripts/_corners/bak-silver-sculpture.png",
  "public/silver-aperture.png",
);
await solidStar("public/silver-aperture.png", "public/silver-aperture.png.tmp", {
  cx: 772,
  cy: 1111,
  radius: 48,
  sampleX: 700,
  sampleY: 980,
});
await copyFile("public/silver-aperture.png.tmp", "public/silver-aperture.png");

// Keep legacy filenames in sync for portfolio.html etc.
await copyFile("public/violet-impasto.png", "public/purple-yellow-texture.png");
await copyFile("public/verdant-interval.png", "public/green.png");
await copyFile("public/silver-aperture.png", "public/silver-sculpture.png");

await qa(
  "public/violet-impasto.png",
  1044,
  664,
  200,
  200,
  "scripts/_corners/violet-nuked.png",
);
await qa(
  "public/verdant-interval.png",
  1014,
  680,
  200,
  200,
  "scripts/_corners/verdant-nuked.png",
);
await qa(
  "public/silver-aperture.png",
  680,
  1000,
  184,
  222,
  "scripts/_corners/silver-nuked.png",
);

console.log("nuked");

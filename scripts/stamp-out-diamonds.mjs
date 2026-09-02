import sharp from "sharp";
import { copyFileSync, existsSync, unlinkSync } from "fs";

/** Opaque clone stamp — proven approach from remove-diamond-watermarks.mjs */
async function stamp(srcPath, box) {
  const meta = await sharp(srcPath).metadata();
  const { left, top, width, height, srcDX = -90, srcDY = 0 } = box;
  const srcLeft = Math.max(0, Math.min(meta.width - width, left + srcDX));
  const srcTop = Math.max(0, Math.min(meta.height - height, top + srcDY));

  const patchRaw = await sharp(srcPath)
    .extract({ left: srcLeft, top: srcTop, width, height })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const feather = Math.max(5, Math.floor(Math.min(width, height) * 0.18));
  const out = Buffer.from(patchRaw.data);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const ax = Math.min(x / feather, (width - 1 - x) / feather, 1);
      const ay = Math.min(y / feather, (height - 1 - y) / feather, 1);
      let a = Math.max(0, Math.min(1, ax * ay));
      if (x >= feather && y >= feather && x < width - feather && y < height - feather) {
        a = 1;
      }
      out[i + 3] = Math.round(255 * a);
    }
  }

  return {
    input: await sharp(out, {
      raw: { width, height, channels: 4 },
    })
      .png()
      .toBuffer(),
    left: Math.min(left, meta.width - width),
    top: Math.min(top, meta.height - height),
  };
}

async function cleanFile(relPath, boxes) {
  if (!existsSync(relPath)) {
    console.log("missing", relPath);
    return;
  }
  const bak = relPath + ".diamond-bak";
  // Prefer bak if present (pre-nuke original with diamond)
  if (existsSync(bak)) copyFileSync(bak, relPath);

  const composites = [];
  for (const box of boxes) composites.push(await stamp(relPath, box));

  const tmp = relPath + ".tmp";
  await sharp(relPath).composite(composites).png().toFile(tmp);
  copyFileSync(tmp, relPath);
  unlinkSync(tmp);
  console.log("cleaned", relPath, boxes.length, "stamp(s)");
}

/**
 * Exhibition catalog images — stamp BR diamond regions.
 * Boxes are generous so translucent sparkles are fully covered.
 */
const jobs = [
  // Ember Field
  ["public/ember main.png", [{ left: 1020, top: 600, width: 120, height: 120, srcDX: -140, srcDY: -10 }]],
  // Violet
  [
    "public/violet-v2.png",
    [{ left: 1120, top: 720, width: 120, height: 120, srcDX: -150, srcDY: 0 }],
  ],
  // Verdant
  [
    "public/verdant.png",
    [{ left: 1100, top: 680, width: 150, height: 150, srcDX: -160, srcDY: -20 }],
  ],
  // Gold Arc
  [
    "public/large-abstract.png",
    [{ left: 780, top: 980, width: 130, height: 130, srcDX: -120, srcDY: -30 }],
  ],
  // Bronze (studio / gallery)
  [
    "public/bronze-gallery-v4.png",
    [{ left: 860, top: 1380, width: 150, height: 140, srcDX: -100, srcDY: -40 }],
  ],
  [
    "public/sculpture.png",
    [{ left: 860, top: 1380, width: 150, height: 140, srcDX: -100, srcDY: -40 }],
  ],
  // Silver
  [
    "public/silver-gallery-v3.png",
    [{ left: 700, top: 1060, width: 130, height: 130, srcDX: 0, srcDY: -80 }],
  ],
  [
    "public/silver-v2.png",
    [{ left: 700, top: 1060, width: 130, height: 130, srcDX: 0, srcDY: -80 }],
  ],
  // Virtual-wall composites
  [
    "public/virtual-wall/ember-field.png",
    [{ left: 1280, top: 640, width: 140, height: 140, srcDX: -160, srcDY: -20 }],
  ],
  [
    "public/virtual-wall/verdant-interval.png",
    [{ left: 1280, top: 640, width: 160, height: 160, srcDX: -160, srcDY: -20 }],
  ],
  [
    "public/virtual-wall/violet-impasto.png",
    [{ left: 1280, top: 640, width: 140, height: 140, srcDX: -160, srcDY: -20 }],
  ],
  [
    "public/virtual-wall/gold-arc.png",
    [{ left: 1280, top: 780, width: 140, height: 140, srcDX: -160, srcDY: -20 }],
  ],
];

for (const [path, boxes] of jobs) {
  await cleanFile(path, boxes);
}

// Keep aliases in sync with cleaned masters
const sync = [
  ["public/violet-v2.png", "public/violet-impasto.png"],
  ["public/violet-v2.png", "public/purple-yellow-texture.png"],
  ["public/verdant.png", "public/green.png"],
  ["public/silver-v2.png", "public/silver-sculpture.png"],
  ["public/silver-v2.png", "public/silver-aperture.png"],
  ["public/bronze-gallery-v4.png", "public/bronze-gallery-v3.png"],
  ["public/bronze-gallery-v4.png", "public/bronze-ascent-gallery.png"],
];
for (const [from, to] of sync) {
  if (existsSync(from)) {
    copyFileSync(from, to);
    console.log("synced", to);
  }
}

// Re-bake verdant onto person scene from clean verdant.png
{
  const sceneBak = "public/virtual-wall/verdant-interval.png.diamond-bak";
  // Use git-restored style: current scene after stamp, then overlay clean verdant
  const SCENE = "public/virtual-wall/verdant-interval.png";
  const ART = "public/verdant.png";
  const { data, info } = await sharp(SCENE).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, ch = info.channels;
  const get = (x, y) => {
    const i = (y * W + x) * ch;
    return [data[i], data[i + 1], data[i + 2]];
  };
  let artL = W, artR = 0, artT = H, artB = 0;
  for (let y = Math.floor(H * 0.1); y < Math.floor(H * 0.85); y++) {
    for (let x = Math.floor(W * 0.28); x < W; x++) {
      const [r, g, b] = get(x, y);
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);
      if (chroma > 28 && luma > 40 && luma < 245) {
        if (x < artL) artL = x;
        if (x > artR) artR = x;
        if (y < artT) artT = y;
        if (y > artB) artB = y;
      }
    }
  }
  const artW = artR - artL + 1;
  const artH = artB - artT + 1;
  const painting = await sharp(ART)
    .resize(artW, artH, { fit: "fill" })
    .png()
    .toBuffer();
  await sharp(SCENE)
    .composite([{ input: painting, left: artL, top: artT }])
    .png()
    .toFile(SCENE + ".tmp");
  copyFileSync(SCENE + ".tmp", SCENE);
  unlinkSync(SCENE + ".tmp");
  console.log("re-baked verdant wall painting", { artL, artT, artW, artH });
}

console.log("all exhibition diamonds stamped out");

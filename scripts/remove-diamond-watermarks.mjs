import sharp from "sharp";
import { copyFile, unlink, access } from "fs/promises";

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

/**
 * Cover a region by cloning nearby pixels, fully opaque in the center.
 */
async function stamp(srcPath, box) {
  const meta = await sharp(srcPath).metadata();
  const { left, top, width, height, srcDX = -80, srcDY = 0 } = box;
  const srcLeft = Math.max(0, Math.min(meta.width - width, left + srcDX));
  const srcTop = Math.max(0, Math.min(meta.height - height, top + srcDY));

  const patchRaw = await sharp(srcPath)
    .extract({ left: srcLeft, top: srcTop, width, height })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const feather = Math.max(4, Math.floor(Math.min(width, height) * 0.15));
  const out = Buffer.from(patchRaw.data);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const ax = Math.min(x / feather, (width - 1 - x) / feather, 1);
      const ay = Math.min(y / feather, (height - 1 - y) / feather, 1);
      let a = Math.max(0, Math.min(1, ax * ay));
      if (
        x >= feather &&
        y >= feather &&
        x < width - feather &&
        y < height - feather
      ) {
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
    left,
    top,
  };
}

/**
 * For silver: fill with solid sampled wall color (uniform beige BG).
 */
async function solidFill(srcPath, box) {
  const meta = await sharp(srcPath).metadata();
  const { left, top, width, height, sampleX, sampleY } = box;

  // Sample a 8x8 patch of wall color
  const sample = await sharp(srcPath)
    .extract({
      left: Math.max(0, sampleX),
      top: Math.max(0, sampleY),
      width: 8,
      height: 8,
    })
    .raw()
    .toBuffer({ resolveWithObject: true });

  let r = 0,
    g = 0,
    b = 0,
    n = sample.info.width * sample.info.height;
  for (let i = 0; i < n; i++) {
    r += sample.data[i * sample.info.channels];
    g += sample.data[i * sample.info.channels + 1];
    b += sample.data[i * sample.info.channels + 2];
  }
  r = Math.round(r / n);
  g = Math.round(g / n);
  b = Math.round(b / n);

  const feather = 10;
  const buf = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      buf[i] = r;
      buf[i + 1] = g;
      buf[i + 2] = b;
      const ax = Math.min(x / feather, (width - 1 - x) / feather, 1);
      const ay = Math.min(y / feather, (height - 1 - y) / feather, 1);
      let a = Math.max(0, Math.min(1, ax * ay));
      if (
        x >= feather &&
        y >= feather &&
        x < width - feather &&
        y < height - feather
      ) {
        a = 1;
      }
      buf[i + 3] = Math.round(255 * a);
    }
  }

  return {
    input: await sharp(buf, {
      raw: { width, height, channels: 4 },
    })
      .png()
      .toBuffer(),
    left: Math.min(left, meta.width - width),
    top: Math.min(top, meta.height - height),
  };
}

async function processFile(file, boxes, { restoreBak = false, solid = false } = {}) {
  const srcPath = `public/${file}`;
  const bak = `scripts/_corners/bak-${file}`;
  const tmp = `${srcPath}.tmp`;

  if (restoreBak && (await exists(bak))) {
    await copyFile(bak, srcPath);
    console.log(`restored ${file} from bak`);
  } else if (!(await exists(bak))) {
    await copyFile(srcPath, bak);
    console.log(`backed up ${file}`);
  }

  const composites = [];
  for (const box of boxes) {
    composites.push(
      solid ? await solidFill(srcPath, box) : await stamp(srcPath, box),
    );
  }

  await sharp(srcPath).composite(composites).png().toFile(tmp);
  await copyFile(tmp, srcPath);
  await unlink(tmp);

  // QA
  const b = boxes[0];
  const pad = 40;
  const meta = await sharp(srcPath).metadata();
  const cl = Math.max(0, b.left - pad);
  const ct = Math.max(0, b.top - pad);
  const cw = Math.min(meta.width - cl, b.width + pad * 2);
  const ch = Math.min(meta.height - ct, b.height + pad * 2);
  await sharp(srcPath)
    .extract({ left: cl, top: ct, width: cw, height: ch })
    .resize(360, 360, { fit: "inside", kernel: "nearest" })
    .png()
    .toFile(`scripts/_corners/${file.replace(".png", "-removed.png")}`);

  console.log(`cleaned ${file}`);
}

// SILVER — solid beige fill over sparkle (uniform wall)
await processFile(
  "silver-sculpture.png",
  [
    {
      left: 700,
      top: 1065,
      width: 110,
      height: 110,
      sampleX: 780,
      sampleY: 1000,
    },
  ],
  { solid: true },
);

// Also cutout used in 3D hall
await processFile(
  "silver-sculpture-cutout.png",
  [
    {
      left: 700,
      top: 1065,
      width: 110,
      height: 110,
      sampleX: 780,
      sampleY: 1000,
    },
  ],
  { solid: true },
);

// VIOLET — restore original then stamp paint over diamond
await processFile(
  "purple-yellow-texture.png",
  [
    {
      left: 1085,
      top: 710,
      width: 90,
      height: 90,
      srcDX: -110,
      srcDY: 10,
    },
  ],
  { restoreBak: true },
);

// VERDANT — restore original then stamp; cover main + smaller stacked marks
await processFile(
  "green.png",
  [
    {
      left: 1055,
      top: 715,
      width: 110,
      height: 130,
      srcDX: -150,
      srcDY: 0,
    },
    {
      left: 1100,
      top: 820,
      width: 90,
      height: 55,
      srcDX: -140,
      srcDY: -40,
    },
  ],
  { restoreBak: true },
);

console.log("done");

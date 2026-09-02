import sharp from "sharp";
import { mkdirSync } from "fs";

const scenePath = "public/gallery-scene-turtleneck-v3.png";
const outDir = "public/virtual-wall";
mkdirSync(outDir, { recursive: true });

const sceneMeta = await sharp(scenePath).metadata();
const SW = sceneMeta.width;
const SH = sceneMeta.height;
console.log("scene", SW, SH);

const works = [
  { slug: "ember-field", image: "public/main.png", iw: 1059, ih: 673 },
  { slug: "gold-arc", image: "public/large-abstract.png", iw: 928, ih: 1151 },
  { slug: "verdant-interval", image: "public/verdant.png", iw: 1264, ih: 843 },
  { slug: "silver-aperture", image: "public/silver-sculpture.png", iw: 864, ih: 1222 },
  { slug: "violet-impasto", image: "public/purple-yellow-texture.png", iw: 1244, ih: 864 },
  { slug: "bronze-ascent", image: "public/sculpture.png", iw: 1024, ih: 1536 },
];

for (const w of works) {
  const aspect = w.iw / w.ih;
  let artH = Math.round(SH * 0.62);
  let artW = Math.round(artH * aspect);
  const maxW = Math.round(SW * 0.55);
  if (artW > maxW) {
    artW = maxW;
    artH = Math.round(artW / aspect);
  }

  const left = Math.round(SW * 0.36);
  const top = Math.round((SH - artH) * 0.38);

  const artBuf = await sharp(w.image)
    .resize(artW, artH, { fit: "fill" })
    .png()
    .toBuffer();

  const svg = `<svg width="${artW + 8}" height="${artH + 8}">
    <rect x="4" y="4" width="${artW}" height="${artH}" fill="rgba(0,0,0,0.18)"/>
  </svg>`;
  const shadow = await sharp(Buffer.from(svg)).blur(2.5).png().toBuffer();

  // Keep full body visible — minimal edge trim only
  const cropLeft = Math.round(SW * 0.02);
  const cropTop = Math.round(SH * 0.02);
  const cropW = Math.min(Math.round(SW * 0.96), SW - cropLeft);
  const cropH = Math.min(Math.round(SH * 0.96), SH - cropTop);

  await sharp(scenePath)
    .composite([
      { input: shadow, top: top + 3, left: left + 3 },
      { input: artBuf, top, left },
    ])
    .extract({
      left: cropLeft,
      top: cropTop,
      width: cropW,
      height: cropH,
    })
    .png()
    .toFile(`${outDir}/${w.slug}.png`);

  console.log("wrote", w.slug, `${artW}x${artH}`, "at", left, top);
}

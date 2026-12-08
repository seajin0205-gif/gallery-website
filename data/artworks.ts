export type ArtworkCategory =
  | "curated"
  | "large-canvas"
  | "architectural"
  | "chronological";

export type ArtworkKind = "painting" | "sculpture";

export type Artwork = {
  slug: string;
  title: string;
  year: number;
  medium: string;
  widthCm: number;
  heightCm: number;
  depthCm?: number;
  /** Intrinsic pixel size — drives display aspect so nothing is cropped */
  imageWidth: number;
  imageHeight: number;
  category: ArtworkCategory[];
  kind: ArtworkKind;
  image: string;
  /** Close-up / mesh map. Paintings omit this and use `image`. */
  textureImage?: string;
  /** Transparent cutout for 3D sculpture meshes */
  cutoutImage?: string;
  /** Plan / moodboard accent */
  accent: string;
  /** Curated width on the gallery wall, percent of the cell */
  wallWidthPct?: number;
  /** Extra scale for a painting inside the walkable hall */
  hallScale?: number;
  curatorNote: string;
  featured?: boolean;
};

export const filterLabels: Record<ArtworkCategory | "all", string> = {
  all: "All",
  curated: "Curated",
  "large-canvas": "Large Canvas",
  architectural: "Architectural Projects",
  chronological: "Chronological",
};

export const filterKeys = [
  "all",
  "curated",
  "large-canvas",
  "architectural",
  "chronological",
] as const satisfies readonly (ArtworkCategory | "all")[];

export const artworks: Artwork[] = [
  {
    slug: "violet-impasto",
    title: "Violet Impasto",
    year: 2024,
    medium: "Oil on textured canvas",
    widthCm: 120,
    heightCm: 150,
    imageWidth: 1244,
    imageHeight: 864,
    category: ["large-canvas", "chronological"],
    kind: "painting",
    image: "/violet-impasto.png",
    wallWidthPct: 84,
    accent: "#8f75c9",
    curatorNote:
      "Yellow moves through plum like a current. Up close, the canvas weave and knife ridges become the subject.",
  },
  {
    slug: "ember-field",
    title: "Ember Field",
    year: 2024,
    medium: "Oil on canvas",
    widthCm: 280,
    heightCm: 200,
    imageWidth: 1145,
    imageHeight: 798,
    category: ["curated", "large-canvas", "chronological"],
    kind: "painting",
    image: "/ember-field.png",
    wallWidthPct: 100,
    hallScale: 1.28,
    featured: true,
    accent: "#e85d4a",
    curatorNote:
      "A warm surge of pigment — reds and yellows pressed thick enough to catch gallery light. The first work you meet in the lobby, and the measure against which the wall is read.",
  },
  {
    slug: "verdant-interval",
    title: "Verdant Interval",
    year: 2022,
    medium: "Oil and acrylic on linen",
    widthCm: 240,
    heightCm: 160,
    imageWidth: 1264,
    imageHeight: 843,
    category: ["curated", "chronological"],
    kind: "painting",
    image: "/verdant-interval.png",
    wallWidthPct: 82,
    accent: "#4fad8f",
    curatorNote:
      "Forest green holds the field — ivory light opens through the layers while deep purple gathers at the edge, kin to Violet and Ember in the same exhibition air.",
  },
  {
    slug: "silver-aperture",
    title: "Silver Aperture",
    year: 2021,
    medium: "Polished stainless steel",
    widthCm: 90,
    heightCm: 140,
    depthCm: 70,
    imageWidth: 1024,
    imageHeight: 1536,
    category: ["architectural", "curated", "chronological"],
    kind: "sculpture",
    image: "/silver-aperture.png",
    textureImage: "/silver-aperture-texture.png",
    cutoutImage: "/silver-aperture-cutout.png",
    accent: "#6a96c4",
    curatorNote:
      "A mirrored void holds the room. Reflections fold visitors into the form — scale becomes relational, not absolute.",
  },
  {
    slug: "gold-arc",
    title: "Gold Arc",
    year: 2023,
    medium: "Acrylic and metallic pigment on canvas",
    widthCm: 160,
    heightCm: 220,
    imageWidth: 928,
    imageHeight: 1151,
    category: ["curated", "large-canvas", "architectural"],
    kind: "painting",
    image: "/gold-arc.png",
    accent: "#d9a83a",
    curatorNote:
      "Black and graphite strokes gather around a single gold interval — architecture suggested by interruption rather than line.",
  },
  {
    slug: "bronze-ascent",
    title: "Bronze Ascent",
    year: 2020,
    medium: "Polished bronze",
    widthCm: 55,
    heightCm: 180,
    depthCm: 45,
    imageWidth: 1024,
    imageHeight: 1536,
    category: ["architectural", "chronological"],
    kind: "sculpture",
    image: "/bronze-ascent.png",
    textureImage: "/bronze-ascent-texture.png",
    cutoutImage: "/bronze-ascent-cutout.png",
    wallWidthPct: 68,
    accent: "#d4895a",
    curatorNote:
      "A rising ribbon of bronze — flame without fire. The vertical pull asks the body to look up before reading the label.",
  },
];

export type ArtworkSlug = (typeof artworks)[number]["slug"];

/** Surface shown in the zoom viewer and on painting meshes. */
export function artworkTexture(work: Artwork): string {
  return work.textureImage ?? work.image;
}

export const artworksBySlug: ReadonlyMap<string, Artwork> = new Map(
  artworks.map((work) => [work.slug, work]),
);

export function getArtworkBySlug(slug: string): Artwork | undefined {
  return artworksBySlug.get(slug);
}

export function formatCatalogNumber(slug: string): string {
  const index = artworks.findIndex((work) => work.slug === slug);
  return String(Math.max(index, 0) + 1).padStart(2, "0");
}

export function getFeaturedArtwork(): Artwork {
  return artworks.find((work) => work.featured) ?? artworks[0];
}

export function formatDimensions(work: Artwork): string {
  if (work.depthCm) {
    return `${work.heightCm} × ${work.widthCm} × ${work.depthCm} cm`;
  }
  return `${work.widthCm} × ${work.heightCm} cm`;
}

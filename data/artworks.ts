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
  textureImage: string;
  curatorNote: string;
  featured?: boolean;
  /** Asymmetric wall placement hints (desktop) */
  wall: {
    top: string;
    width: string;
  };
};

export const filterLabels: Record<ArtworkCategory | "all", string> = {
  all: "All",
  curated: "Curated",
  "large-canvas": "Large Canvas",
  architectural: "Architectural Projects",
  chronological: "Chronological",
};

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
    image: "/violet-v2.png",
    textureImage: "/violet-v2.png",
    curatorNote:
      "Yellow moves through plum like a current. Up close, the canvas weave and knife ridges become the subject.",
    wall: { top: "6%", width: "min(26vw, 320px)" },
  },
  {
    slug: "ember-field",
    title: "Ember Field",
    year: 2024,
    medium: "Oil on canvas",
    widthCm: 280,
    heightCm: 200,
    imageWidth: 1059,
    imageHeight: 673,
    category: ["curated", "large-canvas", "chronological"],
    kind: "painting",
    image: "/main.png",
    textureImage: "/main.png",
    featured: true,
    curatorNote:
      "A warm surge of pigment — reds and yellows pressed thick enough to catch gallery light. The first work you meet in the lobby, and the measure against which the wall is read.",
    wall: { top: "10%", width: "min(44vw, 560px)" },
  },
  {
    slug: "verdant-interval",
    title: "Verdant Interval",
    year: 2022,
    medium: "Oil and acrylic on linen",
    widthCm: 240,
    heightCm: 160,
    imageWidth: 1536,
    imageHeight: 1024,
    category: ["curated", "chronological"],
    kind: "painting",
    image: "/verdant-gallery-v8.png",
    textureImage: "/verdant-gallery-v8.png",
    curatorNote:
      "Forest and emerald hold the field — cream light rests only at the upper edge, while deep purple gathers below, kin to Violet and Ember in the same soft gallery air.",
    wall: { top: "14%", width: "min(38vw, 460px)" },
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
    image: "/silver-gallery-v3.png",
    textureImage: "/silver-v2.png",
    curatorNote:
      "A mirrored void holds the room. Reflections fold visitors into the form — scale becomes relational, not absolute.",
    wall: { top: "8%", width: "min(22vw, 280px)" },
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
    image: "/large-abstract.png",
    textureImage: "/large-abstract.png",
    curatorNote:
      "Black and graphite strokes gather around a single gold interval — architecture suggested by interruption rather than line.",
    wall: { top: "18%", width: "min(32vw, 400px)" },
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
    image: "/bronze-gallery-v4.png",
    textureImage: "/sculpture.png",
    curatorNote:
      "A rising ribbon of bronze — flame without fire. The vertical pull asks the body to look up before reading the label.",
    wall: { top: "4%", width: "min(20vw, 260px)" },
  },
];

export function getArtworkBySlug(slug: string): Artwork | undefined {
  return artworks.find((work) => work.slug === slug);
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

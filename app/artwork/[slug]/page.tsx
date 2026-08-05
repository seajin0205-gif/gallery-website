import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { ZoomViewer } from "@/components/ZoomViewer";
import { VirtualWallScene } from "@/components/VirtualWallScene";
import { VirtualHall } from "@/components/VirtualHall";
import { ExhibitionAbout } from "@/components/ExhibitionAbout";
import {
  artworks,
  formatDimensions,
  getArtworkBySlug,
} from "@/data/artworks";
import { brand } from "@/lib/brand";
import { notFound } from "next/navigation";

type ArtworkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return artworks.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: ArtworkPageProps) {
  const { slug } = await params;
  const work = getArtworkBySlug(slug);
  if (!work) return { title: "Artwork" };
  return {
    title: `${work.title} — ${brand.name}`,
    description: work.curatorNote,
  };
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { slug } = await params;
  const work = getArtworkBySlug(slug);

  if (!work) {
    notFound();
  }

  const catalogIndex =
    artworks.findIndex((entry) => entry.slug === work.slug) + 1;
  const catalogNo = String(catalogIndex).padStart(2, "0");

  return (
    <main className="min-h-[100svh] bg-white">
      <SiteNav tone="dark" />

      {/* 1) Texture zoom + exhibition catalog */}
      <div className="mx-auto grid max-w-[1600px] gap-14 px-6 pb-10 pt-28 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)] lg:gap-20 lg:px-10">
        <div className="min-w-0">
          <ZoomViewer work={work} />
        </div>

        <aside className="lg:self-start">
          <p className="text-sm tracking-[0.2em] uppercase text-muted">
            Exhibition catalog · {catalogNo}
          </p>

          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-wide text-ink md:text-5xl lg:text-[3.25rem]">
            {work.title}
          </h1>

          <p className="mt-3 text-base tracking-[0.08em] text-muted md:text-lg">
            {work.year}
            <span className="mx-2 text-ink/20" aria-hidden>
              /
            </span>
            <span className="capitalize">{work.kind}</span>
          </p>

          <dl className="mt-8 space-y-4 border-t border-ink/15 pt-8 text-base md:text-lg">
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 md:grid-cols-[9rem_1fr]">
              <dt className="tracking-[0.06em] text-muted">Medium</dt>
              <dd className="text-ink">{work.medium}</dd>
            </div>
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 md:grid-cols-[9rem_1fr]">
              <dt className="tracking-[0.06em] text-muted">Dimensions</dt>
              <dd className="text-ink">{formatDimensions(work)}</dd>
            </div>
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 md:grid-cols-[9rem_1fr]">
              <dt className="tracking-[0.06em] text-muted">Year</dt>
              <dd className="text-ink">{work.year}</dd>
            </div>
          </dl>

          <div className="mt-12 border-t border-ink/15 pt-10">
            <p className="text-sm tracking-[0.18em] uppercase text-muted">
              Curator note
            </p>
            <p className="mt-5 font-display text-lg leading-[1.55] tracking-wide text-ink md:text-xl">
              {work.curatorNote}
            </p>
          </div>

          <nav className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink/10 pt-8">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-3 border-b border-ink/30 pb-1 text-sm tracking-[0.14em] uppercase text-ink transition-colors hover:border-ink"
            >
              <span aria-hidden>←</span>
              Back to wall
            </Link>
            <Link
              href="/"
              className="text-sm tracking-[0.14em] uppercase text-muted transition-colors hover:text-ink"
            >
              Lobby
            </Link>
          </nav>
        </aside>
      </div>

      {/* 2) Directly under exhibition catalog — requested gallery scene */}
      <VirtualWallScene work={work} />

      {/* 3) Walkable 3D hall with light switch */}
      <VirtualHall currentSlug={work.slug} />

      {/* 4) Exhibition statement, floor plan, contact */}
      <ExhibitionAbout currentSlug={work.slug} />
    </main>
  );
}

import Image from "next/image";
import { Hero } from "@/components/Hero";
import { SiteNav } from "@/components/SiteNav";
import { CtaLink } from "@/components/CtaLink";
import { brand } from "@/lib/brand";

export default function Home() {
  return (
    <main className="bg-bg">
      <SiteNav tone="light" />
      <Hero />
      <section className="border-t border-ink/10 bg-bg-bright px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 md:grid-cols-2 md:gap-28 lg:gap-36">
          <div className="relative w-full">
            <Image
              src="/aura-gallery-exterior-v2026.png"
              alt="AURA gallery exterior — limestone facade with glass entry and reflecting pool"
              width={1024}
              height={682}
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={95}
              className="h-auto w-full object-cover"
              style={{
                boxShadow:
                  "0 1px 1px rgba(28,27,25,0.04), 0 8px 20px rgba(28,27,25,0.08), 0 24px 48px rgba(28,27,25,0.1)",
              }}
            />
          </div>

          <div className="flex w-full flex-col justify-center">
            <p className="text-xs tracking-[0.2em] uppercase text-accent">
              About the gallery
            </p>
            <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-wide text-ink md:text-4xl lg:text-[2.75rem]">
              A room built for looking
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
              AURA is a quiet spatial gallery where paintings and sculpture hang
              at walking pace. Works are placed with room between them — not as
              a grid of thumbnails, but as presence on a wall you move through.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
              Enter from the lobby, follow the light, and let scale assert
              itself before the label. Six works await beyond this threshold.
            </p>
            <CtaLink href="/gallery" tone="dark" className="mt-10">
              {brand.cta}
            </CtaLink>
          </div>
        </div>
      </section>
    </main>
  );
}

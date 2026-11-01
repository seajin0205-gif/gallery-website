import Image from "next/image";
import { CtaLink } from "@/components/CtaLink";
import { Kicker } from "@/components/Kicker";
import { Reveal } from "@/components/motion/Reveal";
import { brand } from "@/lib/brand";
import { artworks } from "@/data/artworks";

export function GalleryAbout() {
  return (
    <section className="border-t border-ink/10 bg-bg-bright px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 md:grid-cols-2 md:gap-28 lg:gap-36">
        <Reveal when="view" className="relative w-full">
          <Image
            src="/aura-gallery-exterior.png"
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
        </Reveal>

        <div className="flex w-full flex-col justify-center">
          <Reveal when="view">
            <Kicker className="text-accent">About the gallery</Kicker>
          </Reveal>
          <Reveal
            as="h2"
            when="view"
            delay={0.1}
            className="mt-4 font-display text-3xl font-normal leading-tight tracking-wide text-ink md:text-4xl lg:text-[2.75rem]"
          >
            A room built for looking
          </Reveal>
          <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
            AURA is a quiet spatial gallery where paintings and sculpture hang
            at walking pace. Works are placed with room between them — not as
            a grid of thumbnails, but as presence on a wall you move through.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
            Enter from the lobby, follow the light, and let scale assert
            itself before the label. {artworks.length} works await beyond this
            threshold.
          </p>
          <CtaLink href="/gallery" tone="dark" className="mt-10">
            {brand.cta}
          </CtaLink>
        </div>
      </div>
    </section>
  );
}

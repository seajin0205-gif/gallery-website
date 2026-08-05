"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FloorPlan } from "@/components/FloorPlan";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease, delay: 0.06 + i * 0.1 },
  }),
};

type Overlay = {
  title: string;
  detail: string;
  anchor: string;
};

type FeaturePanel = {
  index: string;
  title: string;
  overlays: Overlay[];
  image?: string;
  imageAlt?: string;
  objectPosition?: string;
  visual?: "image" | "floor-plan";
  tone?: "dark" | "light";
};

const features: FeaturePanel[] = [
  {
    index: "01",
    title: "3D / Depth-based Exhibition Space",
    visual: "image",
    tone: "dark",
    image: "/virtual-hall-3d.png",
    imageAlt:
      "Aura Gallery 3D virtual hall — first-person view of artworks and sculptures in space",
    objectPosition: "object-center",
    overlays: [
      {
        title: "Z-axis Navigation",
        detail:
          "Zoom and pan shift depth between works — gaze and scroll move you through space.",
        anchor: "top-[14%] left-[6%] md:left-[8%] max-w-[280px]",
      },
      {
        title: "Lighting & Shadow",
        detail:
          "Virtual spotlights respond to the cursor — light follows looking.",
        anchor: "bottom-[14%] right-[6%] md:right-[8%] max-w-[260px]",
      },
    ],
  },
  {
    index: "02",
    title: "Dynamic Artwork Viewer",
    visual: "image",
    tone: "dark",
    image: "/violet-v2.png",
    imageAlt: "Close inspection of Violet Impasto canvas texture",
    objectPosition: "object-[center_40%]",
    overlays: [
      {
        title: "High-Resolution Inspection",
        detail:
          "Lossless zoom into texture and brush detail without leaving the wall.",
        anchor: "top-[14%] right-[6%] md:right-[8%] max-w-[280px]",
      },
      {
        title: "Contextual Audio & Guide",
        detail:
          "Ambient sound and curation notes follow the viewing path.",
        anchor: "bottom-[14%] left-[6%] md:left-[8%] max-w-[280px]",
      },
    ],
  },
  {
    index: "03",
    title: "Interactive Spatial Map",
    visual: "floor-plan",
    tone: "light",
    overlays: [
      {
        title: "You Are Here",
        detail:
          "Live position on the exhibition floor plan — know where you stand in the hall.",
        anchor: "top-[12%] left-[5%] md:left-[6%] max-w-[260px]",
      },
      {
        title: "Instant Navigation",
        detail:
          "Tap a room or work on the mini-map to jump straight to that place in the space.",
        anchor: "bottom-[12%] right-[5%] md:right-[6%] max-w-[270px]",
      },
    ],
  },
];

export function KeyFeatures() {
  const prefersReduced = useReducedMotion();
  const reduceMotion = Boolean(prefersReduced);

  return (
    <section className="relative overflow-hidden bg-[var(--cs-bg)] text-[var(--cs-ink)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1920px]"
      >
        <div className="case-study-grid absolute inset-y-0 right-0 left-0 opacity-[0.35]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1920px] grid-cols-4 gap-x-5 px-6 py-20 md:grid-cols-8 md:gap-x-6 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-x-6 lg:px-14 lg:py-32 xl:px-20">
        <motion.header
          className="col-span-4 md:col-span-8 lg:col-span-12"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          custom={0}
        >
          <p className="font-sans text-[13px] tracking-[0.08em] text-[var(--cs-muted)]">
            03.
          </p>
          <p className="mt-1 font-sans text-[11px] tracking-[0.26em] text-[var(--cs-muted)] uppercase">
            Key Features &amp; Experience
          </p>
          <motion.div
            className="mt-4 h-px origin-left bg-[var(--cs-line-strong)]"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.9, ease }}
            style={{ width: 48 }}
          />
          <motion.h2
            className="mt-8 max-w-[22ch] font-display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em] text-[var(--cs-ink)]"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
          >
            Interaction that feels like walking a museum floor
          </motion.h2>
        </motion.header>

        <div className="col-span-4 mt-12 flex flex-col gap-10 md:col-span-8 md:mt-16 md:gap-12 lg:col-span-12 lg:gap-14">
          {features.map((feature, fi) => {
            const isLight = feature.tone === "light";

            return (
              <motion.article
                key={feature.index}
                className="relative"
                variants={fadeUp}
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                custom={2 + fi}
              >
                <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <p className="font-sans text-[11px] tracking-[0.22em] text-[var(--cs-muted)] uppercase">
                    Feature {feature.index}
                  </p>
                  <h3 className="font-display text-[1.25rem] tracking-[-0.01em] text-[var(--cs-ink)] md:text-[1.4rem]">
                    {feature.title}
                  </h3>
                </div>

                <div
                  className={`relative overflow-hidden ${
                    isLight
                      ? "min-h-[min(72vh,720px)] border border-[var(--cs-line)] bg-[var(--cs-product)] md:min-h-[560px]"
                      : "aspect-[16/10] bg-[#12110f] md:aspect-[21/10]"
                  }`}
                >
                  {feature.visual === "floor-plan" ? (
                    <div className="relative z-0 flex h-full items-center justify-center px-4 py-10 md:px-10 md:py-12">
                      <div className="w-full max-w-lg scale-[0.92] md:scale-100 [&_figure]:shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
                        <FloorPlan currentSlug="violet-impasto" />
                      </div>
                    </div>
                  ) : feature.image ? (
                    <Image
                      src={feature.image}
                      alt={feature.imageAlt ?? ""}
                      fill
                      sizes="(max-width: 1280px) 100vw, 1600px"
                      className={`object-cover ${feature.objectPosition ?? "object-center"}`}
                    />
                  ) : null}

                  {!isLight ? (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12110f]/70 via-[#12110f]/15 to-[#12110f]/35"
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-[#1c1b19]/[0.06]"
                    />
                  )}

                  <div
                    aria-hidden
                    className={`pointer-events-none absolute inset-[10%] border md:inset-[12%] ${
                      isLight ? "border-[#1c1b19]/12" : "border-white/15"
                    }`}
                  >
                    <span
                      className={`absolute -top-px -left-px h-4 w-4 border-t border-l ${
                        isLight ? "border-[#1c1b19]/45" : "border-white/70"
                      }`}
                    />
                    <span
                      className={`absolute -top-px -right-px h-4 w-4 border-t border-r ${
                        isLight ? "border-[#1c1b19]/45" : "border-white/70"
                      }`}
                    />
                    <span
                      className={`absolute -bottom-px -left-px h-4 w-4 border-b border-l ${
                        isLight ? "border-[#1c1b19]/45" : "border-white/70"
                      }`}
                    />
                    <span
                      className={`absolute -right-px -bottom-px h-4 w-4 border-r border-b ${
                        isLight ? "border-[#1c1b19]/45" : "border-white/70"
                      }`}
                    />
                  </div>

                  {feature.overlays.map((overlay, oi) => (
                    <motion.div
                      key={overlay.title}
                      className={`absolute z-10 ${overlay.anchor} border px-4 py-3.5 backdrop-blur-[6px] md:px-5 md:py-4 ${
                        isLight
                          ? "border-[#1c1b19]/12 bg-white/92 text-[#1c1b19]"
                          : "border-white/25 bg-[#12110f]/72"
                      }`}
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.25 + oi * 0.15,
                        duration: 0.7,
                        ease,
                      }}
                    >
                      <p
                        className={`font-sans text-[9px] tracking-[0.22em] uppercase ${
                          isLight ? "text-[#6b6862]" : "text-white/55"
                        }`}
                      >
                        {overlay.title}
                      </p>
                      <p
                        className={`mt-2 font-sans text-[12px] leading-relaxed md:text-[13px] ${
                          isLight ? "text-[#1c1b19]/85" : "text-white/90"
                        }`}
                      >
                        {overlay.detail}
                      </p>
                    </motion.div>
                  ))}

                  {feature.index === "01" ? (
                    <motion.div
                      aria-hidden
                      className="pointer-events-none absolute top-[42%] left-[12%] z-10 hidden font-sans text-[10px] tracking-[0.16em] text-white/50 uppercase md:block"
                      initial={reduceMotion ? false : { opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.55, duration: 0.6 }}
                    >
                      depth 3.2m · gaze x 0.42
                    </motion.div>
                  ) : null}

                  {feature.index === "02" ? (
                    <>
                      <motion.div
                        aria-hidden
                        className="pointer-events-none absolute top-[38%] left-[48%] z-10 h-[22%] w-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/50"
                        initial={
                          reduceMotion ? false : { opacity: 0, scale: 0.85 }
                        }
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.45, duration: 0.8, ease }}
                        style={{
                          boxShadow:
                            "0 0 0 9999px rgba(18, 17, 15, 0.28), inset 0 0 24px rgba(255,255,255,0.08)",
                        }}
                      />
                      <motion.div
                        aria-hidden
                        className="pointer-events-none absolute right-[22%] bottom-[32%] z-10 hidden h-px w-16 origin-left bg-white/40 md:block"
                        initial={reduceMotion ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.7, duration: 0.8, ease }}
                      />
                    </>
                  ) : null}

                  {feature.index === "03" ? (
                    <motion.p
                      aria-hidden
                      className="pointer-events-none absolute bottom-[18%] left-[6%] z-10 hidden font-sans text-[10px] tracking-[0.2em] text-[#6b6862] uppercase md:block"
                      initial={reduceMotion ? false : { opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.55, duration: 0.6 }}
                    >
                      Gallery product UI · Hall 12 × 18 m
                    </motion.p>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

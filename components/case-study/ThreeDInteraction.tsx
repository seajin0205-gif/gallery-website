"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { HallCameraPreset } from "@/components/virtual-hall/HallPreview";
import { LazyHallPreview } from "@/components/virtual-hall/LazyHallPreview";
import { ease, fadeUp, useCaseStudyMotion } from "./motion";

const flow = [
  "SPATIAL CONCEPT",
  "USER INPUT",
  "CAMERA / ARTWORK RESPONSE",
  "FOCUS",
] as const;

function PrototypeFrame({
  label,
  reduceMotion,
  preset,
  fallbackSrc,
  fallbackPosition = "object-center",
}: {
  label: string;
  reduceMotion: boolean;
  preset: HallCameraPreset;
  fallbackSrc: string;
  fallbackPosition?: string;
}) {
  return (
    <figure className="flex w-full flex-col">
      <p className="mb-2.5 font-sans text-[10px] tracking-[0.22em] text-[#6b6862] uppercase">
        {label}
      </p>
      <div className="relative aspect-[16/10] overflow-hidden border border-[#1c1b19]/12 bg-[#1b1b1b]">
        <Image
          src={fallbackSrc}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover ${fallbackPosition}`}
          aria-hidden
        />
        <LazyHallPreview
          preset={preset}
          reduceMotion={reduceMotion}
          className="absolute inset-0"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-[9%] border border-white/20 md:inset-[10%]"
        />
      </div>
    </figure>
  );
}

function ArtworkFrame({
  src,
  alt,
  label,
  objectPosition = "object-center",
  scaleClass = "scale-100",
  caption,
}: {
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
  scaleClass?: string;
  caption?: string;
}) {
  return (
    <figure className="flex w-full flex-col">
      <p className="mb-2.5 font-sans text-[10px] tracking-[0.22em] text-[#6b6862] uppercase">
        {label}
      </p>
      <div className="relative aspect-[16/10] overflow-hidden border border-[#1c1b19]/12 bg-[#efece6]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover ${objectPosition} ${scaleClass}`}
        />
        {caption ? (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12110f]/75 to-transparent px-4 py-3 md:px-5 md:py-4">
            <p className="font-display text-[15px] tracking-[-0.01em] text-white md:text-base">
              {caption}
            </p>
            <p className="mt-0.5 font-sans text-[10px] tracking-[0.14em] text-white/65 uppercase">
              Focus state
            </p>
          </div>
        ) : (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-[9%] border border-white/20 md:inset-[10%]"
          />
        )}
      </div>
    </figure>
  );
}

/** Focus prototype — zoomed artwork with circular pointer cursor shown */
function FocusArtworkFrame({
  src,
  alt,
  label,
  caption,
}: {
  src: string;
  alt: string;
  label: string;
  caption: string;
}) {
  return (
    <figure className="flex w-full flex-col">
      <p className="mb-2.5 font-sans text-[10px] tracking-[0.22em] text-[#6b6862] uppercase">
        {label}
      </p>
      <div className="relative aspect-[16/10] overflow-hidden border border-[#1c1b19]/12 bg-[#efece6]">
        <div
          className="absolute inset-0"
          style={{
            transform: "scale(2.45)",
            transformOrigin: "50% 50%",
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
            draggable={false}
          />
        </div>

        {/* Soft vignette so zoomed crop reads as focus */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, transparent 22%, rgba(18,17,15,0.42) 78%)",
          }}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-[#12110f]/75 to-transparent px-4 py-3 md:px-5 md:py-4">
          <p className="font-display text-[15px] tracking-[-0.01em] text-white md:text-base">
            {caption}
          </p>
          <p className="mt-0.5 font-sans text-[10px] tracking-[0.14em] text-white/65 uppercase">
            Focus state
          </p>
        </div>

        {/* Circular cursor — centered in the focus composition */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 z-[3] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/90 md:h-28 md:w-28"
          style={{
            boxShadow:
              "0 0 0 1px rgba(0,0,0,0.25), 0 0 28px rgba(255,255,255,0.2), inset 0 0 22px rgba(255,255,255,0.12)",
          }}
        >
          <span className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90" />
        </div>
      </div>
    </figure>
  );
}

export function ThreeDInteraction() {
  const reduceMotion = useCaseStudyMotion();

  return (
    <section className="relative overflow-hidden bg-[var(--cs-product)] text-[#1c1b19]">
      <div className="relative z-10 mx-auto grid max-w-[1920px] grid-cols-4 gap-x-5 px-6 py-20 md:grid-cols-8 md:gap-x-6 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-x-6 lg:px-14 lg:py-32 xl:px-20">
        <motion.header
          className="col-span-4 md:col-span-8 lg:col-span-8"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
          custom={0}
        >
          <p className="font-sans text-[11px] tracking-[0.26em] text-[#6b6862] uppercase">
            3D Interaction
          </p>
          <motion.div
            className="mt-4 h-px origin-left bg-[#1c1b19]/25"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.9, ease }}
            style={{ width: 48 }}
          />
          <motion.h2
            className="mt-8 max-w-[18ch] font-display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em]"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
          >
            From Spatial Concept to Interactive Experience
          </motion.h2>
          <p className="mt-5 max-w-[58ch] font-sans text-[18px] leading-relaxed text-[#6b6862] md:text-[19px]">
            Before building, these frames defined camera movement and focus.
            They are studies. The shipped hall is on each artwork page: hold
            to walk, drag to look.
          </p>
        </motion.header>

        {/* 01 — Navigation & Motion */}
        <motion.div
          className="col-span-4 mt-16 md:col-span-8 lg:col-span-12 lg:mt-20"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          custom={2}
        >
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
            <p className="font-sans text-[10px] tracking-[0.24em] text-[#6b6862] uppercase">
              01 — Navigation &amp; Motion
            </p>
            <p className="font-sans text-[10px] tracking-[0.18em] text-[#6b6862]/80 uppercase">
              Figma Prototype
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-5 lg:gap-6">
            <PrototypeFrame
              label="01A / Entrance"
              preset="entrance"
              reduceMotion={reduceMotion}
              fallbackSrc="/virtual-hall-3d.png"
              fallbackPosition="object-[center_58%]"
            />
            <span
              aria-hidden
              className="hidden font-sans text-sm tracking-[0.14em] text-[#1c1b19]/30 md:block"
            >
              →
            </span>
            <PrototypeFrame
              label="01B / Explore"
              preset="explore"
              reduceMotion={reduceMotion}
              fallbackSrc="/virtual-hall-3d.png"
              fallbackPosition="object-[72%_42%]"
            />
          </div>

          <div className="mt-6 max-w-[60ch]">
            <p className="font-sans text-[11px] tracking-[0.22em] text-[#1c1b19] uppercase">
              Scroll / Pointer
            </p>
            <p className="mt-2 font-sans text-[13px] tracking-[0.06em] text-[#6b6862]">
              User Input → Camera Movement → Spatial Transition
            </p>
            <p className="mt-3 font-sans text-[17px] leading-relaxed text-[#6b6862] md:text-[18px]">
              In the study, scroll and pointer stood in for walking. In the
              build, you hold to walk and drag to look.
            </p>
          </div>
        </motion.div>

        {/* 02 — Artwork Interaction */}
        <motion.div
          className="col-span-4 mt-16 md:col-span-8 lg:col-span-12 lg:mt-20"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          custom={3}
        >
          <p className="mb-5 font-sans text-[10px] tracking-[0.24em] text-[#6b6862] uppercase">
            02 — Artwork Interaction
          </p>

          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-5 lg:gap-6">
            <ArtworkFrame
              src="/violet-impasto-default.png"
              alt="Artwork default state in the hall"
              label="02A / Default"
              objectPosition="object-[center_45%]"
            />
            <div className="flex flex-col items-center gap-1">
              <span
                aria-hidden
                className="hidden font-sans text-sm tracking-[0.14em] text-[#1c1b19]/30 md:block"
              >
                →
              </span>
              <p className="font-sans text-[10px] tracking-[0.2em] text-[#6b6862] uppercase">
                Pointer
              </p>
            </div>
            <FocusArtworkFrame
              src="/violet-impasto.png"
              alt="Artwork focus state"
              label="02B / Focus"
              caption="Violet Impasto"
            />
          </div>

          <div className="mt-6 max-w-[60ch]">
            <p className="font-sans text-[13px] tracking-[0.06em] text-[#6b6862]">
              Default → Hover → Focus
            </p>
            <p className="mt-3 font-sans text-[17px] leading-relaxed text-[#6b6862] md:text-[18px]">
              The study moves attention onto one work. In the build, selecting
              a piece opens its title and a link to the detail page.
            </p>
          </div>
        </motion.div>

        {/* 03 — Interaction Flow */}
        <motion.div
          className="col-span-4 mt-16 md:col-span-8 lg:col-span-12 lg:mt-20"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          custom={4}
        >
          <p className="mb-5 font-sans text-[10px] tracking-[0.24em] text-[#6b6862] uppercase">
            03 — Interaction Flow
          </p>

          <div className="border border-[#1c1b19]/10 bg-white/50 px-5 py-8 md:px-10 md:py-10">
            <div className="mx-auto flex max-w-xl flex-col items-center gap-3">
              {flow.map((node, i) => (
                <div key={node} className="flex w-full flex-col items-center">
                  <div className="w-full max-w-sm border border-[#1c1b19]/14 bg-[var(--cs-product)] px-4 py-3 text-center">
                    <p className="font-sans text-[11px] tracking-[0.2em] text-[#1c1b19] uppercase md:text-[12px]">
                      {node}
                    </p>
                  </div>
                  {i < flow.length - 1 ? (
                    <span
                      aria-hidden
                      className="mt-3 font-sans text-sm text-[#1c1b19]/30"
                    >
                      ↓
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            <p className="mx-auto mt-8 max-w-[48ch] text-center font-sans text-[12px] tracking-[0.14em] text-[#6b6862] uppercase">
              Entrance → Explore → Artwork Focus
            </p>
            <p className="mx-auto mt-4 max-w-[56ch] text-center font-sans text-[17px] leading-relaxed text-[#6b6862] md:text-[18px]">
              The prototype treats entrance, exploration, and focus as one
              sequence. That sequence is what the hall implements.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

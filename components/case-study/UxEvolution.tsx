"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: 0.05 + i * 0.08 },
  }),
};

const moodboard = [
  { src: "/aura-gallery-exterior.png", alt: "Gallery exterior" },
  { src: "/violet-gallery-v1.png", alt: "White cube wall" },
  { src: "/silver-gallery-v3.png", alt: "Sculpture in hall" },
  { src: "/bronze-gallery-v3.png", alt: "Museum lighting" },
  { src: "/verdant.png", alt: "Abstract field" },
  { src: "/large-abstract.png", alt: "Large canvas" },
  { src: "/violet-v2.png", alt: "Impasto texture" },
  { src: "/virtual-hall-3d.png", alt: "Virtual hall reference" },
] as const;

const wireframes = [
  {
    stage: "Low-Fi",
    label: "Structure",
    detail: "Blocks · flow · rooms",
  },
  {
    stage: "Mid-Fi",
    label: "Layout",
    detail: "Grid · captions · nav",
  },
  {
    stage: "High-Fi",
    label: "Polish",
    detail: "Type · light · motion",
  },
] as const;

const devices = [
  { name: "Desktop", width: "w-full", aspect: "aspect-[16/10]", frame: "px-2 pt-2 pb-2" },
  { name: "Tablet", width: "w-[78%]", aspect: "aspect-[3/4]", frame: "px-1.5 pt-1.5 pb-1.5" },
  { name: "Mobile", width: "w-[42%]", aspect: "aspect-[9/16]", frame: "px-1 pt-1 pb-1" },
] as const;

function WhiteCubeSketch() {
  return (
    <svg
      viewBox="0 0 320 240"
      className="h-full w-full text-[var(--cs-ink)]"
      role="img"
      aria-label="Hand-drawn white cube gallery layout sketch"
    >
      {/* Paper grain feel via soft rect */}
      <rect width="320" height="240" fill="#F3F1EC" />
      {/* Outer room — slightly imperfect lines */}
      <path
        d="M42 48h228v148H42z"
        fill="none"
        stroke="#1E1E1E"
        strokeWidth="1.4"
        opacity="0.75"
      />
      <path
        d="M44 50h224"
        fill="none"
        stroke="#1E1E1E"
        strokeWidth="0.8"
        opacity="0.35"
      />
      {/* Entry notch */}
      <path
        d="M148 48v-8M172 40v8"
        stroke="#1E1E1E"
        strokeWidth="1.3"
        opacity="0.7"
      />
      <text
        x="160"
        y="34"
        textAnchor="middle"
        fill="#1E1E1E"
        style={{ fontSize: 8, letterSpacing: "0.16em", fontFamily: "system-ui" }}
        opacity="0.45"
      >
        ENTRY
      </text>
      {/* Circulation path — loose curve */}
      <path
        d="M160 56c-6 28 10 42-2 70s8 40 4 62"
        fill="none"
        stroke="#1E1E1E"
        strokeWidth="1"
        strokeDasharray="3 4"
        opacity="0.4"
      />
      {/* Wall works as rough rectangles */}
      <rect x="52" y="78" width="18" height="36" fill="none" stroke="#1E1E1E" strokeWidth="1.1" opacity="0.65" />
      <rect x="52" y="138" width="18" height="28" fill="none" stroke="#1E1E1E" strokeWidth="1.1" opacity="0.65" />
      <rect x="250" y="72" width="16" height="42" fill="none" stroke="#1E1E1E" strokeWidth="1.1" opacity="0.65" />
      <rect x="250" y="140" width="16" height="32" fill="none" stroke="#1E1E1E" strokeWidth="1.1" opacity="0.65" />
      {/* Sculptures */}
      <circle cx="110" cy="150" r="7" fill="none" stroke="#1E1E1E" strokeWidth="1.1" opacity="0.6" />
      <circle cx="210" cy="118" r="9" fill="none" stroke="#1E1E1E" strokeWidth="1.1" opacity="0.6" />
      {/* Annotations */}
      <text x="56" y="70" fill="#1E1E1E" style={{ fontSize: 7, letterSpacing: "0.08em", fontFamily: "system-ui" }} opacity="0.4">
        WALL A
      </text>
      <text x="232" y="66" fill="#1E1E1E" style={{ fontSize: 7, letterSpacing: "0.08em", fontFamily: "system-ui" }} opacity="0.4">
        WALL B
      </text>
      <text x="98" y="176" fill="#1E1E1E" style={{ fontSize: 7, letterSpacing: "0.08em", fontFamily: "system-ui" }} opacity="0.4">
        SCULPT
      </text>
      <text x="46" y="220" fill="#1E1E1E" style={{ fontSize: 8, letterSpacing: "0.14em", fontFamily: "system-ui" }} opacity="0.35">
        WHITE CUBE · PLAN SKETCH
      </text>
    </svg>
  );
}

function WireframePanel({
  stage,
  fidelity,
}: {
  stage: string;
  fidelity: "low" | "mid" | "high";
}) {
  return (
    <div className="flex h-full flex-col border border-[var(--cs-line)] bg-[var(--cs-surface)]">
      <div className="flex items-center gap-1.5 border-b border-[var(--cs-line)] px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--cs-line)]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--cs-line)]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--cs-line)]" />
        <span className="ml-2 font-sans text-[9px] tracking-[0.16em] text-[var(--cs-muted)] uppercase">
          {stage}
        </span>
      </div>
      <div className="relative flex-1 p-3 md:p-4">
        {fidelity === "low" ? (
          <div className="flex h-full flex-col gap-2">
            <div className="h-3 w-1/3 bg-[var(--cs-line)]" />
            <div className="grid flex-1 grid-cols-3 gap-2">
              <div className="bg-[var(--cs-line)]" />
              <div className="bg-[var(--cs-line)]" />
              <div className="bg-[var(--cs-line)]" />
            </div>
            <div className="h-2 w-2/3 bg-[var(--cs-line)]" />
          </div>
        ) : null}
        {fidelity === "mid" ? (
          <div className="flex h-full flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-16 bg-[var(--cs-line)]" />
              <div className="h-2 w-10 bg-[var(--cs-line)]" />
            </div>
            <div className="grid flex-1 grid-cols-[1.2fr_0.8fr] gap-2">
              <div className="border border-[var(--cs-line)] bg-[var(--cs-bg-elevated)]" />
              <div className="flex flex-col gap-2">
                <div className="h-2 w-full bg-[var(--cs-line)]" />
                <div className="h-2 w-4/5 bg-[var(--cs-line)]" />
                <div className="mt-auto h-6 w-20 border border-[var(--cs-line-strong)]" />
              </div>
            </div>
          </div>
        ) : null}
        {fidelity === "high" ? (
          <div className="relative flex h-full flex-col overflow-hidden bg-[#12110f]">
            <div className="absolute inset-0">
              <Image
                src="/aura-gallery-exterior.png"
                alt=""
                fill
                sizes="280px"
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12110f]/80 via-transparent to-[#12110f]/30" />
            </div>
            <div className="relative mt-auto p-3">
              <p className="font-display text-sm text-white">Aura Gallery</p>
              <p className="mt-1 font-sans text-[9px] tracking-[0.12em] text-white/60 uppercase">
                Enter the space
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function UxEvolution() {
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
            05.
          </p>
          <p className="mt-1 font-sans text-[11px] tracking-[0.26em] text-[var(--cs-muted)] uppercase">
            UI / UX Evolution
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
            className="mt-8 max-w-[20ch] font-display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em]"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
          >
            From white cube to interactive space
          </motion.h2>
        </motion.header>

        {/* Ideation */}
        <motion.div
          className="col-span-4 mt-14 md:col-span-8 lg:col-span-12 lg:mt-16"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          custom={2}
        >
          <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
            Ideation &amp; Moodboard
          </p>
          <p className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed text-[var(--cs-muted)]">
            Analysis of the physical art gallery floor plan (White Cube) and
            sketching of virtual layouts — offline museum pacing rewritten for
            the web.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Moodboard collage */}
            <div className="lg:col-span-7">
              <p className="mb-3 font-sans text-[10px] tracking-[0.2em] text-[var(--cs-muted)] uppercase">
                Moodboard
              </p>
              <div className="grid grid-cols-4 grid-rows-2 gap-1.5 md:gap-2">
                {moodboard.map((img, i) => (
                  <div
                    key={img.src}
                    className={`relative overflow-hidden bg-[var(--cs-bg-elevated)] ${
                      i === 0 || i === 5
                        ? "col-span-2 aspect-[4/3]"
                        : "aspect-square"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 40vw, 18vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* White Cube Sketch */}
            <div className="lg:col-span-5">
              <p className="mb-3 font-sans text-[10px] tracking-[0.2em] text-[var(--cs-muted)] uppercase">
                White Cube Sketch
              </p>
              <div className="aspect-[4/3] overflow-hidden border border-[var(--cs-line)]">
                <WhiteCubeSketch />
              </div>
            </div>
          </div>

          {/* Process flow */}
          <div className="mt-8 flex flex-wrap items-center gap-3 md:gap-4">
            <span className="border border-[var(--cs-line)] bg-[var(--cs-surface)] px-4 py-2.5 font-sans text-[12px] tracking-[0.06em] text-[var(--cs-ink)]">
              Offline Museum Analysis
            </span>
            <span aria-hidden className="text-[var(--cs-ink)]/40">
              ↓
            </span>
            <span className="border border-[var(--cs-ink)] bg-[var(--cs-ink)] px-4 py-2.5 font-sans text-[12px] tracking-[0.06em] text-[var(--cs-bg)]">
              Gallery Layout Planning
            </span>
          </div>
        </motion.div>

        {/* Wireframe fidelity */}
        <motion.div
          className="col-span-4 mt-16 md:col-span-8 lg:col-span-12 lg:mt-20"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          custom={3}
        >
          <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
            Wireframe
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
            {wireframes.map((wf, i) => (
              <div key={wf.stage} className="flex flex-col">
                <div className="mb-3 flex items-baseline justify-between gap-2">
                  <div>
                    <p className="font-display text-lg tracking-[-0.01em]">
                      {wf.stage}
                    </p>
                    <p className="mt-0.5 font-sans text-[12px] text-[var(--cs-muted)]">
                      {wf.label} — {wf.detail}
                    </p>
                  </div>
                  {i < wireframes.length - 1 ? (
                    <span
                      aria-hidden
                      className="hidden font-sans text-[var(--cs-ink)]/35 sm:inline"
                    >
                      →
                    </span>
                  ) : null}
                </div>
                <div className="aspect-[4/3]">
                  <WireframePanel
                    stage={wf.stage}
                    fidelity={
                      i === 0 ? "low" : i === 1 ? "mid" : "high"
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Responsive */}
        <motion.div
          className="col-span-4 mt-16 md:col-span-8 lg:col-span-12 lg:mt-20"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          custom={4}
        >
          <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
            Responsive Design
          </p>
          <p className="mt-3 max-w-[48ch] font-sans text-[14px] leading-relaxed text-[var(--cs-muted)]">
            Figma Auto Layout and a component matrix — one responsive grid
            system spanning mobile, tablet, and desktop.
          </p>

          <div className="mt-8 flex items-end justify-center gap-4 md:gap-8 lg:gap-12">
            {devices.map((device) => (
              <div
                key={device.name}
                className={`flex flex-col items-center ${device.width}`}
              >
                <p className="mb-3 font-sans text-[10px] tracking-[0.2em] text-[var(--cs-muted)] uppercase">
                  {device.name}
                </p>
                <div
                  className={`w-full border border-[var(--cs-line-strong)] bg-[#12110f] ${device.frame}`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#2A2825] ${device.aspect}`}
                  >
                    <Image
                      src="/aura-gallery-exterior.png"
                      alt={`Aura Gallery on ${device.name}`}
                      fill
                      sizes="(max-width: 768px) 40vw, 28vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12110f]/75 to-transparent p-2 md:p-3">
                      <p className="font-display text-[clamp(0.65rem,1.5vw,1rem)] text-white">
                        Aura
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Prototype → Development */}
        <motion.div
          className="col-span-4 mt-16 md:col-span-8 lg:col-span-12 lg:mt-20"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          custom={5}
        >
          <p className="font-sans text-[10px] tracking-[0.24em] text-[var(--cs-muted)] uppercase">
            Prototype → Development
          </p>
          <p className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed text-[var(--cs-muted)]">
            Animation concepts from Figma brought into real React / CSS
            interaction — prototype intent, production fidelity.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6">
            {/* Figma Prototype */}
            <div>
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <p className="font-display text-lg tracking-[-0.01em]">
                  Figma Prototype
                </p>
                <p className="font-sans text-[10px] tracking-[0.18em] text-[var(--cs-muted)] uppercase">
                  Animation
                </p>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden border border-[var(--cs-line)] bg-[var(--cs-bg-elevated)]">
                {/* Stylized prototype frame */}
                <div className="absolute inset-0 p-5 md:p-7">
                  <div className="flex h-full flex-col border border-dashed border-[var(--cs-line-strong)] bg-[var(--cs-surface)]/60 p-4">
                    <div className="flex gap-2">
                      <div className="h-2 w-12 bg-[var(--cs-line)]" />
                      <div className="h-2 w-8 bg-[var(--cs-line)]" />
                    </div>
                    <div className="mt-4 grid flex-1 grid-cols-3 gap-2">
                      <div className="border border-[var(--cs-line)] bg-[var(--cs-bg)]" />
                      <div className="border border-[var(--cs-line)] bg-[var(--cs-bg)]" />
                      <div className="border border-[var(--cs-line)] bg-[var(--cs-bg)]" />
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <motion.div
                        className="h-1 flex-1 origin-left bg-[#12110f]/35"
                        animate={
                          reduceMotion
                            ? undefined
                            : { scaleX: [0.35, 1, 0.35] }
                        }
                        transition={{
                          duration: 2.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                      <span className="font-sans text-[9px] tracking-[0.14em] text-[var(--cs-muted)] uppercase">
                        Proto motion
                      </span>
                    </div>
                  </div>
                </div>
                <div className="pointer-events-none absolute top-3 right-3 border border-[var(--cs-line-strong)] bg-[var(--cs-surface)]/90 px-2 py-1 font-sans text-[9px] tracking-[0.16em] text-[var(--cs-muted)] uppercase">
                  Figma
                </div>
              </div>
            </div>

            <div className="hidden items-center justify-center md:flex">
              <span className="font-sans text-sm tracking-[0.12em] text-[var(--cs-ink)]/40">
                →
              </span>
            </div>

            {/* React Website */}
            <div>
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <p className="font-display text-lg tracking-[-0.01em]">
                  React Website
                </p>
                <p className="font-sans text-[10px] tracking-[0.18em] text-[var(--cs-muted)] uppercase">
                  Real Interaction
                </p>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden border border-[var(--cs-line-strong)] bg-[#12110f]">
                <Image
                  src="/virtual-hall-3d.png"
                  alt="Implemented Aura Gallery virtual hall"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute top-3 right-3 border border-white/25 bg-[#12110f]/75 px-2 py-1 font-sans text-[9px] tracking-[0.16em] text-white/70 uppercase backdrop-blur-sm">
                  React / CSS
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12110f]/70 to-transparent px-4 py-3">
                  <p className="font-sans text-[11px] tracking-[0.08em] text-white/80">
                    60fps walk · drag to look · live light modes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

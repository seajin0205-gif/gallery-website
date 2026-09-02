"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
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

const HeroHallPreview = dynamic(
  () =>
    import("@/components/virtual-hall/HeroHallPreview").then(
      (m) => m.HeroHallPreview,
    ),
  { ssr: false },
);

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
  visual?: "image" | "floor-plan" | "hall-preview";
  tone?: "dark" | "light";
};

const features: FeaturePanel[] = [
  {
    index: "01",
    title: "3D / Depth-based Exhibition Space",
    visual: "hall-preview",
    tone: "dark",
    image: "/virtual-hall-3d.png",
    imageAlt:
      "Aura Gallery 3D virtual hall — first-person view of artworks and sculptures in space",
    overlays: [
      {
        title: "Z-axis Navigation",
        detail:
          "줌과 팬으로 작품 간 깊이를 전환합니다. 시선과 스크롤이 공간을 이동합니다.",
        anchor: "top-[14%] left-[6%] md:left-[8%] max-w-[280px]",
      },
      {
        title: "Lighting & Shadow",
        detail:
          "가상 스포트라이트가 커서에 반응합니다. 빛이 시선을 따릅니다.",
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
          "벽을 떠나지 않고도 질감과 붓질을 손실 없이 확대해 살펴봅니다.",
        anchor: "top-[14%] right-[6%] md:right-[8%] max-w-[280px]",
      },
      {
        title: "Contextual Audio & Guide",
        detail:
          "앰비언트 사운드와 큐레이션 노트가 관람 경로를 따라갑니다.",
        anchor: "bottom-[14%] left-[6%] md:left-[8%] max-w-[280px]",
      },
    ],
  },
  {
    index: "03",
    title: "Interactive Spatial Map",
    visual: "floor-plan",
    tone: "dark",
    overlays: [],
  },
];

const floorPlanCallouts = [
  {
    id: "here",
    title: "You Are Here",
    detail:
      "전시장 평면도에 실시간 위치를 표시해, 홀에서 어디에 서 있는지 알 수 있습니다.",
    side: "left" as const,
  },
  {
    id: "nav",
    title: "Instant Navigation",
    detail:
      "미니맵에서 방이나 작품을 탭하면 해당 공간으로 바로 이동합니다.",
    side: "right" as const,
  },
] as const;

type LeaderPath = {
  id: string;
  d: string;
  end: { x: number; y: number };
};

function pct(n: number, total: number) {
  return total > 0 ? (n / total) * 100 : 0;
}

/** Orthogonal leader from callout edge to plan marker, in viewBox % coords. */
function elbowPath(
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  side: "left" | "right",
) {
  const midX =
    side === "left"
      ? fromX + (toX - fromX) * 0.72
      : fromX - (fromX - toX) * 0.72;
  return `M ${fromX.toFixed(2)} ${fromY.toFixed(2)} H ${midX.toFixed(2)} V ${toY.toFixed(2)} H ${toX.toFixed(2)}`;
}

function FloorPlanDiagram({ reduceMotion }: { reduceMotion: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<LeaderPath[]>([]);

  const measure = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const rootBox = root.getBoundingClientRect();
    if (rootBox.width < 8 || rootBox.height < 8) return;

    const next: LeaderPath[] = [];
    for (const callout of floorPlanCallouts) {
      const box = root.querySelector(
        `[data-callout="${callout.id}"]`,
      ) as HTMLElement | null;
      const target = root.querySelector(
        `[data-plan-anchor="${callout.id}"]`,
      ) as SVGGraphicsElement | null;
      if (!box || !target) continue;

      const b = box.getBoundingClientRect();
      const t = target.getBoundingClientRect();
      if (b.width < 1 || t.width < 1) continue;

      const fromX = pct(
        (callout.side === "left" ? b.right : b.left) - rootBox.left,
        rootBox.width,
      );
      const fromY = pct(b.top + b.height * 0.5 - rootBox.top, rootBox.height);
      const toX = pct(t.left + t.width * 0.5 - rootBox.left, rootBox.width);
      const toY = pct(t.top + t.height * 0.5 - rootBox.top, rootBox.height);

      next.push({
        id: callout.id,
        d: elbowPath(fromX, fromY, toX, toY, callout.side),
        end: { x: toX, y: toY },
      });
    }

    if (next.length === 0) return;
    setPaths((prev) => {
      if (
        prev.length === next.length &&
        prev.every((p, i) => p.d === next[i]?.d)
      ) {
        return prev;
      }
      return next;
    });
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    measure();

    const ro = new ResizeObserver(() => measure());
    ro.observe(root);
    const mo = new MutationObserver(() => {
      window.requestAnimationFrame(measure);
    });
    mo.observe(root, { childList: true, subtree: true });
    window.addEventListener("resize", measure);

    const frames = [0, 1, 2, 3].map((i) =>
      window.setTimeout(measure, 50 + i * 120),
    );
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", measure);
      frames.forEach((id) => window.clearTimeout(id));
    };
  }, [measure]);

  return (
    <div
      ref={rootRef}
      className="relative grid w-full max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)_minmax(0,220px)] md:gap-5 lg:gap-8"
    >
      {floorPlanCallouts.map((callout, ci) => (
        <motion.div
          key={callout.id}
          data-callout={callout.id}
          className={`relative z-10 border border-white/25 bg-[var(--cs-bg)]/80 px-4 py-3.5 backdrop-blur-[6px] md:px-5 md:py-4 ${
            callout.side === "left"
              ? "md:col-start-1 md:row-start-1 md:self-start md:mt-[16%]"
              : "md:col-start-3 md:row-start-1 md:self-end md:mb-[20%]"
          }`}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.25 + ci * 0.15,
            duration: 0.7,
            ease,
          }}
        >
          <p className="font-sans text-[9px] tracking-[0.22em] text-white/55 uppercase">
            {callout.title}
          </p>
          <p className="mt-2 font-sans text-[14px] leading-relaxed text-white/90 md:text-[15px]">
            {callout.detail}
          </p>
        </motion.div>
      ))}

      <div className="relative z-0 md:col-start-2 md:row-start-1">
        <div className="mx-auto w-full max-w-lg">
          <FloorPlan currentSlug="violet-impasto" variant="case-study" />
        </div>
      </div>

      <svg
        aria-hidden
        data-leader-count={paths.length}
        className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full overflow-visible md:block"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {paths.map((p, i) => (
          <g key={p.id}>
            <motion.path
              d={p.d}
              fill="none"
              stroke="rgba(245,245,245,0.7)"
              strokeWidth={1.15}
              strokeLinecap="square"
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.7, ease }}
            />
            <circle
              cx={p.end.x}
              cy={p.end.y}
              r={1.35}
              fill="none"
              stroke="rgba(200,169,126,0.95)"
              strokeWidth={0.35}
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={p.end.x}
              cy={p.end.y}
              r={0.5}
              fill="rgba(200,169,126,1)"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function KeyFeatures() {
  const prefersReduced = useReducedMotion();
  const reduceMotion = Boolean(prefersReduced);

  return (
    <section className="relative overflow-hidden bg-[var(--cs-section)] text-[var(--cs-ink)]">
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
                  className={`relative ${
                    feature.visual === "floor-plan"
                      ? "min-h-[min(72vh,720px)] overflow-visible bg-[var(--cs-section)] md:min-h-[560px]"
                      : isLight
                        ? "min-h-[min(72vh,720px)] overflow-hidden border border-[var(--cs-line)] bg-[var(--cs-product)] md:min-h-[560px]"
                        : "aspect-[16/10] overflow-hidden bg-[var(--cs-bg)] md:aspect-[16/9]"
                  }`}
                >
                  {feature.visual === "floor-plan" ? (
                    <div className="relative z-0 flex h-full items-center justify-center overflow-visible px-4 py-10 md:px-6 md:py-12 lg:px-10">
                      <FloorPlanDiagram reduceMotion={reduceMotion} />
                    </div>
                  ) : feature.visual === "hall-preview" ? (
                    <div className="absolute inset-0">
                      {feature.image ? (
                        <Image
                          src={feature.image}
                          alt={feature.imageAlt ?? ""}
                          fill
                          sizes="(max-width: 1280px) 100vw, 1600px"
                          className="object-cover object-[center_48%]"
                          aria-hidden
                        />
                      ) : null}
                      <HeroHallPreview
                        reduceMotion={reduceMotion}
                        className="absolute inset-0"
                      />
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

                  {!isLight && feature.visual !== "floor-plan" ? (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--cs-bg)]/55 via-[var(--cs-bg)]/10 to-[var(--cs-bg)]/25"
                    />
                  ) : isLight ? (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-[#1c1b19]/[0.06]"
                    />
                  ) : null}

                  {feature.visual !== "floor-plan" ? (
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
                  ) : null}

                  {feature.overlays.map((overlay, oi) => (
                    <motion.div
                      key={overlay.title}
                      className={`absolute z-10 ${overlay.anchor} border px-4 py-3.5 backdrop-blur-[6px] md:px-5 md:py-4 ${
                        isLight
                          ? "border-[#1c1b19]/12 bg-white/92 text-[#1c1b19]"
                          : "border-white/25 bg-[var(--cs-bg)]/72"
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
                        className={`mt-2 font-sans text-[14px] leading-relaxed md:text-[15px] ${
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

"use client";

import Link from "next/link";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { motion } from "framer-motion";
import { FloorPlan } from "@/components/virtual-hall/FloorPlan";
import { FeatureAutoplay, FeatureZoomDemo } from "./FeatureDemos";
import { ease, fadeUp, useCaseStudyMotion } from "./motion";

type Overlay = {
  title: string;
  detail: string;
  anchor: string;
};

type FeaturePanel = {
  index: string;
  title: string;
  status: string;
  overlays: Overlay[];
  image?: string;
  imageAlt?: string;
  objectPosition?: string;
  visual?: "image" | "floor-plan" | "zoom";
  tone?: "dark" | "light";
};

const features: FeaturePanel[] = [
  {
    index: "01",
    title: "Dynamic Artwork Viewer",
    status: "Live",
    visual: "zoom",
    tone: "light",
    overlays: [
      {
        title: "High-Resolution Inspection",
        detail:
          "Click the work, then move the pointer. The image scales from that point with a transform.",
        anchor: "",
      },
      {
        title: "This demo is the zoom",
        detail:
          "Selecting a work inside the hall is on the artwork page. An audio guide is not in this build.",
        anchor: "",
      },
    ],
  },
  {
    index: "02",
    title: "Spatial Plan",
    status: "Diagram",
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
      "The drawing marks where the current work hangs. On this page it is pinned to Violet Impasto. It does not follow the camera.",
    side: "left" as const,
  },
  {
    id: "nav",
    title: "Drawing only",
    detail:
      "A measured plan of the 12 × 18 m hall. It does not move you. Walking stays in the 3D hall.",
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
  const reduceMotion = useCaseStudyMotion();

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
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-3 border border-[var(--cs-line-strong)] px-6 py-3 font-sans text-[11px] tracking-[0.2em] text-[var(--cs-ink)] uppercase transition-colors duration-300 hover:border-[var(--cs-ink)] hover:bg-[var(--cs-ink)] hover:text-[var(--cs-bg)]"
            >
              Live gallery
            </Link>
            <Link
              href="/artwork/violet-impasto#virtual-hall"
              className="inline-flex items-center gap-3 border border-[var(--cs-line)] px-6 py-3 font-sans text-[11px] tracking-[0.2em] text-[var(--cs-muted)] uppercase transition-colors duration-300 hover:border-[var(--cs-ink)] hover:text-[var(--cs-ink)]"
            >
              Hall and zoom
            </Link>
          </div>
        </motion.header>

        <div className="col-span-4 mt-12 flex flex-col gap-10 md:col-span-8 md:mt-16 md:gap-12 lg:col-span-12 lg:gap-14">
          <motion.article
            className="relative"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="font-sans text-[11px] tracking-[0.22em] text-[var(--cs-muted)] uppercase">
                Autoplay
              </p>
              <h3 className="font-display text-[1.25rem] tracking-[-0.01em] text-[var(--cs-ink)] md:text-[1.4rem]">
                A walk around the six works
              </h3>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-[var(--cs-bg)] md:aspect-[16/9]">
              <FeatureAutoplay reduceMotion={reduceMotion} />
            </div>
            <p className="mt-4 max-w-[62ch] font-sans text-[15px] leading-relaxed text-[var(--cs-muted)]">
              The view walks the floor at a slow pace, the way a hold moves you
              through the hall, and stops in front of each work.
            </p>
          </motion.article>

          {features.map((feature, fi) => {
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
                    Feature {feature.index} · {feature.status}
                  </p>
                  <h3 className="font-display text-[1.25rem] tracking-[-0.01em] text-[var(--cs-ink)] md:text-[1.4rem]">
                    {feature.title}
                  </h3>
                </div>

                <div
                  className={`relative ${
                    feature.visual === "floor-plan"
                      ? "min-h-[min(72vh,720px)] overflow-visible bg-[var(--cs-section)] md:min-h-[560px]"
                      : feature.visual === "zoom"
                        ? "overflow-hidden border border-[var(--cs-line)]"
                        : "aspect-[16/10] overflow-hidden bg-[var(--cs-bg)] md:aspect-[16/9]"
                  }`}
                >
                  {feature.visual === "floor-plan" ? (
                    <div className="relative z-0 flex h-full items-center justify-center overflow-visible px-4 py-10 md:px-6 md:py-12 lg:px-10">
                      <FloorPlanDiagram reduceMotion={reduceMotion} />
                    </div>
                  ) : feature.visual === "zoom" ? (
                    <FeatureZoomDemo />
                  ) : null}
                </div>

                {feature.visual === "zoom" ? (
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {feature.overlays.map((overlay, oi) => (
                      <motion.div
                        key={overlay.title}
                        className="border border-[var(--cs-line)] bg-[var(--cs-surface)] px-5 py-4"
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: 0.15 + oi * 0.1,
                          duration: 0.7,
                          ease,
                        }}
                      >
                        <p className="font-sans text-[9px] tracking-[0.22em] text-[var(--cs-muted)] uppercase">
                          {overlay.title}
                        </p>
                        <p className="mt-2 font-sans text-[14px] leading-relaxed text-[var(--cs-ink)]/85 md:text-[15px]">
                          {overlay.detail}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

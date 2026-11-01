"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import type { Artwork } from "@/data/artworks";

type EntranceTransitionProps = {
  featured: Artwork;
  hall: Artwork[];
  onComplete: () => void;
};

const EASE = [0.7, 0.02, 0.2, 1] as const;

type FramePlacement = {
  x: string;
  y: string;
  z: number;
  rotateY: number;
  width: string;
};

const HALL: FramePlacement[] = [
  { x: "-36vw", y: "4vh", z: -560, rotateY: 20, width: "clamp(200px, 32vw, 440px)" },
  { x: "38vw", y: "-2vh", z: -920, rotateY: -16, width: "clamp(190px, 28vw, 400px)" },
  { x: "4vw", y: "8vh", z: -1280, rotateY: 4, width: "clamp(170px, 24vw, 340px)" },
];

function ArtworkFrame({
  work,
  placement,
  portal = false,
}: {
  work: Artwork;
  placement?: FramePlacement;
  portal?: boolean;
}) {
  const transform = portal
    ? "translate3d(-50%, -50%, 0)"
    : `translate3d(-50%, -50%, 0) translate3d(${placement?.x}, ${placement?.y}, ${placement?.z}px) rotateY(${placement?.rotateY}deg)`;

  return (
    <div
      className={
        portal
          ? "absolute left-1/2 top-[46%] w-[min(84vw,1040px)]"
          : "absolute left-1/2 top-[46%]"
      }
      style={{
        width: portal ? undefined : placement?.width,
        transform,
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
      }}
    >
      <img
        src={work.image}
        alt={portal ? work.title : ""}
        draggable={false}
        className="block h-auto w-full shadow-[0_28px_70px_rgba(0,0,0,0.42)]"
      />
    </div>
  );
}

/**
 * A preserve-3d dolly: the featured frame fills the view, then the camera
 * passes through it into a shallow hall and hands off to /gallery.
 * CSS transforms only — no second WebGL context.
 */
export function EntranceTransition({
  featured,
  hall,
  onComplete,
}: EntranceTransitionProps) {
  const z = useMotionValue(80);
  const rotateX = useMotionValue(7);
  const onCompleteRef = useRef(onComplete);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const travel = desktop ? 1580 : 1200;
    const seconds = desktop ? 2.7 : 2.3;

    const dolly = animate(z, travel, { duration: seconds, ease: EASE });
    const level = animate(rotateX, 1.2, {
      duration: seconds * 0.72,
      ease: EASE,
    });
    const fadeTimer = window.setTimeout(() => setFading(true), seconds * 1000 - 520);
    const doneTimer = window.setTimeout(() => onCompleteRef.current(), seconds * 1000 + 40);

    return () => {
      dolly.stop();
      level.stop();
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [rotateX, z]);

  return (
    <div
      className="fixed inset-0 z-[70] overflow-hidden bg-[#14120f]"
      role="status"
      aria-live="polite"
      aria-label="Entering the gallery"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, #2a241c 0%, #14120f 62%)",
        }}
        aria-hidden
      />

      <div
        className="absolute inset-0"
        style={{ perspective: "1180px", perspectiveOrigin: "50% 44%" }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d", z, rotateX }}
        >
          <ArtworkFrame work={featured} portal />
          {hall.map((work, index) => (
            <ArtworkFrame
              key={work.slug}
              work={work}
              placement={HALL[index] ?? HALL[HALL.length - 1]}
            />
          ))}
          <div
            aria-hidden
            className="absolute left-1/2 top-[78%] h-[70vw] w-[150vw]"
            style={{
              transform:
                "translate3d(-50%, -50%, -480px) rotateX(68deg)",
              background:
                "linear-gradient(to bottom, rgba(244,240,232,0.14), rgba(244,240,232,0) 68%)",
            }}
          />
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 46%, transparent 36%, rgba(18,17,15,0.5) 100%)",
        }}
        aria-hidden
      />

      <motion.div
        className="pointer-events-none absolute inset-0 bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: fading ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        aria-hidden
      />
    </div>
  );
}

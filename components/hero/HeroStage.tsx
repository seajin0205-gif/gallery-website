"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { usePointerFx } from "@/lib/usePointerFx";

const SPRING = { type: "spring" as const, stiffness: 62, damping: 16, mass: 0.9 };
const MAX_TILT = 15;

type HeroStageProps = {
  src: string;
  alt: string;
  play: boolean;
  reduceMotion: boolean;
  scrollTilt: MotionValue<number>;
  scrollFade: MotionValue<number>;
  scrollScale: MotionValue<number>;
};

export function HeroStage({
  src,
  alt,
  play,
  reduceMotion,
  scrollTilt,
  scrollFade,
  scrollScale,
}: HeroStageProps) {
  const pointerFx = usePointerFx();
  const stageRef = useRef<HTMLDivElement>(null);
  const played = useRef(false);

  const entranceX = useMotionValue(reduceMotion ? 0 : 25);
  const entranceY = useMotionValue(reduceMotion ? 0 : -15);
  const entranceScale = useMotionValue(reduceMotion ? 1 : 0.85);
  const entranceZ = useMotionValue(reduceMotion ? 0 : -100);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(
    [entranceX, mouseY, scrollTilt],
    ([enter, pointer, scroll]) =>
      Number(enter) + Number(pointer) + Number(scroll),
  );
  const rotateY = useTransform(
    [entranceY, mouseX],
    ([enter, pointer]) => Number(enter) + Number(pointer),
  );
  const scale = useTransform(
    [entranceScale, scrollScale],
    ([enter, scroll]) => Number(enter) * Number(scroll),
  );
  const shadowX = useTransform(rotateY, (value) => -value * 2.4);
  const shadowY = useTransform(rotateX, (value) => 36 + value * 1.6);

  useLayoutEffect(() => {
    if (!play || played.current) return;
    played.current = true;
    if (reduceMotion) return;

    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px)",
    ).matches;
    if (!fine) {
      entranceX.set(12);
      entranceY.set(-8);
      entranceScale.set(0.94);
      entranceZ.set(-48);
    }

    let animations: { stop: () => void }[] = [];
    const hold = window.setTimeout(() => {
      animations = [
        animate(entranceX, 0, SPRING),
        animate(entranceY, 0, SPRING),
        animate(entranceScale, 1, SPRING),
        animate(entranceZ, 0, SPRING),
      ];
    }, fine ? 880 : 360);

    return () => {
      window.clearTimeout(hold);
      for (const animation of animations) animation.stop();
    };
  }, [play, reduceMotion, entranceScale, entranceX, entranceY, entranceZ]);

  useEffect(() => {
    if (!pointerFx || reduceMotion) return;
    const stage = stageRef.current;
    if (!stage) return;

    let frame = 0;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const tick = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      mouseX.set(current.x);
      mouseY.set(current.y);
      if (
        Math.abs(target.x - current.x) > 0.05 ||
        Math.abs(target.y - current.y) > 0.05
      ) {
        frame = window.requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const start = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = stage.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      target.x = px * 2 * MAX_TILT;
      target.y = -py * 2 * MAX_TILT;
      start();
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      start();
    };

    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave);

    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pointerFx, reduceMotion, mouseX, mouseY]);

  return (
    <div
      ref={stageRef}
      className="absolute inset-0"
      style={{ perspective: "1000px", perspectiveOrigin: "50% 42%" }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[8%] rounded-[2px]"
        style={{
          x: shadowX,
          y: shadowY,
          opacity: scrollFade,
          background:
            "radial-gradient(ellipse at center, rgba(244,236,220,0.28) 0%, rgba(0,0,0,0.55) 42%, transparent 72%)",
          filter: "blur(28px)",
        }}
      />
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
          scale,
          z: entranceZ,
          opacity: scrollFade,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
    </div>
  );
}

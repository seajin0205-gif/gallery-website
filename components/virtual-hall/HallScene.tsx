"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { HallContents } from "./HallContents";
import { PlayerControls } from "./PlayerControls";
import { useClientReady } from "./useClientReady";
import { EYE_HEIGHT, type LightMode } from "./types";

export type HallSceneProps = {
  currentSlug: string;
  mode: LightMode;
  spotIntensity: number;
  active: boolean;
  onActiveChange: (active: boolean) => void;
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
  touchMove: MutableRefObject<{ x: number; y: number }>;
  touchLook: MutableRefObject<{ dx: number; dy: number }>;
  clickWalk: MutableRefObject<boolean>;
  dragLook: MutableRefObject<{ dx: number; dy: number }>;
};

function SceneContent({
  currentSlug,
  mode,
  spotIntensity,
  active,
  selectedSlug,
  onSelect,
  touchMove,
  touchLook,
  clickWalk,
  dragLook,
}: Omit<HallSceneProps, "onActiveChange">) {
  const reduceMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  return (
    <>
      <HallContents
        mode={mode}
        spotIntensity={spotIntensity}
        currentSlug={currentSlug}
        selectedSlug={selectedSlug}
        onSelect={onSelect}
      />
      <PlayerControls
        active={active}
        reduceMotion={reduceMotion}
        touchMove={touchMove}
        touchLook={touchLook}
        clickWalk={clickWalk}
        dragLook={dragLook}
      />
    </>
  );
}

export function HallScene({
  currentSlug,
  mode,
  spotIntensity,
  active,
  onActiveChange,
  selectedSlug,
  onSelect,
  touchMove,
  touchLook,
  clickWalk,
  dragLook,
}: HallSceneProps) {
  const ready = useClientReady();
  const dragState = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    dragging: boolean;
  } | null>(null);

  useEffect(() => {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
  }, []);

  const stopPointerNav = () => {
    clickWalk.current = false;
    dragLook.current.dx = 0;
    dragLook.current.dy = 0;
    dragState.current = null;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (!active || e.button !== 0) return;
    dragState.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      dragging: false,
    };
    clickWalk.current = true;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const st = dragState.current;
    if (!st || st.pointerId !== e.pointerId) return;

    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    st.lastX = e.clientX;
    st.lastY = e.clientY;

    const totalDx = e.clientX - st.startX;
    const totalDy = e.clientY - st.startY;
    if (!st.dragging && Math.hypot(totalDx, totalDy) > 6) {
      st.dragging = true;
      clickWalk.current = false;
    }

    if (st.dragging) {
      dragLook.current.dx += dx;
      dragLook.current.dy += dy;
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const st = dragState.current;
    if (!st || st.pointerId !== e.pointerId) return;
    clickWalk.current = false;
    dragState.current = null;
  };

  const onPointerLeave = () => {
    stopPointerNav();
  };

  return (
    <div
      className="relative h-full w-full"
      onPointerLeave={onPointerLeave}
      onPointerDown={active ? onPointerDown : undefined}
      onPointerMove={active ? onPointerMove : undefined}
      onPointerUp={active ? onPointerUp : undefined}
      onPointerCancel={active ? onPointerUp : undefined}
    >
      {ready && (
        <Canvas
          shadows="percentage"
          camera={{ fov: 70, near: 0.05, far: 48, position: [0, EYE_HEIGHT, 7.6] }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.02,
            powerPreference: "high-performance",
          }}
          onPointerMissed={() => onSelect("")}
          dpr={[1, 1.75]}
          style={{ touchAction: "none" }}
        >
          <Suspense fallback={null}>
            <SceneContent
              currentSlug={currentSlug}
              mode={mode}
              spotIntensity={spotIntensity}
              active={active}
              selectedSlug={selectedSlug}
              onSelect={onSelect}
              touchMove={touchMove}
              touchLook={touchLook}
              clickWalk={clickWalk}
              dragLook={dragLook}
            />
          </Suspense>
        </Canvas>
      )}

      {!active && (
        <button
          type="button"
          onClick={() => {
            if (document.pointerLockElement) document.exitPointerLock();
            onActiveChange(true);
            clickWalk.current = true;
            window.setTimeout(() => {
              clickWalk.current = false;
            }, 380);
          }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[rgba(18,17,15,0.28)] text-center transition-opacity hover:bg-[rgba(18,17,15,0.34)]"
        >
          <span className="font-display text-2xl tracking-wide text-white md:text-3xl">
            Enter the hall
          </span>
          <span className="mt-3 max-w-sm text-xs tracking-[0.14em] uppercase text-white/75">
            Click to walk in · drag to look · WASD
          </span>
        </button>
      )}
    </div>
  );
}

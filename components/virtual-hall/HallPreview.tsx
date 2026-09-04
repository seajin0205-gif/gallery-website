"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { HallContents } from "./HallContents";
import { useClientReady } from "./useClientReady";

export type HallCameraPreset = "hero" | "entrance" | "explore";

type CamConfig = {
  fov: number;
  near: number;
  far: number;
  position: [number, number, number];
  lookAt: [number, number, number];
  drift?: number;
};

/**
 * Right-diagonal view — silver (near), bronze (mid), ember on left wall (far).
 * Copy stays on the left; works occupy the open right-center.
 */
const CAM_PRESETS: Record<HallCameraPreset, CamConfig> = {
  hero: {
    fov: 46,
    near: 0.08,
    far: 48,
    position: [2.75, 1.58, 5.35],
    lookAt: [0.05, 1.3, 1.65],
    drift: 1,
  },
  // Wider start — further back at the hall entrance
  entrance: {
    fov: 52,
    near: 0.08,
    far: 48,
    position: [3.15, 1.62, 6.35],
    lookAt: [0.05, 1.28, 1.55],
    drift: 0.55,
  },
  // Pushed in — closer to bronze / painting cluster
  explore: {
    fov: 38,
    near: 0.08,
    far: 48,
    position: [1.55, 1.48, 3.85],
    lookAt: [-0.35, 1.32, 2.35],
    drift: 0.35,
  },
};

function CameraRig({
  reduceMotion,
  cam,
}: {
  reduceMotion: boolean;
  cam: CamConfig;
}) {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(...cam.lookAt));
  const scratch = useRef(new THREE.Vector3());
  const base = useRef(new THREE.Vector3(...cam.position));
  const drift = cam.drift ?? 1;

  useLayoutEffect(() => {
    const persp = camera as THREE.PerspectiveCamera;
    persp.fov = cam.fov;
    persp.near = cam.near;
    persp.far = cam.far;
    persp.updateProjectionMatrix();
    base.current.set(...cam.position);
    look.current.set(...cam.lookAt);
    camera.position.copy(base.current);
    camera.lookAt(look.current);
  }, [camera, cam]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const target = scratch.current.copy(base.current);
    if (!reduceMotion) {
      target.x += Math.sin(t * 0.18) * 0.08 * drift;
      target.y += Math.sin(t * 0.14) * 0.025 * drift;
      target.z += Math.cos(t * 0.16) * 0.06 * drift;
      look.current.set(
        cam.lookAt[0] + Math.sin(t * 0.12) * 0.04 * drift,
        cam.lookAt[1],
        cam.lookAt[2] + Math.cos(t * 0.1) * 0.05 * drift,
      );
    }
    camera.position.lerp(target, 0.035);
    camera.lookAt(look.current);
  });

  return null;
}

function PreviewScene({
  reduceMotion,
  cam,
}: {
  reduceMotion: boolean;
  cam: CamConfig;
}) {
  return (
    <>
      <CameraRig reduceMotion={reduceMotion} cam={cam} />
      <HallContents
        overridePlacement={(placement) => {
          if (placement.slug !== "ember-field") return null;
          return {
            position: [placement.position[0], 1.88, placement.position[2]],
            scaleMultiplier: 1.42,
          };
        }}
      />
    </>
  );
}

type HallPreviewProps = {
  className?: string;
  reduceMotion?: boolean;
  preset?: HallCameraPreset;
};

export function HallPreview({
  className,
  reduceMotion = false,
  preset = "hero",
}: HallPreviewProps) {
  const ready = useClientReady();
  const cam = CAM_PRESETS[preset];

  return (
    <div className={className} aria-hidden>
      {ready ? (
        <Canvas
          shadows="percentage"
          camera={{
            fov: cam.fov,
            near: cam.near,
            far: cam.far,
            position: cam.position,
          }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.04,
            powerPreference: "high-performance",
          }}
          onCreated={({ camera }) => {
            camera.lookAt(...cam.lookAt);
          }}
          dpr={[1, 1.5]}
          style={{ width: "100%", height: "100%" }}
        >
          <Suspense fallback={null}>
            <PreviewScene reduceMotion={reduceMotion} cam={cam} />
          </Suspense>
        </Canvas>
      ) : null}
    </div>
  );
}

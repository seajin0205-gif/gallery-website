"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { HallContents } from "./HallContents";
import { EYE_HEIGHT } from "./types";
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

type WalkStop = {
  x: number;
  z: number;
  label: string;
  pause: number;
  look: [number, number, number] | null;
};

/** A slow stroll. The hall's own hold-to-walk is much faster than this. */
const WALK_PACE = 0.95;
const WALK_PITCH = -0.14;

/**
 * Floor route past every work, then back to the entrance.
 * Stops stand in front of the piece. The path stays clear of the pedestals.
 */
const WALK_STOPS: WalkStop[] = [
  { x: 0.15, z: 7.2, label: "The hall", pause: 0.5, look: null },
  { x: 3.05, z: 6.4, label: "Gold Arc", pause: 2.2, look: [5.94, 1.5, 6.4] },
  { x: 3.4, z: 3.8, label: "Walking", pause: 0, look: null },
  {
    x: 3.45,
    z: 1.7,
    label: "Silver Aperture",
    pause: 2.2,
    look: [1.85, 1.35, 0.15],
  },
  { x: 3.2, z: -1.2, label: "Walking", pause: 0, look: null },
  {
    x: 3.1,
    z: -4.8,
    label: "Violet Impasto",
    pause: 2.2,
    look: [5.94, 1.65, -4.8],
  },
  { x: 0.2, z: -5.7, label: "Walking", pause: 0, look: null },
  {
    x: -3.05,
    z: -5.6,
    label: "Ember Field",
    pause: 2.2,
    look: [-5.94, 1.75, -5.6],
  },
  { x: -3.3, z: -1, label: "Walking", pause: 0, look: null },
  { x: -3.3, z: 2.6, label: "Walking", pause: 0, look: null },
  { x: -3.3, z: 5.4, label: "Walking", pause: 0, look: null },
  {
    x: 0.85,
    z: 5.2,
    label: "Bronze Ascent",
    pause: 2.2,
    look: [-1.35, 1.55, 3.35],
  },
  { x: -1.2, z: 6.5, label: "Walking", pause: 0, look: null },
  {
    x: -3.05,
    z: 6.8,
    label: "Verdant Interval",
    pause: 2.2,
    look: [-5.94, 1.5, 6.8],
  },
  { x: 0.15, z: 7.2, label: "The hall", pause: 0, look: null },
];

type WalkLeg =
  | {
      kind: "move";
      from: WalkStop;
      to: WalkStop;
      start: number;
      duration: number;
    }
  | { kind: "hold"; at: WalkStop; start: number; duration: number };

function buildWalk() {
  const legs: WalkLeg[] = [];
  let time = 0;
  for (let i = 0; i < WALK_STOPS.length - 1; i++) {
    const from = WALK_STOPS[i];
    const to = WALK_STOPS[i + 1];
    const length = Math.hypot(to.x - from.x, to.z - from.z);
    const duration = Math.max(length / WALK_PACE, 0.001);
    legs.push({ kind: "move", from, to, start: time, duration });
    time += duration;
    if (to.pause > 0) {
      legs.push({ kind: "hold", at: to, start: time, duration: to.pause });
      time += to.pause;
    }
  }
  return { legs, total: time };
}

const WALK = buildWalk();

function yawToward(dx: number, dz: number) {
  return Math.atan2(-dx, -dz);
}

function turnToward(current: number, target: number, maxStep: number) {
  const delta = Math.atan2(Math.sin(target - current), Math.cos(target - current));
  if (Math.abs(delta) <= maxStep) return current + delta;
  return current + Math.sign(delta) * maxStep;
}

/** Walks the floor at eye height. The head turns with the body, it does not cut. */
function PlaybackRig({
  reduceMotion,
  onStop,
}: {
  reduceMotion: boolean;
  onStop?: (label: string) => void;
}) {
  const { camera } = useThree();
  const yaw = useRef(0);
  const pitch = useRef(WALK_PITCH);
  const bob = useRef(0);
  const walked = useRef(0);
  const shown = useRef("");
  const euler = useRef(new THREE.Euler(0, 0, 0, "YXZ"));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const start = WALK_STOPS[0];
    let x = start.x;
    let z = start.z;
    let moving = false;
    let label = start.label;
    let desiredYaw = 0;
    let desiredPitch = WALK_PITCH;

    if (!reduceMotion) {
      walked.current = (walked.current + dt) % WALK.total;
      const time = walked.current;
      const leg =
        WALK.legs.find((item) => time >= item.start && time < item.start + item.duration) ??
        WALK.legs[0];
      if (leg.kind === "hold") {
        x = leg.at.x;
        z = leg.at.z;
        label = leg.at.label;
        if (leg.at.look) {
          const lx = leg.at.look[0] - x;
          const ly = leg.at.look[1] - EYE_HEIGHT;
          const lz = leg.at.look[2] - z;
          desiredYaw = yawToward(lx, lz);
          desiredPitch = Math.atan2(ly, Math.hypot(lx, lz) || 1);
        }
      } else {
        const along = (time - leg.start) / leg.duration;
        x = leg.from.x + (leg.to.x - leg.from.x) * along;
        z = leg.from.z + (leg.to.z - leg.from.z) * along;
        moving = true;
        label = "Walking";
        const travelYaw = yawToward(leg.to.x - leg.from.x, leg.to.z - leg.from.z);
        desiredYaw = travelYaw;
        if (leg.to.look && along > 0.45) {
          const face = Math.min(1, (along - 0.45) / 0.55);
          const lx = leg.to.look[0] - x;
          const ly = leg.to.look[1] - EYE_HEIGHT;
          const lz = leg.to.look[2] - z;
          const faceYaw = yawToward(lx, lz);
          const yawGap = Math.atan2(
            Math.sin(faceYaw - travelYaw),
            Math.cos(faceYaw - travelYaw),
          );
          desiredYaw = travelYaw + yawGap * face;
          const facePitch = Math.atan2(ly, Math.hypot(lx, lz) || 1);
          desiredPitch = WALK_PITCH + (facePitch - WALK_PITCH) * face;
        }
      }
    }

    yaw.current = turnToward(yaw.current, desiredYaw, dt * 0.85);
    pitch.current = THREE.MathUtils.damp(pitch.current, desiredPitch, 3.2, dt);
    if (moving) bob.current += dt * WALK_PACE * 2.2;
    const y = EYE_HEIGHT + (moving ? Math.sin(bob.current) * 0.02 : 0);
    euler.current.set(pitch.current, yaw.current, 0);
    camera.quaternion.setFromEuler(euler.current);
    camera.position.set(x, y, z);

    if (label !== shown.current) {
      shown.current = label;
      onStop?.(label);
    }
  });

  return null;
}

function PreviewScene({
  reduceMotion,
  cam,
  playback,
  onStop,
}: {
  reduceMotion: boolean;
  cam: CamConfig;
  playback: boolean;
  onStop?: (label: string) => void;
}) {
  return (
    <>
      {playback ? (
        <PlaybackRig reduceMotion={reduceMotion} onStop={onStop} />
      ) : (
        <CameraRig reduceMotion={reduceMotion} cam={cam} />
      )}
      <HallContents
        overridePlacement={
          playback
            ? undefined
            : (placement) => {
                if (placement.slug !== "ember-field") return null;
                return {
                  position: [placement.position[0], 1.88, placement.position[2]],
                  scaleMultiplier: 1.42,
                };
              }
        }
      />
    </>
  );
}

type HallPreviewProps = {
  className?: string;
  reduceMotion?: boolean;
  preset?: HallCameraPreset;
  /** One lap past every work. Does not enable walking. */
  playback?: boolean;
  onStop?: (label: string) => void;
};

export function HallPreview({
  className,
  reduceMotion = false,
  preset = "hero",
  playback = false,
  onStop,
}: HallPreviewProps) {
  const ready = useClientReady();
  const cam = CAM_PRESETS[preset];
  const tourStart = WALK_STOPS[0];

  return (
    <div className={className} aria-hidden>
      {ready ? (
        <Canvas
          shadows="percentage"
          camera={{
            fov: playback ? 64 : cam.fov,
            near: cam.near,
            far: cam.far,
            position: playback
              ? [tourStart.x, EYE_HEIGHT, tourStart.z]
              : cam.position,
          }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.04,
            powerPreference: "high-performance",
          }}
          onCreated={({ camera }) => {
            camera.lookAt(
              ...(playback
                ? ([tourStart.x, EYE_HEIGHT + WALK_PITCH, tourStart.z - 2] as [
                    number,
                    number,
                    number,
                  ])
                : cam.lookAt),
            );
          }}
          dpr={[1, 1.5]}
          style={{ width: "100%", height: "100%" }}
        >
          <Suspense fallback={null}>
            <PreviewScene
              reduceMotion={reduceMotion}
              cam={cam}
              playback={playback}
              onStop={onStop}
            />
          </Suspense>
        </Canvas>
      ) : null}
    </div>
  );
}

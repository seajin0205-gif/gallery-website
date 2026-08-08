"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import { artworks } from "@/data/artworks";
import { ArtworkMesh } from "./ArtworkMesh";
import { GalleryLights } from "./GalleryLights";
import { Room } from "./Room";
import { PLACEMENTS, ROOM } from "./types";

/**
 * Right-diagonal view — silver (near), bronze (mid), ember on left wall (far).
 * Copy stays on the left; works occupy the open right-center.
 */
const CAM = {
  fov: 50,
  near: 0.08,
  far: 48,
  // Bronze large on the left, painting deeper mid, silver still in right FOV
  position: [3.05, 1.64, 5.85] as [number, number, number],
  lookAt: [-0.35, 1.34, 1.45] as [number, number, number],
};

function CameraRig({ reduceMotion }: { reduceMotion: boolean }) {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(...CAM.lookAt));
  const scratch = useRef(new THREE.Vector3());
  const base = useRef(new THREE.Vector3(...CAM.position));

  useLayoutEffect(() => {
    const persp = camera as THREE.PerspectiveCamera;
    persp.fov = CAM.fov;
    persp.near = CAM.near;
    persp.far = CAM.far;
    persp.updateProjectionMatrix();
    base.current.set(...CAM.position);
    look.current.set(...CAM.lookAt);
    camera.position.copy(base.current);
    camera.lookAt(look.current);
  }, [camera]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const target = scratch.current.copy(base.current);
    if (!reduceMotion) {
      // Soft drift — hold the three-work cluster
      target.x += Math.sin(t * 0.18) * 0.08;
      target.y += Math.sin(t * 0.14) * 0.025;
      target.z += Math.cos(t * 0.16) * 0.06;
      look.current.set(
        CAM.lookAt[0] + Math.sin(t * 0.12) * 0.04,
        CAM.lookAt[1],
        CAM.lookAt[2] + Math.cos(t * 0.1) * 0.05,
      );
    }
    camera.position.lerp(target, 0.035);
    camera.lookAt(look.current);
  });

  return null;
}

function PreviewScene({ reduceMotion }: { reduceMotion: boolean }) {
  const worksBySlug = useMemo(
    () => new Map(artworks.map((w) => [w.slug, w])),
    [],
  );

  return (
    <>
      <CameraRig reduceMotion={reduceMotion} />
      <GalleryLights mode="day" spotIntensity={1.05} />
      <Room />
      <ContactShadows
        frames={1}
        position={[0, 0.015, 0]}
        opacity={0.4}
        scale={Math.max(ROOM.width, ROOM.depth) + 4}
        blur={2.4}
        far={9}
        resolution={512}
        color="#2a2620"
      />
      <Suspense fallback={null}>
        {PLACEMENTS.map((p) => {
          const work = worksBySlug.get(p.slug);
          if (!work) return null;
          // Ember (red canvas) reads larger on the left wall in the hero frame
          const isEmber = p.slug === "ember-field";
          const position: [number, number, number] = isEmber
            ? [p.position[0], 1.88, p.position[2]]
            : p.position;
          return (
            <ArtworkMesh
              key={p.slug}
              work={work}
              position={position}
              rotationY={p.rotationY}
              isCurrent={false}
              isSelected={false}
              onSelect={() => {}}
              scaleMultiplier={isEmber ? 1.42 : 1}
            />
          );
        })}
      </Suspense>
      <Suspense fallback={null}>
        <Environment preset="apartment" environmentIntensity={0.26} />
      </Suspense>
    </>
  );
}

type HeroHallPreviewProps = {
  className?: string;
  reduceMotion?: boolean;
};

export function HeroHallPreview({
  className,
  reduceMotion = false,
}: HeroHallPreviewProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <div className={className} aria-hidden>
      {ready ? (
        <Canvas
          shadows
          camera={{
            fov: CAM.fov,
            near: CAM.near,
            far: CAM.far,
            position: CAM.position,
          }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.04,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl, camera }) => {
            gl.shadowMap.enabled = true;
            gl.shadowMap.type = THREE.PCFSoftShadowMap;
            camera.lookAt(...CAM.lookAt);
          }}
          dpr={[1, 1.5]}
          style={{ width: "100%", height: "100%" }}
        >
          <Suspense fallback={null}>
            <PreviewScene reduceMotion={reduceMotion} />
          </Suspense>
        </Canvas>
      ) : null}
    </div>
  );
}

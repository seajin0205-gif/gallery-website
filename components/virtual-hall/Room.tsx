"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { ROOM } from "./types";

const TRIM = "#cfc9bd";

function makeVerticalWashTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 8;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const gradient = ctx.createLinearGradient(0, 0, 0, 512);
  gradient.addColorStop(0, "#f5f3ee");
  gradient.addColorStop(0.22, "#eceae4");
  gradient.addColorStop(0.55, "#e6e3dc");
  gradient.addColorStop(0.82, "#e0dcd4");
  gradient.addColorStop(1, "#d8d3cb");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 8, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function makeFloorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#cfc9bd";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const a = 0.015 + Math.random() * 0.03;
    ctx.fillStyle =
      Math.random() > 0.5
        ? `rgba(255,252,245,${a})`
        : `rgba(90,82,70,${a})`;
    ctx.fillRect(x, y, 1.2, 1.2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(ROOM.width / 3.2, ROOM.depth / 3.2);
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function WallPanel({
  position,
  rotation,
  size,
  map,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  size: [number, number];
  map: THREE.Texture | null;
}) {
  return (
    <mesh position={position} rotation={rotation} receiveShadow>
      <planeGeometry args={size} />
      <meshStandardMaterial
        map={map ?? undefined}
        color={map ? "#ffffff" : "#e8e6e1"}
        roughness={0.92}
        metalness={0}
        envMapIntensity={0.15}
      />
    </mesh>
  );
}

export function Room() {
  const { width: w, depth: d, height: h } = ROOM;
  const t = 0.12;

  const wallMap = useMemo(() => makeVerticalWashTexture(), []);
  const floorMap = useMemo(() => makeFloorTexture(), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[w, d]} />
        <meshPhysicalMaterial
          map={floorMap ?? undefined}
          color={floorMap ? "#ffffff" : "#cfc9bd"}
          roughness={0.58}
          metalness={0.02}
          reflectivity={0.28}
          clearcoat={0.12}
          clearcoatRoughness={0.45}
          envMapIntensity={0.35}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, h, 0]} receiveShadow>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial
          color="#f4f2ed"
          roughness={0.98}
          metalness={0}
          envMapIntensity={0.05}
        />
      </mesh>

      <WallPanel
        position={[0, h / 2, -d / 2]}
        size={[w, h]}
        map={wallMap}
      />
      <WallPanel
        position={[0, h / 2, d / 2]}
        rotation={[0, Math.PI, 0]}
        size={[w, h]}
        map={wallMap}
      />
      <WallPanel
        position={[-w / 2, h / 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        size={[d, h]}
        map={wallMap}
      />
      <WallPanel
        position={[w / 2, h / 2, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        size={[d, h]}
        map={wallMap}
      />

      <mesh position={[0, 0.08, -d / 2 + 0.02]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.1, 0.16, 0.04]} />
        <meshStandardMaterial color={TRIM} roughness={0.72} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.08, d / 2 - 0.02]} castShadow receiveShadow>
        <boxGeometry args={[w - 0.1, 0.16, 0.04]} />
        <meshStandardMaterial color={TRIM} roughness={0.72} metalness={0.04} />
      </mesh>
      <mesh position={[-w / 2 + 0.02, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.04, 0.16, d - 0.1]} />
        <meshStandardMaterial color={TRIM} roughness={0.72} metalness={0.04} />
      </mesh>
      <mesh position={[w / 2 - 0.02, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.04, 0.16, d - 0.1]} />
        <meshStandardMaterial color={TRIM} roughness={0.72} metalness={0.04} />
      </mesh>

      <mesh position={[0, h - 0.08, 0]}>
        <boxGeometry args={[w - t * 2, 0.03, d - t * 2]} />
        <meshStandardMaterial
          color="#f7f0e4"
          emissive="#e8d4b0"
          emissiveIntensity={0.45}
          roughness={1}
        />
      </mesh>

      <mesh position={[0, 2.45, d / 2 - 0.03]}>
        <planeGeometry args={[3.4, 1.75]} />
        <meshStandardMaterial
          color="#e8f0f5"
          emissive="#c5d6e4"
          emissiveIntensity={0.55}
          roughness={0.35}
          metalness={0}
        />
      </mesh>
      <mesh position={[0, 2.45, d / 2 - 0.09]} castShadow>
        <boxGeometry args={[3.6, 1.95, 0.1]} />
        <meshStandardMaterial color="#c9c5bb" roughness={0.65} metalness={0.05} />
      </mesh>

      <mesh position={[0, 2.2, d / 2 - 0.2]} rotation={[-0.12, 0, 0]}>
        <planeGeometry args={[5.5, 3.2]} />
        <meshBasicMaterial
          color="#fff8ee"
          transparent
          opacity={0.04}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

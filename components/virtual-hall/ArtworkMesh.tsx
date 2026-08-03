"use client";

import { useTexture } from "@react-three/drei";
import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import type { Artwork } from "@/data/artworks";

type ArtworkMeshProps = {
  work: Artwork;
  position: [number, number, number];
  rotationY: number;
  isCurrent: boolean;
  isSelected: boolean;
  onSelect: (slug: string) => void;
};

function cmToM(cm: number) {
  return cm / 100;
}

function prepareTexture(texture: THREE.Texture) {
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
}

function cutoutSrcFor(work: Artwork) {
  if (work.slug === "bronze-ascent") return "/sculpture-cutout.png";
  if (work.slug === "silver-aperture") return "/silver-sculpture-cutout.png";
  return work.textureImage;
}

/** Photo silhouette cutout — keeps the catalog shape, stands in 3D on a pedestal */
function useCutoutMaterial(texture: THREE.Texture, isSilver: boolean) {
  return useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      map: texture,
      transparent: true,
      alphaTest: 0.12,
      roughness: isSilver ? 0.32 : 0.38,
      metalness: isSilver ? 0.35 : 0.28,
      envMapIntensity: isSilver ? 0.85 : 0.7,
      side: THREE.DoubleSide,
      depthWrite: true,
      emissive: new THREE.Color("#ffffff"),
      emissiveMap: texture,
      emissiveIntensity: 0.22,
    });
    mat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <map_fragment>",
        `#include <map_fragment>
         if (diffuseColor.r + diffuseColor.g + diffuseColor.b < 0.07) discard;
        `,
      );
    };
    mat.customProgramCacheKey = () => "sculpture-cutout-luma";
    return mat;
  }, [texture, isSilver]);
}

function SculptureMesh({
  work,
  position,
  rotationY,
  isCurrent,
  onSelect,
}: {
  work: Artwork;
  position: [number, number, number];
  rotationY: number;
  isCurrent: boolean;
  onSelect: (slug: string) => void;
}) {
  const texture = useTexture(cutoutSrcFor(work));
  useLayoutEffect(() => {
    prepareTexture(texture);
  }, [texture]);

  const isSilver = work.slug === "silver-aperture";
  const material = useCutoutMaterial(texture, isSilver);

  const w = cmToM(work.widthCm);
  const h = cmToM(work.heightCm);
  const scale = 1.22;
  const artH = Math.min(h * scale, 2.15);
  const artW = (w / h) * artH;
  const pedestalW = Math.max(artW * 0.55, 0.5);
  const pedestalH = 0.78;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, pedestalH / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[pedestalW, pedestalH, pedestalW]} />
        <meshStandardMaterial
          color="#d4d0c8"
          roughness={0.78}
          metalness={0.04}
          envMapIntensity={0.2}
        />
      </mesh>
      <mesh position={[0, pedestalH + 0.02, 0]} receiveShadow castShadow>
        <boxGeometry args={[pedestalW * 1.06, 0.045, pedestalW * 1.06]} />
        <meshStandardMaterial
          color="#ebe7df"
          roughness={0.55}
          metalness={0.06}
          envMapIntensity={0.25}
        />
      </mesh>

      <pointLight
        position={[0.35, pedestalH + artH * 0.55, 0.85]}
        intensity={1.15}
        color={isSilver ? "#eef4ff" : "#ffe4c4"}
        distance={4.5}
        decay={2}
      />
      <pointLight
        position={[-0.4, pedestalH + artH * 0.35, 0.55]}
        intensity={0.55}
        color="#fff8f0"
        distance={3.2}
        decay={2}
      />

      <mesh
        position={[0, pedestalH + 0.04 + artH / 2, 0]}
        castShadow
        material={material}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(work.slug);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <planeGeometry args={[artW, artH]} />
      </mesh>

      {isCurrent && <CurrentMarker y={pedestalH + artH + 0.25} />}
    </group>
  );
}

function PaintingMesh({
  work,
  position,
  rotationY,
  isCurrent,
  isSelected,
  onSelect,
}: ArtworkMeshProps) {
  const texture = useTexture(work.textureImage);
  useLayoutEffect(() => {
    prepareTexture(texture);
  }, [texture]);

  const w = cmToM(work.widthCm);
  const h = cmToM(work.heightCm);
  const frameColor = isSelected || isCurrent ? "#2a2824" : "#1c1b19";
  const frameDepth = 0.055;
  const frameBorder = 0.048;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0, -frameDepth / 2 - 0.012]} castShadow receiveShadow>
        <boxGeometry
          args={[w + frameBorder * 2, h + frameBorder * 2, frameDepth]}
        />
        <meshPhysicalMaterial
          color={frameColor}
          roughness={0.48}
          metalness={0.18}
          clearcoat={0.15}
          clearcoatRoughness={0.5}
          envMapIntensity={0.3}
        />
      </mesh>

      <mesh position={[0, 0, -0.004]}>
        <planeGeometry args={[w + 0.012, h + 0.012]} />
        <meshStandardMaterial color="#f4f2ec" roughness={0.95} metalness={0} />
      </mesh>

      <mesh
        position={[0, 0, 0.014]}
        castShadow
        onClick={(e) => {
          e.stopPropagation();
          onSelect(work.slug);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <planeGeometry args={[w, h]} />
        <meshPhysicalMaterial
          map={texture}
          roughness={0.62}
          metalness={0.03}
          clearcoat={0.22}
          clearcoatRoughness={0.38}
          envMapIntensity={0.4}
        />
      </mesh>

      {isCurrent && <CurrentMarker y={h / 2 + 0.22} />}
    </group>
  );
}

export function ArtworkMesh(props: ArtworkMeshProps) {
  if (props.work.kind === "sculpture") {
    return (
      <SculptureMesh
        work={props.work}
        position={props.position}
        rotationY={props.rotationY}
        isCurrent={props.isCurrent}
        onSelect={props.onSelect}
      />
    );
  }
  return <PaintingMesh {...props} />;
}

function CurrentMarker({ y }: { y: number }) {
  return (
    <mesh position={[0, y, 0.05]}>
      <circleGeometry args={[0.035, 20]} />
      <meshBasicMaterial color="#8a7a5c" toneMapped={false} />
    </mesh>
  );
}

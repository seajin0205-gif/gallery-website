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
  /** Extra scale on top of PAINT_SCALE (hero preview, etc.) */
  scaleMultiplier?: number;
};

function cmToM(cm: number) {
  return cm / 100;
}

/** Max painting height so frames clear floor and ceiling in the hall */
const ROOM_SAFE_PAINT_H = 2.7;

/** Extra display scale for hero-facing wall works */
const PAINT_SCALE: Record<string, number> = {
  "ember-field": 1.28,
};

function prepareTexture(texture: THREE.Texture, opts?: { cutout?: boolean }) {
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = opts?.cutout ? 8 : 16;
  if (opts?.cutout) {
    // Mipmaps smear binary alpha into gray fringes around the silhouette.
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
  } else {
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
  }
  texture.needsUpdate = true;
}

function sculptureSrcFor(work: Artwork) {
  if (work.slug === "bronze-ascent") return "/bronze-sculpture-isolated.png?v=sit1";
  if (work.slug === "silver-aperture") return "/silver-sculpture-isolated.png?v=nopod1";
  return work.textureImage;
}

function useSculptureMaterial(
  texture: THREE.Texture,
  opts: { isSilver: boolean; cutout: boolean },
) {
  return useMemo(() => {
    if (opts.cutout) {
      return new THREE.MeshStandardMaterial({
        map: texture,
        alphaTest: 0.35,
        transparent: false,
        roughness: opts.isSilver ? 0.4 : 0.38,
        metalness: opts.isSilver ? 0.4 : 0.48,
        envMapIntensity: opts.isSilver ? 0.55 : 0.62,
        side: THREE.DoubleSide,
        depthWrite: true,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
    }
    return new THREE.MeshStandardMaterial({
      map: texture,
      transparent: false,
      roughness: 0.42,
      metalness: 0.14,
      envMapIntensity: 0.4,
      side: THREE.FrontSide,
      depthWrite: true,
    });
  }, [texture, opts.isSilver, opts.cutout]);
}

function SculptureMesh({
  work,
  position,
  rotationY,
  onSelect,
}: {
  work: Artwork;
  position: [number, number, number];
  rotationY: number;
  isCurrent: boolean;
  onSelect: (slug: string) => void;
}) {
  const isSilver = work.slug === "silver-aperture";
  const isBronze = work.slug === "bronze-ascent";
  const cutout = isSilver || isBronze;
  const texture = useTexture(sculptureSrcFor(work));
  useLayoutEffect(() => {
    prepareTexture(texture, { cutout });
  }, [texture, cutout]);

  const material = useSculptureMaterial(texture, { isSilver, cutout });

  const img = texture.image as { width?: number; height?: number } | undefined;
  const texW = img?.width ?? work.imageWidth;
  const texH = img?.height ?? work.imageHeight;
  const aspect = texW / Math.max(texH, 1);

  const pedestalH = 0.78;
  const plinthH = 0.045;
  const plinthTop = pedestalH + plinthH;
  const artH = Math.min(
    cmToM(work.heightCm) * (isBronze ? 1.28 : 0.95),
    isBronze ? 2.05 : 1.5,
  );
  const artW = artH * aspect;
  const pedestalW = Math.max(Math.min(artW * 0.62, 0.85), 0.52);
  const plinthW = pedestalW * 1.18;
  const plinthD = pedestalW * 1.28;
  // Plate slightly forward of the column
  const plinthZ = plinthD * 0.08;
  // Opaque silhouette sits on the plate (compensate cutout bottom padding)
  const bottomPadPx = isBronze ? 10 : isSilver ? 10 : 0;
  const bottomPadFrac = bottomPadPx / Math.max(texH, 1);
  const sitGap = 0.01;
  const sculptureY =
    plinthTop + sitGap + artH / 2 - bottomPadFrac * artH;
  // On the plate, past the column front so the foot isn't buried/clipped
  const columnFront = pedestalW * 0.5;
  const plinthFront = plinthZ + plinthD / 2;
  const sculptureZ = Math.min(
    columnFront + 0.03,
    plinthFront - 0.04,
  );

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Pedestal column */}
      <mesh position={[0, pedestalH / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[pedestalW, pedestalH, pedestalW]} />
        <meshStandardMaterial
          color="#f2efe8"
          roughness={0.72}
          metalness={0.03}
          envMapIntensity={0.18}
        />
      </mesh>
      {/* Flat top plate */}
      <mesh
        position={[0, pedestalH + plinthH / 2, plinthZ]}
        receiveShadow
        castShadow
      >
        <boxGeometry args={[plinthW, plinthH, plinthD]} />
        <meshStandardMaterial
          color="#f7f4ee"
          roughness={0.48}
          metalness={0.04}
          envMapIntensity={0.22}
        />
      </mesh>

      {/* Soft contact shadow on the plate */}
      <mesh
        position={[0, plinthTop + 0.0015, sculptureZ]}
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={1}
      >
        <circleGeometry args={[Math.min(artW * 0.34, plinthW * 0.38), 48]} />
        <meshBasicMaterial
          color="#2a2620"
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>
      <mesh
        position={[0, plinthTop + 0.0025, sculptureZ]}
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={2}
      >
        <circleGeometry args={[Math.min(artW * 0.17, plinthW * 0.2), 40]} />
        <meshBasicMaterial
          color="#1c1b19"
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </mesh>

      <pointLight
        position={[0.35, plinthTop + artH * 0.55, sculptureZ + 0.85]}
        intensity={isSilver ? 0.85 : 1.0}
        color={isSilver ? "#f5f0e8" : "#ffe4c4"}
        distance={4.5}
        decay={2}
      />
      <pointLight
        position={[-0.4, plinthTop + artH * 0.35, sculptureZ + 0.55]}
        intensity={isSilver ? 0.55 : 0.55}
        color="#fff8f0"
        distance={3.2}
        decay={2}
      />
      {isSilver || isBronze ? (
        <pointLight
          position={[0.55, plinthTop + artH * 0.45, sculptureZ + 0.35]}
          intensity={isBronze ? 0.4 : 0.35}
          color={isBronze ? "#f0d8b8" : "#ebe4da"}
          distance={3.0}
          decay={2}
        />
      ) : null}

      {/* Sculpture resting on the top plate */}
      <mesh
        position={[0, sculptureY, sculptureZ]}
        castShadow
        material={material}
        renderOrder={3}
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
  scaleMultiplier = 1,
}: ArtworkMeshProps) {
  const texture = useTexture(work.textureImage);
  useLayoutEffect(() => {
    prepareTexture(texture);
  }, [texture]);

  // Prefer image aspect so the canvas is never cropped or stretched in 3D.
  const img = texture.image as { width?: number; height?: number } | undefined;
  const texW = img?.width ?? work.imageWidth;
  const texH = img?.height ?? work.imageHeight;
  const aspect = texW / Math.max(texH, 1);

  const catalogW = cmToM(work.widthCm);
  const catalogH = cmToM(work.heightCm);
  const catalogAspect = catalogW / Math.max(catalogH, 0.01);
  // If catalog cm disagree with the photo, trust the photo aspect and keep the
  // longer catalog edge as the size reference.
  let w = catalogW;
  let h = catalogH;
  if (Math.abs(aspect - catalogAspect) / catalogAspect > 0.08) {
    if (aspect >= 1) {
      w = Math.max(catalogW, catalogH * aspect);
      h = w / aspect;
    } else {
      h = Math.max(catalogH, catalogW / aspect);
      w = h * aspect;
    }
  }
  const paintScale = (PAINT_SCALE[work.slug] ?? 1) * scaleMultiplier;
  w *= paintScale;
  h *= paintScale;
  // Keep wall paintings inside the room volume (below ceiling, above floor).
  // Hero multipliers may exceed the default safe height; leave a small ceiling gap.
  const maxH = Math.min(ROOM_SAFE_PAINT_H * Math.max(scaleMultiplier, 1), 3.35);
  if (h > maxH) {
    const s = maxH / h;
    h = maxH;
    w *= s;
  }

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

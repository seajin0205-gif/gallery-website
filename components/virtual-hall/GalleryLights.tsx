"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { artworks } from "@/data/artworks";
import { PLACEMENTS, ROOM, type LightMode } from "./types";

type GalleryLightsProps = {
  mode: LightMode;
  spotIntensity: number;
};

type Target = {
  ambient: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  sunIntensity: number;
  sunColor: string;
  ceilingWarm: number;
  wallWash: number;
  spots: number;
  fogNear: number;
  fogFar: number;
  fogColor: string;
  bg: string;
};

const PRESETS: Record<LightMode, Target> = {
  day: {
    ambient: 0.38,
    hemiSky: "#eef3f7",
    hemiGround: "#c8c0b4",
    hemiIntensity: 0.62,
    sunIntensity: 1.2,
    sunColor: "#fff1dc",
    ceilingWarm: 0.32,
    wallWash: 0.6,
    spots: 0.32,
    fogNear: 16,
    fogFar: 32,
    fogColor: "#e6e2db",
    bg: "#d4d0c8",
  },
  night: {
    ambient: 0.05,
    hemiSky: "#1a1e28",
    hemiGround: "#2a2620",
    hemiIntensity: 0.1,
    sunIntensity: 0.04,
    sunColor: "#8899bb",
    ceilingWarm: 0.95,
    wallWash: 0.2,
    spots: 0.55,
    fogNear: 8,
    fogFar: 22,
    fogColor: "#12141a",
    bg: "#0e1014",
  },
  spotlight: {
    ambient: 0.02,
    hemiSky: "#0a0a0c",
    hemiGround: "#12100e",
    hemiIntensity: 0.03,
    sunIntensity: 0,
    sunColor: "#ffffff",
    ceilingWarm: 0.04,
    wallWash: 0.05,
    spots: 1,
    fogNear: 6,
    fogFar: 18,
    fogColor: "#080808",
    bg: "#050505",
  },
};

function ArtworkSpot({
  lightPos,
  lookAt,
  index,
  spotRef,
}: {
  lightPos: [number, number, number];
  lookAt: [number, number, number];
  index: number;
  spotRef: (el: THREE.SpotLight | null) => void;
}) {
  const light = useRef<THREE.SpotLight>(null);
  const target = useRef<THREE.Object3D>(null);

  useLayoutEffect(() => {
    if (light.current && target.current) {
      light.current.target = target.current;
      light.current.target.updateMatrixWorld();
    }
  }, []);

  return (
    <>
      <spotLight
        ref={(el) => {
          light.current = el;
          spotRef(el);
        }}
        position={lightPos}
        angle={0.42}
        penumbra={0.78}
        intensity={0.25}
        color="#fff4e4"
        distance={14}
        decay={1.6}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.00018}
        shadow-normalBias={0.02}
        shadow-radius={6}
      />
      <object3D ref={target} position={lookAt} />
    </>
  );
}

function WallWash({
  position,
  lookAt,
  washRef,
}: {
  position: [number, number, number];
  lookAt: [number, number, number];
  washRef: (el: THREE.SpotLight | null) => void;
}) {
  const light = useRef<THREE.SpotLight>(null);
  const target = useRef<THREE.Object3D>(null);

  useLayoutEffect(() => {
    if (light.current && target.current) {
      light.current.target = target.current;
      light.current.target.updateMatrixWorld();
    }
  }, []);

  return (
    <>
      <spotLight
        ref={(el) => {
          light.current = el;
          washRef(el);
        }}
        position={position}
        angle={0.95}
        penumbra={0.92}
        intensity={0.4}
        color="#fff6ea"
        distance={16}
        decay={1.4}
      />
      <object3D ref={target} position={lookAt} />
    </>
  );
}

export function GalleryLights({ mode, spotIntensity }: GalleryLightsProps) {
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const ceilingRef = useRef<THREE.PointLight>(null);
  const spotRefs = useRef<(THREE.SpotLight | null)[]>([]);
  const washRefs = useRef<(THREE.SpotLight | null)[]>([]);
  const current = useRef({ ...PRESETS.day });
  const fogRef = useRef<THREE.Fog>(null);
  const bgRef = useRef<THREE.Color>(new THREE.Color(PRESETS.day.bg));

  const spotTargets = useMemo(() => {
    return PLACEMENTS.map((p) => {
      const work = artworks.find((a) => a.slug === p.slug);
      const isSculpture = work?.kind === "sculpture";
      const y = isSculpture ? 1.55 : p.position[1];
      const facing = p.rotationY;
      // Pull sculpture spots farther in front so the cutout is fully lit
      const pull = isSculpture ? 1.35 : 0.85;
      return {
        lightPos: [
          p.position[0] + Math.sin(facing) * -pull,
          Math.min(Math.max(y + (isSculpture ? 1.1 : 1.35), 2.6), ROOM.height - 0.4),
          p.position[2] + Math.cos(facing) * pull,
        ] as [number, number, number],
        lookAt: [p.position[0], y, p.position[2]] as [number, number, number],
        boost: isSculpture,
      };
    });
  }, []);

  const wallWashes = useMemo(
    () =>
      [
        {
          position: [0, ROOM.height - 0.6, 0] as [number, number, number],
          lookAt: [-ROOM.width / 2 + 0.3, 1.8, -3] as [number, number, number],
        },
        {
          position: [0, ROOM.height - 0.6, 0] as [number, number, number],
          lookAt: [-ROOM.width / 2 + 0.3, 1.8, 3] as [number, number, number],
        },
        {
          position: [0, ROOM.height - 0.6, 0] as [number, number, number],
          lookAt: [ROOM.width / 2 - 0.3, 1.8, -3] as [number, number, number],
        },
        {
          position: [0, ROOM.height - 0.6, 0] as [number, number, number],
          lookAt: [ROOM.width / 2 - 0.3, 1.8, 3] as [number, number, number],
        },
        {
          position: [0, ROOM.height - 0.5, ROOM.depth / 2 - 1] as [
            number,
            number,
            number,
          ],
          lookAt: [0, 2.2, ROOM.depth / 2 - 0.2] as [number, number, number],
        },
      ] as const,
    [],
  );

  useFrame((state, dt) => {
    const target = PRESETS[mode];
    const t = 1 - Math.exp(-Math.min(dt, 0.05) * 3.2);
    const c = current.current;

    c.ambient += (target.ambient - c.ambient) * t;
    c.hemiIntensity += (target.hemiIntensity - c.hemiIntensity) * t;
    c.sunIntensity += (target.sunIntensity - c.sunIntensity) * t;
    c.ceilingWarm += (target.ceilingWarm - c.ceilingWarm) * t;
    c.wallWash += (target.wallWash - c.wallWash) * t;
    c.spots += (target.spots - c.spots) * t;
    c.fogNear += (target.fogNear - c.fogNear) * t;
    c.fogFar += (target.fogFar - c.fogFar) * t;

    if (ambientRef.current) ambientRef.current.intensity = c.ambient;
    if (hemiRef.current) {
      hemiRef.current.intensity = c.hemiIntensity;
      hemiRef.current.color.lerp(new THREE.Color(target.hemiSky), t);
      hemiRef.current.groundColor.lerp(new THREE.Color(target.hemiGround), t);
    }
    if (sunRef.current) {
      sunRef.current.intensity = c.sunIntensity;
      sunRef.current.color.lerp(new THREE.Color(target.sunColor), t);
    }
    if (ceilingRef.current) {
      ceilingRef.current.intensity = c.ceilingWarm * 2.6;
    }

    const baseSpot =
      mode === "spotlight"
        ? spotIntensity * 5.6
        : Math.max(c.spots, 0.06) * 2.4;
    spotRefs.current.forEach((spot, i) => {
      if (!spot) return;
      const boost = spotTargets[i]?.boost ? 1.55 : 1;
      spot.intensity = baseSpot * boost;
    });

    washRefs.current.forEach((wash) => {
      if (wash) wash.intensity = c.wallWash * 1.15;
    });

    bgRef.current.lerp(new THREE.Color(target.bg), t);
    state.scene.background = bgRef.current;

    if (fogRef.current) {
      fogRef.current.color.lerp(new THREE.Color(target.fogColor), t);
      fogRef.current.near = c.fogNear;
      fogRef.current.far = c.fogFar;
    }
  });

  return (
    <>
      <fog
        ref={fogRef}
        attach="fog"
        args={[PRESETS.day.fogColor, PRESETS.day.fogNear, PRESETS.day.fogFar]}
      />

      <ambientLight ref={ambientRef} intensity={0.38} color="#f3efe8" />
      <hemisphereLight
        ref={hemiRef}
        intensity={0.62}
        color="#eef3f7"
        groundColor="#c8c0b4"
      />

      <directionalLight
        ref={sunRef}
        position={[3.2, 6.5, ROOM.depth / 2 + 3]}
        intensity={1.35}
        color="#fff1dc"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={36}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={12}
        shadow-camera-bottom={-2}
        shadow-bias={-0.00015}
        shadow-normalBias={0.03}
        shadow-radius={5}
      />

      <pointLight
        ref={ceilingRef}
        position={[0, ROOM.height - 0.35, 0]}
        intensity={0.55}
        color="#ffd9a8"
        distance={18}
        decay={2}
      />
      <pointLight
        position={[-3.2, ROOM.height - 0.55, -4.5]}
        intensity={0.28}
        color="#ffe2bc"
        distance={12}
        decay={2}
      />
      <pointLight
        position={[3.2, ROOM.height - 0.55, 4.5]}
        intensity={0.28}
        color="#ffe2bc"
        distance={12}
        decay={2}
      />

      {/* Window daylight bounce onto floor */}
      <spotLight
        position={[0, 3.2, ROOM.depth / 2 - 0.4]}
        angle={0.7}
        penumbra={0.85}
        intensity={0.65}
        color="#e8f2ff"
        distance={14}
        decay={1.5}
        castShadow={false}
      />

      {wallWashes.map((wash, i) => (
        <WallWash
          key={`wash-${i}`}
          position={wash.position}
          lookAt={wash.lookAt}
          washRef={(el) => {
            washRefs.current[i] = el;
          }}
        />
      ))}

      {spotTargets.map((s, i) => (
        <ArtworkSpot
          key={i}
          index={i}
          lightPos={s.lightPos}
          lookAt={s.lookAt}
          spotRef={(el) => {
            spotRefs.current[i] = el;
          }}
        />
      ))}
    </>
  );
}

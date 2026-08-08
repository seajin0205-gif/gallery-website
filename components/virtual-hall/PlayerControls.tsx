"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import {
  EYE_HEIGHT,
  PLACEMENTS,
  PLAYER_RADIUS,
  ROOM,
  WALK_SPEED,
} from "./types";
import { artworks } from "@/data/artworks";

type PlayerControlsProps = {
  /** Hall interaction enabled (entered, no pointer lock) */
  active: boolean;
  reduceMotion: boolean;
  touchMove: MutableRefObject<{ x: number; y: number }>;
  touchLook: MutableRefObject<{ dx: number; dy: number }>;
  /** Set true while primary button held to walk forward (from parent / canvas) */
  clickWalk: MutableRefObject<boolean>;
  /** Look deltas from drag while pointer is over the canvas */
  dragLook: MutableRefObject<{ dx: number; dy: number }>;
};

const HALF_W = ROOM.width / 2 - PLAYER_RADIUS - 0.15;
const HALF_D = ROOM.depth / 2 - PLAYER_RADIUS - 0.15;

/** Keep the camera out of pedestal / sculpture volumes (near-plane clip). */
const PEDESTALS = PLACEMENTS.filter((p) => {
  const work = artworks.find((w) => w.slug === p.slug);
  return work?.kind === "sculpture";
}).map((p) => ({
  x: p.position[0],
  z: p.position[2],
  radius: 0.95,
}));

function resolvePedestalCollisions(pos: THREE.Vector3) {
  for (const ped of PEDESTALS) {
    const dx = pos.x - ped.x;
    const dz = pos.z - ped.z;
    const minDist = ped.radius + PLAYER_RADIUS;
    const distSq = dx * dx + dz * dz;
    if (distSq < minDist * minDist && distSq > 1e-8) {
      const dist = Math.sqrt(distSq);
      const push = (minDist - dist) / dist;
      pos.x += dx * push;
      pos.z += dz * push;
    }
  }
}

export function PlayerControls({
  active,
  reduceMotion,
  touchMove,
  touchLook,
  clickWalk,
  dragLook,
}: PlayerControlsProps) {
  const { camera } = useThree();
  const keys = useRef<Record<string, boolean>>({});
  const euler = useRef(new THREE.Euler(0, 0, 0, "YXZ"));
  const bobPhase = useRef(0);
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const forward = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());

  useEffect(() => {
    camera.position.set(0, EYE_HEIGHT, 7.6);
    euler.current.set(0, 0, 0);
    camera.quaternion.setFromEuler(euler.current);
  }, [camera]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!active) return;
      keys.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [active]);

  // Clear keys / walk when leaving active state
  useEffect(() => {
    if (!active) {
      keys.current = {};
      clickWalk.current = false;
      dragLook.current.dx = 0;
      dragLook.current.dy = 0;
      touchLook.current.dx = 0;
      touchLook.current.dy = 0;
      touchMove.current.x = 0;
      touchMove.current.y = 0;
      velocity.current.set(0, 0, 0);
    }
  }, [active, clickWalk, dragLook, touchLook, touchMove]);

  useFrame((_, delta) => {
    if (!active) return;

    const dt = Math.min(delta, 0.05);

    // Drag look (only fed while pointer is inside the canvas)
    if (dragLook.current.dx !== 0 || dragLook.current.dy !== 0) {
      const sens = 0.003;
      euler.current.y -= dragLook.current.dx * sens;
      euler.current.x -= dragLook.current.dy * sens;
      euler.current.x = Math.max(
        -Math.PI / 2 + 0.05,
        Math.min(Math.PI / 2 - 0.05, euler.current.x),
      );
      dragLook.current.dx = 0;
      dragLook.current.dy = 0;
    }

    // Touch look
    if (touchLook.current.dx !== 0 || touchLook.current.dy !== 0) {
      const sens = 0.0035;
      euler.current.y -= touchLook.current.dx * sens;
      euler.current.x -= touchLook.current.dy * sens;
      euler.current.x = Math.max(
        -Math.PI / 2 + 0.05,
        Math.min(Math.PI / 2 - 0.05, euler.current.x),
      );
      touchLook.current.dx = 0;
      touchLook.current.dy = 0;
    }

    camera.quaternion.setFromEuler(euler.current);

    forward.current.set(0, 0, -1).applyQuaternion(camera.quaternion);
    forward.current.y = 0;
    forward.current.normalize();
    right.current.set(1, 0, 0).applyQuaternion(camera.quaternion);
    right.current.y = 0;
    right.current.normalize();

    direction.current.set(0, 0, 0);
    const k = keys.current;
    if (k.KeyW || k.ArrowUp) direction.current.add(forward.current);
    if (k.KeyS || k.ArrowDown) direction.current.sub(forward.current);
    if (k.KeyA || k.ArrowLeft) direction.current.sub(right.current);
    if (k.KeyD || k.ArrowRight) direction.current.add(right.current);

    // Click / hold to walk forward into the room
    if (clickWalk.current) {
      direction.current.add(forward.current);
    }

    const tm = touchMove.current;
    if (tm.x !== 0 || tm.y !== 0) {
      direction.current.addScaledVector(forward.current, -tm.y);
      direction.current.addScaledVector(right.current, tm.x);
    }

    const moving = direction.current.lengthSq() > 0.0001;
    if (moving) {
      direction.current.normalize();
      velocity.current.lerp(
        direction.current.multiplyScalar(WALK_SPEED),
        1 - Math.exp(-12 * dt),
      );
    } else {
      velocity.current.lerp(
        new THREE.Vector3(0, 0, 0),
        1 - Math.exp(-14 * dt),
      );
    }

    camera.position.x += velocity.current.x * dt;
    camera.position.z += velocity.current.z * dt;

    camera.position.x = Math.max(-HALF_W, Math.min(HALF_W, camera.position.x));
    camera.position.z = Math.max(-HALF_D, Math.min(HALF_D, camera.position.z));
    resolvePedestalCollisions(camera.position);

    const speed = velocity.current.length();
    if (!reduceMotion && speed > 0.4) {
      bobPhase.current += dt * speed * 2.4;
      const bob = Math.sin(bobPhase.current) * 0.028;
      camera.position.y = EYE_HEIGHT + bob;
    } else {
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        EYE_HEIGHT,
        1 - Math.exp(-10 * dt),
      );
    }
  });

  return null;
}

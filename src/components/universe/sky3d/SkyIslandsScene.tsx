"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import Island3D from "./Island3D";
import { SKY_ISLANDS, type SkyIsland } from "@/data/islands";
import { getDayPhase, type DayPhase } from "@/components/universe/SkyBackdrop";

const OVERVIEW_POS = new THREE.Vector3(0, 1.6, 22);
const OVERVIEW_LOOK = new THREE.Vector3(0, 0.6, 0);

/* ── Camera rig: overview parallax ⇄ fly-to-island ─────── */
function CameraRig({
  focus,
  onArrived,
}: {
  focus: SkyIsland | null;
  onArrived: (island: SkyIsland) => void;
}) {
  const { camera, pointer } = useThree();
  const lookAt = useRef(OVERVIEW_LOOK.clone());
  const arrived = useRef(false);
  const scratch = useRef({
    pos: new THREE.Vector3(),
    look: new THREE.Vector3(),
    dir: new THREE.Vector3(),
  });

  useEffect(() => {
    arrived.current = false;
  }, [focus]);

  useFrame((_, delta) => {
    const { pos, look, dir } = scratch.current;

    if (focus) {
      // Park the camera a few units in front of the island, slightly above
      look.set(...focus.pos);
      dir.subVectors(OVERVIEW_POS, look).normalize();
      pos.copy(look).addScaledVector(dir, 4.4);
      pos.y += 0.7;
    } else {
      pos.set(pointer.x * 1.5, 1.6 + pointer.y * 0.9, 22);
      look.copy(OVERVIEW_LOOK);
    }

    // Frame-rate independent ease-out
    const s = 1 - Math.exp(-2.6 * delta);
    camera.position.lerp(pos, s);
    lookAt.current.lerp(look, s);
    camera.lookAt(lookAt.current);

    if (focus && !arrived.current && camera.position.distanceTo(pos) < 0.6) {
      arrived.current = true;
      onArrived(focus);
    }
  });

  return null;
}

/* ── Central hub: crystal cluster on a stone platform ──── */
function CrystalHub() {
  const cluster = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!cluster.current) return;
    cluster.current.rotation.y += delta * 0.35;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.05;
    cluster.current.scale.setScalar(pulse);
  });

  return (
    <Float speed={1} rotationIntensity={0.04} floatIntensity={0.6} position={[0, -1.6, 0]}>
      <group scale={1.9}>
        {/* platform */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.7, 1.45, 0.5, 12]} />
          <meshStandardMaterial color="#aeb9cf" flatShading />
        </mesh>
        <mesh position={[0, -1.6, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[1.5, 2.9, 10, 2]} />
          <meshStandardMaterial color="#7d6c5b" flatShading />
        </mesh>
        {/* glowing ring */}
        <mesh position={[0, 0.28, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.035, 8, 40]} />
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#00d4ff"
            emissiveIntensity={1.6}
          />
        </mesh>
        {/* crystal cluster */}
        <group ref={cluster} position={[0, 0.95, 0]}>
          <mesh>
            <octahedronGeometry args={[0.62]} />
            <meshStandardMaterial
              color="#7dd3fc"
              emissive="#38bdf8"
              emissiveIntensity={1.1}
              transparent
              opacity={0.9}
              flatShading
            />
          </mesh>
          <mesh position={[0.45, -0.25, 0.15]} scale={0.5}>
            <octahedronGeometry args={[0.6]} />
            <meshStandardMaterial
              color="#a5b4fc"
              emissive="#4f8bff"
              emissiveIntensity={0.9}
              transparent
              opacity={0.85}
              flatShading
            />
          </mesh>
          <mesh position={[-0.42, -0.3, -0.1]} scale={0.4}>
            <octahedronGeometry args={[0.6]} />
            <meshStandardMaterial
              color="#e9d5ff"
              emissive="#a855f7"
              emissiveIntensity={0.9}
              transparent
              opacity={0.85}
              flatShading
            />
          </mesh>
        </group>
        {/* crystal light */}
        <pointLight position={[0, 1.3, 0]} color="#38bdf8" intensity={6} distance={9} />
      </group>
    </Float>
  );
}

/* ── Soft drifting clouds ───────────────────────────────── */
function makeCloudTexture(): THREE.Texture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,0.95)");
  g.addColorStop(0.5, "rgba(255,255,255,0.5)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function Clouds3D() {
  const texture = useMemo(() => makeCloudTexture(), []);
  const group = useRef<THREE.Group>(null);

  const puffs = useMemo(() => {
    let s = 5;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
    return Array.from({ length: 14 }, () => ({
      x: (rand() - 0.5) * 44,
      y: (rand() - 0.5) * 16,
      z: -14 - rand() * 14,
      scale: 3.5 + rand() * 5,
      speed: 0.15 + rand() * 0.35,
      opacity: 0.25 + rand() * 0.3,
    }));
  }, []);

  useFrame((_, delta) => {
    group.current?.children.forEach((puff, i) => {
      puff.position.x += puffs[i].speed * delta;
      if (puff.position.x > 26) puff.position.x = -26;
    });
  });

  return (
    <group ref={group}>
      {puffs.map((p, i) => (
        <sprite key={i} position={[p.x, p.y, p.z]} scale={[p.scale * 2, p.scale, 1]}>
          <spriteMaterial map={texture} transparent opacity={p.opacity} depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
}

/* ── Day-aware lighting ─────────────────────────────────── */
const PHASE_LIGHT: Record<DayPhase, { sun: string; sky: string; intensity: number }> = {
  morning: { sun: "#ffd9a0", sky: "#cfe3f7", intensity: 1.5 },
  afternoon: { sun: "#ffffff", sky: "#dbeafe", intensity: 1.7 },
  sunset: { sun: "#ff9a76", sky: "#e3b6c4", intensity: 1.35 },
  night: { sun: "#aab6ff", sky: "#5b678f", intensity: 0.7 },
};

export default function SkyIslandsScene({
  focusId,
  onSelect,
  onArrived,
}: {
  focusId: string | null;
  onSelect: (island: SkyIsland) => void;
  onArrived: (island: SkyIsland) => void;
}) {
  const [phase, setPhase] = useState<DayPhase>("afternoon");
  useEffect(() => {
    setPhase(getDayPhase(new Date().getHours()));
  }, []);

  const light = PHASE_LIGHT[phase];
  const focus = SKY_ISLANDS.find((i) => i.id === focusId) ?? null;

  return (
    <Canvas
      camera={{ position: OVERVIEW_POS.toArray(), fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <hemisphereLight args={[light.sky, "#8a7968", 0.9]} />
      <directionalLight position={[8, 12, 6]} color={light.sun} intensity={light.intensity} />

      <CameraRig focus={focus} onArrived={onArrived} />
      <Clouds3D />
      <CrystalHub />

      {SKY_ISLANDS.map((island) => (
        <Island3D
          key={island.id}
          island={island}
          focused={focusId === island.id}
          dimmed={focusId !== null && focusId !== island.id}
          onSelect={onSelect}
        />
      ))}
    </Canvas>
  );
}

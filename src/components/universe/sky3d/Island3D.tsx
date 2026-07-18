"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";
import type { SkyIsland } from "@/data/islands";

/** Deterministic PRNG so rock shapes are stable across renders */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Jagged rock underside: a cone with seeded per-vertex displacement */
function useRockGeometry(seed: number) {
  return useMemo(() => {
    const geo = new THREE.ConeGeometry(1.35, 2.6, 9, 3);
    const rand = mulberry32(seed);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      // keep the apex (tip) sharp, roughen the rest
      if (Math.abs(pos.getY(i) - 1.3) > 0.05) {
        const wobble = 0.8 + rand() * 0.38;
        pos.setX(i, pos.getX(i) * wobble);
        pos.setZ(i, pos.getZ(i) * wobble);
      }
    }
    geo.computeVertexNormals();
    return geo;
  }, [seed]);
}

/** Simple low-poly tree: cone canopy + trunk */
function Tree({
  position,
  height = 0.55,
  color = "#3f9d5f",
}: {
  position: [number, number, number];
  height?: number;
  color?: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, height * 0.25, 0]}>
        <cylinderGeometry args={[0.045, 0.06, height * 0.5, 5]} />
        <meshStandardMaterial color="#6b4f3a" flatShading />
      </mesh>
      <mesh position={[0, height * 0.75, 0]}>
        <coneGeometry args={[height * 0.42, height, 6]} />
        <meshStandardMaterial color={color} flatShading />
      </mesh>
    </group>
  );
}

export default function Island3D({
  island,
  focused,
  dimmed,
  onSelect,
}: {
  island: SkyIsland;
  /** camera is flying to this island */
  focused: boolean;
  /** another island is focused */
  dimmed: boolean;
  onSelect: (island: SkyIsland) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const gem = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const rockGeo = useRockGeometry(island.seed);

  const trees = useMemo(() => {
    const rand = mulberry32(island.seed * 7);
    return Array.from({ length: 2 + Math.floor(rand() * 2) }, () => ({
      position: [
        (rand() - 0.5) * 1.6,
        0.24,
        (rand() - 0.5) * 1.6,
      ] as [number, number, number],
      height: 0.4 + rand() * 0.35,
      color: rand() > 0.5 ? "#3f9d5f" : "#5cb874",
    }));
  }, [island.seed]);

  useFrame((state, delta) => {
    if (group.current) {
      const targetScale = (hovered || focused ? 1.12 : 1) * island.scale;
      group.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        1 - Math.exp(-8 * delta)
      );
    }
    if (gem.current) {
      gem.current.rotation.y += delta * 0.8;
      gem.current.position.y =
        1.15 + Math.sin(state.clock.elapsedTime * 1.4 + island.seed) * 0.1;
    }
  });

  return (
    <Float
      speed={1.2 + (island.seed % 3) * 0.3}
      rotationIntensity={0.06}
      floatIntensity={0.9}
      position={island.pos}
    >
      <group
        ref={group}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(island);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        {/* Grass cap */}
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[1.5, 1.3, 0.42, 10]} />
          <meshStandardMaterial color={hovered ? "#6fd07f" : "#58bb6b"} flatShading />
        </mesh>

        {/* Rock underside (cone flipped point-down) */}
        <mesh geometry={rockGeo} position={[0, -1.35, 0]} rotation={[Math.PI, 0, 0]}>
          <meshStandardMaterial color="#7d6c5b" flatShading />
        </mesh>

        {/* Trees */}
        {trees.map((tree, i) => (
          <Tree key={i} {...tree} />
        ))}

        {/* Signature gem in the island's color */}
        <mesh ref={gem} position={[0, 1.15, 0]}>
          <octahedronGeometry args={[0.34]} />
          <meshStandardMaterial
            color={island.color}
            emissive={island.color}
            emissiveIntensity={hovered || focused ? 1.4 : 0.7}
            flatShading
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Label */}
        <Html position={[0, 2.05, 0]} center distanceFactor={13} zIndexRange={[20, 0]}>
          <button
            type="button"
            onClick={() => onSelect(island)}
            className="flex select-none items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-white shadow-xl transition-transform duration-200"
            style={{
              background: `linear-gradient(135deg, ${island.color}, #4f46e5)`,
              boxShadow: `0 6px 22px ${island.color}66`,
              opacity: dimmed ? 0.25 : 1,
              transform: hovered ? "scale(1.1)" : "scale(1)",
            }}
          >
            <span aria-hidden>{island.emoji}</span>
            {island.label}
          </button>
        </Html>
      </group>
    </Float>
  );
}

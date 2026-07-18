"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { Starfield } from "./Starfield";
import { useUniverse } from "@/store/useUniverse";

/** Soft drifting nebula glow, rendered as huge additive-blended planes */
function Nebula({
  color,
  position,
  scale,
  drift,
}: {
  color: string;
  position: [number, number, number];
  scale: number;
  drift: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.elapsedTime * 0.08 + drift;
    mesh.current.position.x = position[0] + Math.sin(t) * 3;
    mesh.current.position.y = position[1] + Math.cos(t * 0.7) * 2;
    const material = mesh.current.material as THREE.MeshBasicMaterial;
    material.opacity = 0.07 + Math.sin(t * 1.4) * 0.025;
  });

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <circleGeometry args={[1, 48]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.08}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function UniverseCanvas() {
  const konami = useUniverse((s) => s.konamiActive);

  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        dpr={[1, 1.75]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <Starfield konami={konami} />
        <Nebula color="#a855f7" position={[-14, 6, -30]} scale={22} drift={0} />
        <Nebula color="#22d3ee" position={[16, -8, -34]} scale={26} drift={2.4} />
        <Nebula color="#e879f9" position={[4, 12, -40]} scale={18} drift={5.1} />
      </Canvas>
      {/* Vignette to keep edges cinematic and text readable */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(11,7,24,0.6) 100%)",
        }}
      />
    </div>
  );
}

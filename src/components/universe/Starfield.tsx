"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const STAR_COUNT = 2600;
const PALETTE = ["#ffffff", "#c4b5fd", "#a5f3fc", "#f5d0fe", "#fde68a"];

function makeStarTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.7)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function Starfield({ konami }: { konami: boolean }) {
  const points = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const texture = useMemo(() => makeStarTexture(), []);

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(STAR_COUNT * 3);
    const col = new Float32Array(STAR_COUNT * 3);
    const siz = new Float32Array(STAR_COUNT);
    const color = new THREE.Color();
    for (let i = 0; i < STAR_COUNT; i++) {
      // Distribute in a large sphere shell so rotation feels dimensional
      const radius = 18 + Math.random() * 42;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      pos[i * 3 + 2] = radius * Math.cos(phi);
      color.set(PALETTE[Math.floor(Math.random() * PALETTE.length)]);
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
      siz[i] = 0.35 + Math.random() * 1.3;
    }
    return [pos, col, siz];
  }, []);

  useFrame((state, delta) => {
    if (!points.current) return;
    const speed = konami ? 8 : 1;
    points.current.rotation.y += delta * 0.012 * speed;
    points.current.rotation.x = THREE.MathUtils.lerp(
      points.current.rotation.x,
      pointer.y * 0.12,
      0.02
    );
    points.current.rotation.z = THREE.MathUtils.lerp(
      points.current.rotation.z,
      pointer.x * -0.08,
      0.02
    );
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        vertexColors
        size={0.5}
        sizeAttenuation
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

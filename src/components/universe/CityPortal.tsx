"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

/** Deterministic PRNG so the skyline is identical on server and client */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Building {
  x: number;
  w: number;
  h: number;
  windows: { wx: number; wy: number; color: string; twinkle: boolean }[];
}

function makeSkyline(
  seed: number,
  count: number,
  minH: number,
  maxH: number,
  withWindows: boolean
): Building[] {
  const rand = mulberry32(seed);
  const buildings: Building[] = [];
  let x = -4;
  for (let i = 0; i < count && x < 104; i++) {
    const w = 5 + rand() * 9;
    const h = minH + rand() * (maxH - minH);
    const windows: Building["windows"] = [];
    if (withWindows) {
      const cols = Math.max(1, Math.floor(w / 2.6));
      const rows = Math.max(2, Math.floor(h / 4.5));
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          if (rand() > 0.45) continue; // most windows dark
          windows.push({
            wx: x + 1 + c * 2.6,
            wy: 100 - h + 2 + r * 4.5,
            color: rand() > 0.75 ? "#fbbf24" : "#67e8f9",
            twinkle: rand() > 0.8,
          });
        }
      }
    }
    buildings.push({ x, w, h, windows });
    x += w + rand() * 2;
  }
  return buildings;
}

function SkylineLayer({
  seed,
  fill,
  minH,
  maxH,
  count,
  withWindows = false,
  opacity = 1,
}: {
  seed: number;
  fill: string;
  minH: number;
  maxH: number;
  count: number;
  withWindows?: boolean;
  opacity?: number;
}) {
  const buildings = useMemo(
    () => makeSkyline(seed, count, minH, maxH, withWindows),
    [seed, count, minH, maxH, withWindows]
  );

  return (
    <g opacity={opacity}>
      {buildings.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={100 - b.h} width={b.w} height={b.h} fill={fill} />
          {/* antenna on some towers */}
          {b.h > maxH * 0.82 && (
            <rect x={b.x + b.w / 2} y={100 - b.h - 4} width={0.5} height={4} fill={fill} />
          )}
          {b.windows.map((w, j) => (
            <rect
              key={j}
              x={w.wx}
              y={w.wy}
              width={1.3}
              height={2}
              fill={w.color}
              opacity={0.85}
              className={w.twinkle ? "portal-twinkle" : undefined}
              style={w.twinkle ? { animationDelay: `${(i + j) * 0.7}s` } : undefined}
            />
          ))}
        </g>
      ))}
    </g>
  );
}

export default function CityPortal() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      {/* Outer glow halo */}
      <div
        className="absolute -inset-6 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(147,197,253,0.14) 55%, rgba(168,85,247,0.1) 68%, transparent 72%)",
          filter: "blur(12px)",
        }}
      />

      {/* The scene, clipped to a circle */}
      <div
        className="absolute inset-0 overflow-hidden rounded-full"
        style={{
          background:
            "linear-gradient(180deg, #150c33 0%, #2b1358 34%, #6d28d9 58%, #c026d3 72%, #f472b6 80%, #1e1145 82%)",
        }}
      >
        {/* Horizon sun glow */}
        <div
          className="absolute left-1/2 top-[72%] h-[40%] w-[80%] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(ellipse, rgba(251,146,60,0.55) 0%, rgba(217,70,239,0.3) 40%, transparent 70%)",
            filter: "blur(6px)",
          }}
        />

        {/* Sky stars */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
          {useMemo(() => {
            const rand = mulberry32(7);
            return Array.from({ length: 42 }, (_, i) => (
              <circle
                key={i}
                cx={rand() * 100}
                cy={rand() * 46}
                r={rand() * 0.45 + 0.12}
                fill="#e0e7ff"
                opacity={0.4 + rand() * 0.5}
                className={i % 4 === 0 ? "portal-twinkle" : undefined}
                style={i % 4 === 0 ? { animationDelay: `${i * 0.35}s` } : undefined}
              />
            ));
          }, [])}
        </svg>

        {/* Skyline layers: far → near */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
          <SkylineLayer seed={11} fill="#3b1d6e" minH={26} maxH={44} count={22} opacity={0.55} />
          <SkylineLayer seed={23} fill="#241047" minH={20} maxH={36} count={18} opacity={0.85} />
          <SkylineLayer seed={42} fill="#120826" minH={12} maxH={30} count={15} withWindows />
        </svg>

        {/* Flying ship crossing the sky */}
        <motion.div
          className="absolute h-[3px] w-7 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, #a5f3fc 60%, #f0abfc)",
            boxShadow: "0 0 10px rgba(165,243,252,0.9)",
            top: "24%",
          }}
          animate={{ left: ["-12%", "112%"], top: ["24%", "30%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
        />
        <motion.div
          className="absolute h-[2px] w-5 rounded-full"
          style={{
            background: "linear-gradient(270deg, transparent, #fbbf24aa)",
            boxShadow: "0 0 8px rgba(251,191,36,0.7)",
            top: "38%",
          }}
          animate={{ left: ["112%", "-10%"] }}
          transition={{ duration: 19, repeat: Infinity, ease: "linear", repeatDelay: 6 }}
        />

        {/* Atmospheric haze at the base */}
        <div
          className="absolute inset-x-0 bottom-0 h-[26%]"
          style={{
            background: "linear-gradient(180deg, transparent, rgba(30,17,69,0.9))",
          }}
        />
      </div>

      {/* Neon ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          border: "2.5px solid rgba(186,215,255,0.95)",
          boxShadow:
            "0 0 12px rgba(147,197,253,0.9), 0 0 42px rgba(129,140,248,0.55), inset 0 0 18px rgba(147,197,253,0.35), inset 0 0 60px rgba(88,28,135,0.25)",
        }}
      />

      {/* Floor reflection */}
      <div
        className="absolute -bottom-10 left-1/2 h-16 w-[86%] -translate-x-1/2 rounded-[100%] opacity-50"
        style={{
          background:
            "radial-gradient(ellipse, rgba(129,140,248,0.35) 0%, rgba(217,70,239,0.12) 50%, transparent 75%)",
          filter: "blur(10px)",
        }}
      />
    </div>
  );
}

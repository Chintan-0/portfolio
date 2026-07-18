"use client";

import { useEffect, useMemo, useState } from "react";

/** Deterministic PRNG — identical clouds on server and client */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type DayPhase = "morning" | "afternoon" | "sunset" | "night";

export function getDayPhase(hour: number): DayPhase {
  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 11 && hour < 16) return "afternoon";
  if (hour >= 16 && hour < 20) return "sunset";
  return "night";
}

/** Sky tints per local time of day — the world lives on your clock */
const PHASE_STYLE: Record<
  DayPhase,
  { sky: string; sun: string; sunTop: string; sunRight: string; cloudOpacity: number }
> = {
  morning: {
    sky: "linear-gradient(180deg, #ffd9a0 0%, #bcd8f3 45%, #eef4fb 100%)",
    sun: "radial-gradient(circle, rgba(255,214,140,0.95) 0%, rgba(255,236,179,0.5) 45%, transparent 70%)",
    sunTop: "12%",
    sunRight: "14%",
    cloudOpacity: 1,
  },
  afternoon: {
    sky: "linear-gradient(180deg, #b7d4f0 0%, #d3e5f7 40%, #eef4fb 100%)",
    sun: "radial-gradient(circle, rgba(255,236,179,0.95) 0%, rgba(255,244,214,0.5) 45%, transparent 70%)",
    sunTop: "-8%",
    sunRight: "8%",
    cloudOpacity: 1,
  },
  sunset: {
    sky: "linear-gradient(180deg, #7a86c8 0%, #d98a9e 45%, #ffc194 72%, #eef4fb 100%)",
    sun: "radial-gradient(circle, rgba(255,170,110,0.95) 0%, rgba(255,140,120,0.5) 45%, transparent 70%)",
    sunTop: "42%",
    sunRight: "20%",
    cloudOpacity: 0.85,
  },
  night: {
    sky: "linear-gradient(180deg, #2b3564 0%, #48538e 55%, #8f9cc9 100%)",
    sun: "radial-gradient(circle, rgba(226,232,255,0.95) 0%, rgba(191,205,255,0.4) 45%, transparent 70%)",
    sunTop: "8%",
    sunRight: "16%",
    cloudOpacity: 0.5,
  },
};

export default function SkyBackdrop() {
  // Default to afternoon on the server; sync to local time after mount
  const [phase, setPhase] = useState<DayPhase>("afternoon");

  useEffect(() => {
    setPhase(getDayPhase(new Date().getHours()));
    const timer = setInterval(
      () => setPhase(getDayPhase(new Date().getHours())),
      60_000
    );
    return () => clearInterval(timer);
  }, []);

  const style = PHASE_STYLE[phase];

  const clouds = useMemo(() => {
    const rand = mulberry32(99);
    return Array.from({ length: 10 }, (_, i) => ({
      top: 4 + rand() * 80,
      width: 180 + rand() * 320,
      height: 36 + rand() * 46,
      duration: 90 + rand() * 140,
      delay: -rand() * 160,
      opacity: 0.35 + rand() * 0.5,
      key: i,
    }));
  }, []);

  const stars = useMemo(() => {
    const rand = mulberry32(31);
    return Array.from({ length: 60 }, (_, i) => ({
      left: rand() * 100,
      top: rand() * 55,
      size: 1 + rand() * 2,
      delay: rand() * 4,
      key: i,
    }));
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden transition-[background] duration-1000"
      style={{ background: style.sky }}
      aria-hidden
    >
      {/* Sun (or moon, after dark) */}
      <div
        className="absolute h-72 w-72 rounded-full transition-all duration-1000"
        style={{
          background: style.sun,
          filter: "blur(6px)",
          top: style.sunTop,
          right: style.sunRight,
        }}
      />

      {/* Night stars */}
      {phase === "night" &&
        stars.map((s) => (
          <span
            key={s.key}
            className="portal-twinkle absolute rounded-full bg-white"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}

      {/* Drifting cloud layers */}
      {clouds.map((c) => (
        <div
          key={c.key}
          className="cloud"
          style={{
            top: `${c.top}%`,
            width: c.width,
            height: c.height,
            opacity: c.opacity * style.cloudOpacity,
            animationDuration: `${c.duration}s`,
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}

      {/* Cloud sea at the bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-[30vh]"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(255,255,255,0.75) 55%, rgba(255,255,255,0.95))",
        }}
      />
    </div>
  );
}

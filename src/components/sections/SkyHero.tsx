"use client";

import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { SKY_ISLANDS, type SkyIsland } from "@/data/islands";

const SkyIslandsScene = dynamic(
  () => import("@/components/universe/sky3d/SkyIslandsScene"),
  { ssr: false }
);

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 28, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
});

export default function SkyHero() {
  const [focusId, setFocusId] = useState<string | null>(null);
  const [warping, setWarping] = useState(false);
  const traveling = useRef(false);

  const handleSelect = useCallback((island: SkyIsland) => {
    if (traveling.current) return;
    traveling.current = true;
    setFocusId(island.id);
  }, []);

  // Camera reached the island → burst through the clouds into its world
  const handleArrived = useCallback((island: SkyIsland) => {
    setWarping(true);
    setTimeout(() => {
      document
        .querySelector(island.href)
        ?.scrollIntoView({ behavior: "instant", block: "start" });
      setFocusId(null);
      setTimeout(() => {
        setWarping(false);
        traveling.current = false;
      }, 350);
    }, 450);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center px-6 pb-20 pt-28 lg:px-16"
    >
      {/* Cloud-warp transition */}
      <AnimatePresence>
        {warping && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-[75]"
            style={{
              background:
                "radial-gradient(circle at center, rgba(255,255,255,1) 30%, rgba(224,236,252,0.98) 100%)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        {/* ── Left: the invitation ── */}
        <div className="text-center lg:text-left">
          <motion.div
            {...enter(2.7)}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-aurora-cyan"
          >
            Welcome to my universe
          </motion.div>

          <motion.h1
            {...enter(2.9)}
            className="mt-5 font-display text-6xl font-bold leading-[1.02] tracking-tight text-ink md:text-7xl"
          >
            Explore. Play.
            <br />
            <span className="text-aurora-violet">Discover.</span>
          </motion.h1>

          <motion.p
            {...enter(3.3)}
            className="mt-6 max-w-sm text-lg leading-relaxed text-ink-dim lg:max-w-none"
          >
            A world of code, creativity
            <br className="hidden lg:block" /> and endless imagination.
          </motion.p>

          <motion.div
            {...enter(3.6)}
            className="mt-9 flex flex-wrap items-center justify-center gap-6 lg:justify-start"
          >
            <a
              href="#identity"
              className="glow-violet group inline-flex items-center gap-3 rounded-full bg-aurora-violet px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-white transition-all hover:brightness-110"
            >
              Start Exploring
              <span className="transition-transform group-hover:translate-x-1.5" aria-hidden>
                →
              </span>
            </a>
            <a
              href="#odyssey"
              className="group inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.12em] text-ink-dim transition-colors hover:text-ink"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-surface pl-0.5 shadow-md transition-all group-hover:border-aurora-cyan group-hover:text-aurora-cyan">
                ▶
              </span>
              Watch Intro
            </a>
          </motion.div>

          <motion.p {...enter(4.2)} className="mt-8 hidden font-mono text-[11px] text-ink-faint lg:block">
            ✦ Click an island — the camera flies you there.
          </motion.p>
        </div>

        {/* ── Right: the living 3D world ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3.0, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden h-[620px] lg:block"
          aria-label="Interactive island map — click an island to travel to its world"
        >
          <SkyIslandsScene
            focusId={focusId}
            onSelect={handleSelect}
            onArrived={handleArrived}
          />
        </motion.div>
      </div>

      {/* Mobile island shortcuts */}
      <motion.div
        {...enter(3.8)}
        className="mx-auto mt-12 grid w-full max-w-md grid-cols-4 gap-3 lg:hidden"
      >
        {SKY_ISLANDS.map((island) => (
          <a
            key={island.id}
            href={island.href}
            className="glass flex flex-col items-center gap-1.5 rounded-2xl py-4 transition-transform hover:scale-105"
          >
            <span className="text-2xl" aria-hidden>
              {island.emoji}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-dim">
              {island.label}
            </span>
          </a>
        ))}
      </motion.div>

      {/* ── Scroll cue ── */}
      <motion.a
        href="#identity"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.8, duration: 1 }}
        className="group absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ink-faint transition-colors hover:text-ink md:flex"
      >
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-ink/20 p-1">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-aurora-cyan"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        Scroll to explore
      </motion.a>
    </section>
  );
}

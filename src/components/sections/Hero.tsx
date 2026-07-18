"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import CityPortal from "@/components/universe/CityPortal";

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 28, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
});

function StatsBar() {
  return (
    <motion.div
      {...enter(4.0)}
      className="glass-strong mx-auto mt-14 grid w-full max-w-5xl grid-cols-2 divide-white/5 rounded-2xl sm:grid-cols-3 lg:grid-cols-5 lg:divide-x"
    >
      {profile.stats.map((stat, i) => (
        <div key={stat.label} className="flex items-center gap-3.5 px-6 py-5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-aurora-violet/25 bg-aurora-violet/10 text-sm text-aurora-violet"
            aria-hidden
          >
            {stat.icon}
          </span>
          <div>
            <div className="text-[11px] font-medium text-ink-dim">{stat.label}</div>
            <motion.div
              className="font-display text-2xl font-bold leading-tight text-ink"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4.2 + i * 0.1 }}
            >
              {stat.value}
            </motion.div>
            <div className="text-[10px] text-ink-faint">{stat.note}</div>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center px-6 pb-16 pt-28 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        {/* ── Left: the statement ── */}
        <div className="text-center lg:text-left">
          <motion.div
            {...enter(2.7)}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-aurora-violet"
          >
            {profile.hero.eyebrow}
          </motion.div>

          <motion.h1
            {...enter(2.9)}
            className="mt-5 font-display font-bold uppercase leading-[0.95] tracking-tight"
          >
            <span className="block text-6xl text-ink md:text-7xl xl:text-8xl">
              {profile.hero.headlineTop}
            </span>
            <span className="text-gradient animate-shimmer block text-6xl md:text-7xl xl:text-8xl">
              {profile.hero.headlineAccent}
            </span>
          </motion.h1>

          <motion.p {...enter(3.3)} className="mt-7 text-xl leading-relaxed text-ink-dim">
            {profile.hero.subline}
            <br />
            <span className="text-ink">
              Turning ideas into{" "}
              <span className="font-semibold text-aurora-cyan">
                interactive realities
              </span>
              .
            </span>
          </motion.p>

          <motion.div
            {...enter(3.6)}
            className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start"
          >
            <a
              href="#identity"
              className="glow-violet group inline-flex items-center gap-3 rounded-xl border border-aurora-violet/50 bg-aurora-violet/10 px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.15em] text-ink transition-all hover:border-aurora-violet hover:bg-aurora-violet/20"
            >
              Explore Universe
              <span className="transition-transform group-hover:translate-x-1.5" aria-hidden>
                →
              </span>
            </a>
            <a
              href="#odyssey"
              className="group inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.15em] text-ink-dim transition-colors hover:text-ink"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 pl-0.5 transition-all group-hover:border-aurora-cyan group-hover:text-aurora-cyan">
                ▶
              </span>
              My Story
            </a>
          </motion.div>
        </div>

        {/* ── Right: the portal to the city ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3.1, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
        >
          <CityPortal />
          {/* Neon sign */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4.4, duration: 1.2 }}
            className="neon-script absolute -right-2 top-2 -rotate-6 text-right text-4xl leading-[1.05] xl:text-5xl"
            aria-hidden
          >
            Dream
            <br />
            Build
            <br />
            Repeat
          </motion.div>
        </motion.div>
      </div>

      {/* ── Stats bar ── */}
      <StatsBar />

      {/* ── Scroll cue ── */}
      <motion.a
        href="#identity"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.8, duration: 1 }}
        className="group absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ink-faint transition-colors hover:text-ink md:flex"
      >
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-aurora-cyan"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        Scroll to explore
      </motion.a>

      {/* ── Social links ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.6 }}
        className="absolute bottom-6 right-8 hidden items-center gap-2 lg:flex"
      >
        {(
          [
            ["GitHub", "GH", profile.socials.github],
            ["LinkedIn", "in", profile.socials.linkedin],
            ["X", "𝕏", profile.socials.twitter],
          ] as const
        ).map(([name, glyph, href]) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={name}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] font-display text-xs font-bold text-ink-dim transition-all hover:border-aurora-violet/60 hover:text-ink"
          >
            {glyph}
          </a>
        ))}
      </motion.div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useUniverse, ACHIEVEMENTS } from "@/store/useUniverse";

const SECTORS = [
  { id: "hero", label: "Home" },
  { id: "identity", label: "Universe" },
  { id: "projects", label: "Projects" },
  { id: "ailab", label: "AI Lab" },
  { id: "games", label: "Games" },
  { id: "odyssey", label: "Journey" },
  { id: "nexus", label: "Anime World" },
  { id: "contact", label: "Contact" },
];

export default function Navigation({ home = true }: { home?: boolean }) {
  const achievements = useUniverse((s) => s.achievements);
  const theme = useUniverse((s) => s.theme);
  const toggleTheme = useUniverse((s) => s.toggleTheme);

  return (
    <motion.nav
      className="fixed left-1/2 top-5 z-50 -translate-x-1/2"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="glass-strong flex items-center gap-1 rounded-full px-3 py-2">
        <Link
          href="/"
          className="mr-2 flex items-center gap-2 pl-2 font-display text-sm font-bold tracking-wide"
        >
          <span className="tracking-[0.3em] text-ink">CHINTAN</span>
          <span className="h-1.5 w-1.5 rounded-full bg-aurora-violet animate-pulse-glow" />
        </Link>

        {home && (
          <div className="hidden items-center gap-1 md:flex">
            {SECTORS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-ink-dim transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {s.label}
              </a>
            ))}
          </div>
        )}

        <div
          className="ml-2 flex items-center gap-1.5 rounded-full border border-aurora-gold/20 bg-aurora-gold/5 px-3 py-1.5 text-xs text-aurora-gold"
          title="Achievements unlocked — keep exploring to find them all"
        >
          <span>🏆</span>
          <span className="font-mono">
            {achievements.length}/{ACHIEVEMENTS.length}
          </span>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          title={theme === "neon" ? "Enter the Sky Islands" : "Enter the Neon City"}
          aria-label={theme === "neon" ? "Switch to light sky world" : "Switch to dark neon world"}
          className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 bg-ink/5 text-sm transition-all hover:scale-110 hover:border-aurora-violet/50"
        >
          {theme === "neon" ? "☀️" : "🌙"}
        </button>
      </div>
    </motion.nav>
  );
}

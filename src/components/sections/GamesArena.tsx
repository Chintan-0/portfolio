"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TypingChallenge from "@/components/games/TypingChallenge";
import MemoryMatch from "@/components/games/MemoryMatch";
import BugHunt from "@/components/games/BugHunt";

const GAMES = [
  {
    id: "typing",
    title: "Typing Sprint",
    emoji: "⌨️",
    blurb: "Code-flavored speed typing. The timer judges you.",
    component: TypingChallenge,
  },
  {
    id: "memory",
    title: "Memory Match",
    emoji: "🧠",
    blurb: "Eight tech pairs. One suspiciously good memory.",
    component: MemoryMatch,
  },
  {
    id: "bughunt",
    title: "Bug Hunt",
    emoji: "🐛",
    blurb: "Whack the bugs before the sprint review.",
    component: BugHunt,
  },
] as const;

export default function GamesArena() {
  const [active, setActive] = useState<(typeof GAMES)[number]["id"] | null>(null);
  const ActiveGame = GAMES.find((g) => g.id === active)?.component;

  return (
    <section id="games" className="relative mx-auto max-w-6xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-aurora-magenta">
          Games Island · The Arcade
        </div>
        <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
          Insert coin. <span className="text-gradient">Earn glory.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ink-dim">
          Three challenges, three achievements. They look easy. They are not.
        </p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3">
        {GAMES.map((game, i) => (
          <motion.button
            key={game.id}
            type="button"
            onClick={() => setActive(active === game.id ? null : game.id)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className={`glass group rounded-3xl p-7 text-left transition-all hover:-translate-y-1 ${
              active === game.id ? "border-aurora-cyan/50" : ""
            }`}
          >
            <div className="text-4xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
              {game.emoji}
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-ink">
              {game.title}
            </h3>
            <p className="mt-1.5 text-sm text-ink-dim">{game.blurb}</p>
            <div className="mt-4 text-sm font-medium text-aurora-cyan">
              {active === game.id ? "Close ↑" : "Play →"}
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {ActiveGame && (
          <motion.div
            key={active}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="glass mt-6 rounded-3xl p-7 md:p-9">
              <ActiveGame />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

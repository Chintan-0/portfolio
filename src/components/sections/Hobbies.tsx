"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const HOBBIES = [
  {
    id: "photography",
    title: "Photography",
    emoji: "📷",
    room: "The Camera Room",
    scene:
      "Golden hour is a deadline nature sets. Chasing light taught me composition — and composition taught me UI. Every frame is a layout problem with feelings.",
    color: "#f59e0b",
  },
  {
    id: "drone",
    title: "Drone Cinematography",
    emoji: "🚁",
    room: "The Hangar",
    scene:
      "The world looks different at 120 meters. This hobby got so serious it became a product — SkyFrame, for choreographing shots before takeoff.",
    color: "#38bdf8",
  },
  {
    id: "gaming",
    title: "Gaming",
    emoji: "🎮",
    room: "The Gaming Den",
    scene:
      "Every hard boss has a pattern. Every meta can be broken. Gaming is systems thinking with a scoreboard — it's where I learned to debug under pressure.",
    color: "#a855f7",
  },
  {
    id: "music",
    title: "Music",
    emoji: "🎧",
    room: "The Listening Corner",
    scene:
      "Lo-fi for building, orchestral for designing, synthwave for shipping at 2 AM. The ambient player on this site? That habit, turned into code.",
    color: "#e879f9",
  },
  {
    id: "books",
    title: "Books",
    emoji: "📚",
    room: "The Bookshelf",
    scene:
      "Sci-fi for imagination, biographies for grit, technical books for humility. The shelf is a roadmap of every rabbit hole I've fallen into.",
    color: "#34d399",
  },
  {
    id: "anime",
    title: "Anime",
    emoji: "🍥",
    room: "The Collection Room",
    scene:
      "Not just stories — operating manuals for persistence. There's a whole world dedicated to this one. You've probably already visited it.",
    color: "#fb7185",
  },
  {
    id: "tech",
    title: "Technology",
    emoji: "⚙️",
    room: "The Innovation Lab",
    scene:
      "New framework? Installing. New model? Testing. New paradigm? Already reading the paper. Curiosity isn't a hobby exactly — it's the engine behind all the others.",
    color: "#22d3ee",
  },
];

export default function Hobbies() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="hobbies" className="relative mx-auto max-w-6xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-aurora-gold">
          Hobbies Island · Beyond the Keyboard
        </div>
        <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
          Rooms of a <span className="text-gradient-gold">curious life</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ink-dim">
          Not a list — a house. Step into each room to see what it taught me.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {HOBBIES.map((hobby, i) => {
          const open = openId === hobby.id;
          return (
            <motion.button
              key={hobby.id}
              type="button"
              onClick={() => setOpenId(open ? null : hobby.id)}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 4) * 0.07, duration: 0.5 }}
              className={`glass rounded-2xl p-5 text-left transition-all hover:-translate-y-1 ${
                open ? "col-span-2 row-span-2" : ""
              }`}
              style={open ? { borderColor: `${hobby.color}55` } : undefined}
              aria-expanded={open}
            >
              <div className="text-3xl">{hobby.emoji}</div>
              <div className="mt-3 font-display font-semibold text-ink">
                {hobby.title}
              </div>
              <div
                className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em]"
                style={{ color: hobby.color }}
              >
                {hobby.room}
              </div>
              <AnimatePresence>
                {open && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                    className="mt-3 overflow-hidden text-sm leading-relaxed text-ink-dim"
                  >
                    {hobby.scene}
                  </motion.p>
                )}
              </AnimatePresence>
              <div className="mt-3 text-xs font-medium" style={{ color: hobby.color }}>
                {open ? "Leave the room ↩" : "Enter →"}
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

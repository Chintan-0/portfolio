"use client";

import { motion } from "framer-motion";

const EXPERIMENTS = [
  {
    id: "nova-core",
    title: "NOVA Core",
    status: "LIVE ON THIS SITE",
    live: true,
    description:
      "The scripted personality engine guiding you right now — intent matching, session memory, and reactive dialogue in pure TypeScript. Zero API calls.",
    tags: ["TypeScript", "State Machines"],
  },
  {
    id: "context-engine",
    title: "Context Engine",
    status: "RESEARCH",
    live: false,
    description:
      "Hybrid retrieval experiments from Nebula AI: recency-weighted vectors plus a distilled facts-ledger that compresses months of history into structured memory.",
    tags: ["pgvector", "LLM", "RAG"],
  },
  {
    id: "agent-swarm",
    title: "Agent Swarm",
    status: "PROTOTYPE",
    live: false,
    description:
      "Multiple small agents negotiating a shared task board — planner, builder, critic — with visible reasoning traces you can watch in real time.",
    tags: ["Multi-agent", "Claude API"],
  },
  {
    id: "dream-compiler",
    title: "Dream Compiler",
    status: "CONCEPT",
    live: false,
    description:
      "Natural language → interactive 3D scene. Describe a world, watch it assemble. The experiment that keeps me up at night, in the best way.",
    tags: ["Three.js", "Generative"],
  },
];

function Hologram({ experiment, index }: { experiment: (typeof EXPERIMENTS)[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (index % 2) * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-3xl border border-aurora-cyan/20 bg-surface/50 p-7 backdrop-blur-xl"
    >
      {/* Hologram scanline */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 h-10 opacity-20"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(34,211,238,0.5), transparent)",
        }}
        animate={{ top: ["-12%", "112%"] }}
        transition={{ duration: 4.5 + index, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
      />

      <div className="flex items-center justify-between">
        <span
          className={`font-mono text-[10px] tracking-[0.25em] ${
            experiment.live ? "text-aurora-emerald" : "text-aurora-cyan"
          }`}
        >
          {experiment.live ? "●" : "◍"} {experiment.status}
        </span>
        <span className="font-mono text-[10px] text-ink-faint">
          EXP-{String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-4 font-display text-2xl font-bold text-ink">
        {experiment.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-dim">
        {experiment.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {experiment.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-aurora-cyan/25 bg-aurora-cyan/5 px-3 py-1 font-mono text-[10px] text-aurora-cyan"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function AILab() {
  return (
    <section id="ailab" className="relative mx-auto max-w-6xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-aurora-cyan">
          AI Lab · Research Wing
        </div>
        <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
          Where <span className="text-gradient">intelligence</span> gets built
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ink-dim">
          Live systems, running prototypes, and the concepts that refuse to
          leave my head. NOVA was born in this room.
        </p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2">
        {EXPERIMENTS.map((experiment, i) => (
          <Hologram key={experiment.id} experiment={experiment} index={i} />
        ))}
      </div>
    </section>
  );
}

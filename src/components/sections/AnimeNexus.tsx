"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { characters, type AnimeCharacter } from "@/data/characters";
import { useUniverse } from "@/store/useUniverse";

function CharacterCard({
  character,
  index,
}: {
  character: AnimeCharacter;
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (index % 4) * 0.07, duration: 0.6 }}
      onClick={() => setFlipped((f) => !f)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      className="group relative h-64 text-left [perspective:1000px]"
      aria-label={`${character.name} — ${character.represents}`}
    >
      <div
        className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* Front */}
        <div className="glass absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-5 [backface-visibility:hidden]">
          <div
            className="font-display text-6xl font-bold opacity-90"
            style={{ color: character.color, textShadow: `0 0 32px ${character.color}66` }}
          >
            {character.kanji}
          </div>
          <div className="mt-4 font-display text-lg font-semibold text-ink">
            {character.name}
          </div>
          <div className="text-xs text-ink-faint">{character.series}</div>
          <div
            className="mt-3 rounded-full px-3 py-1 text-[11px] font-medium"
            style={{ background: `${character.color}1a`, color: character.color }}
          >
            {character.represents}
          </div>
        </div>

        {/* Back */}
        <div
          className="glass absolute inset-0 flex flex-col justify-center rounded-2xl p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{ borderColor: `${character.color}44` }}
        >
          <div
            className="font-mono text-[10px] uppercase tracking-[0.25em]"
            style={{ color: character.color }}
          >
            Why {character.name}
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-ink-dim">
            {character.meaning}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

export default function AnimeNexus() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-200px" });
  const unlock = useUniverse((s) => s.unlock);

  useEffect(() => {
    if (inView) unlock("otaku");
  }, [inView, unlock]);

  return (
    <section ref={ref} id="nexus" className="relative mx-auto max-w-6xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-aurora-emerald">
          Sector 04 · The Anime Nexus
        </div>
        <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
          Not favorites. <span className="text-gradient">Mentors.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ink-dim">
          Each character here maps to a value I actually operate by. Flip the
          cards to see what they taught me.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {characters.map((character, i) => (
          <CharacterCard key={character.id} character={character} index={i} />
        ))}
      </div>
    </section>
  );
}

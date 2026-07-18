"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { profile } from "@/data/profile";
import { characters } from "@/data/characters";
import { companionName } from "@/data/companion";
import { useUniverse } from "@/store/useUniverse";

export default function Transmission() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });
  const unlock = useUniverse((s) => s.unlock);

  useEffect(() => {
    if (inView) unlock("explorer");
  }, [inView, unlock]);

  return (
    <section
      ref={ref}
      id="contact"
      className="relative mx-auto max-w-4xl px-6 pb-24 pt-32 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-aurora-cyan">
          Final World · The Portal
        </div>
        <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
          You reached the <span className="text-gradient">edge of the universe</span>
        </h2>

        {/* Every character appears one last time */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mx-auto mt-8 flex max-w-md flex-wrap items-center justify-center gap-2"
          aria-label="The characters gather to see you off"
        >
          {characters.map((c, i) => (
            <motion.span
              key={c.id}
              initial={{ opacity: 0, y: 16, scale: 0.6 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.08, type: "spring", stiffness: 300, damping: 18 }}
              className="font-display text-xl font-bold"
              style={{ color: c.color, textShadow: `0 0 18px ${c.color}55` }}
              title={`${c.name} — ${c.represents}`}
            >
              {c.kanji}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mx-auto mt-6 max-w-md text-sm italic text-ink-dim"
        >
          <span className="font-semibold not-italic text-aurora-cyan">{companionName}:</span>{" "}
          “You&apos;ve reached the end of your journey, traveler. Thank you for
          exploring every corner of this universe with me.”
        </motion.p>

        <p className="mx-auto mt-8 max-w-xl text-lg text-ink-dim">
          Every great project starts with a conversation.
          <br />
          <span className="text-ink">Let&apos;s build something extraordinary together.</span>
        </p>

        <motion.a
          href={`mailto:${profile.email}`}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          className="glow-violet mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-aurora-violet to-aurora-cyan px-8 py-4 font-display font-semibold text-void"
        >
          📡 Open a channel
        </motion.a>

        <div className="mt-10 flex items-center justify-center gap-6 text-sm text-ink-faint">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <span aria-hidden>·</span>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
          <span aria-hidden>·</span>
          <a
            href={profile.socials.twitter}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-ink"
          >
            X
          </a>
        </div>

        <div className="mt-20 font-mono text-xs text-ink-faint">
          <span className="text-aurora-violet">◈</span> Crafted in{" "}
          {new Date().getFullYear()} by {profile.name} · Built with obsession,
          TypeScript, and too much coffee
          <div className="mt-2 opacity-60">
            psst — tried the Konami code yet? ↑↑↓↓←→←→BA
          </div>
        </div>
      </motion.div>
    </section>
  );
}

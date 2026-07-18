"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { profile } from "@/data/profile";

function IdentityCard({
  identity,
  index,
}: {
  identity: (typeof profile.identities)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`;
  };
  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform =
        "perspective(800px) rotateY(0deg) rotateX(0deg)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="glass group h-full rounded-2xl p-6 transition-transform duration-200 will-change-transform"
        style={{ boxShadow: `inset 0 1px 0 rgba(255,255,255,0.04)` }}
      >
        <div
          className="mb-4 h-10 w-10 rounded-xl opacity-80 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${identity.color}, transparent 70%)`,
            boxShadow: `0 0 24px ${identity.color}44`,
          }}
        />
        <h3
          className="font-display text-lg font-semibold"
          style={{ color: identity.color }}
        >
          {identity.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-dim">
          {identity.description}
        </p>
      </div>
    </motion.div>
  );
}

function SkillBar({
  skill,
  index,
}: {
  skill: (typeof profile.skills)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-ink">{skill.name}</span>
        <span className="font-mono text-xs text-ink-faint">{skill.level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-surface">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-aurora-violet via-aurora-magenta to-aurora-cyan"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ delay: index * 0.07, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Identity() {
  return (
    <section id="identity" className="relative mx-auto max-w-6xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-aurora-cyan">
          Sector 01 · Identity
        </div>
        <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
          One mind, <span className="text-gradient">many orbits</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ink-dim">
          Every facet feeds the others. The gamer debugs like a boss fight; the
          storyteller writes commit messages you can actually read.
        </p>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.identities.map((identity, i) => (
          <IdentityCard key={identity.id} identity={identity} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass mt-16 rounded-3xl p-8 md:p-10"
      >
        <h3 className="font-display text-xl font-semibold text-ink">
          The Arsenal
        </h3>
        <p className="mb-8 mt-1 text-sm text-ink-faint">
          Power levels measured. Scouter did not explode.
        </p>
        <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
          {profile.skills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

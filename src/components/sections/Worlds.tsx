"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "@/data/projects";

const STATUS_LABEL: Record<Project["status"], string> = {
  shipped: "● LIVE",
  "in-orbit": "◐ IN ORBIT",
  prototype: "○ PROTOTYPE",
};

function WorldCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.015)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform =
        "perspective(1000px) rotateY(0) rotateX(0) scale(1)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: (index % 2) * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        ref={ref}
        href={`/projects/${project.slug}`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="group relative block overflow-hidden rounded-3xl border border-ink/10 bg-surface/60 p-8 backdrop-blur-xl transition-transform duration-200 will-change-transform md:p-10"
        style={{
          backgroundImage: `radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), ${project.color}14, transparent 45%)`,
        }}
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
          style={{ background: project.color }}
        />

        <div className="flex items-start justify-between">
          <div
            className="font-mono text-[11px] uppercase tracking-[0.25em]"
            style={{ color: project.color }}
          >
            {project.codename}
          </div>
          <div className="font-mono text-[10px] text-ink-faint">
            {STATUS_LABEL[project.status]} · {project.year}
          </div>
        </div>

        <div className="mt-6 text-5xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
          {project.emoji}
        </div>

        <h3 className="mt-5 font-display text-3xl font-bold text-ink">
          {project.title}
        </h3>
        <p className="mt-3 max-w-md leading-relaxed text-ink-dim">
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-ink/10 bg-ink/5 px-3 py-1 font-mono text-[11px] text-ink-dim"
            >
              {tech}
            </span>
          ))}
        </div>

        <div
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium transition-all duration-300 group-hover:gap-3"
          style={{ color: project.color }}
        >
          Enter this world
          <span aria-hidden>→</span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Worlds() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-aurora-magenta">
          Sector 03 · The Worlds
        </div>
        <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
          Projects are <span className="text-gradient">planets</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ink-dim">
          Each one has its own story, atmosphere, and gravity. Click to land on
          the surface and explore the full journey.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <WorldCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { projects } from "@/data/projects";
import Navigation from "@/components/Navigation";
import AchievementToast from "@/components/AchievementToast";
import Companion from "@/components/companion/Companion";
import Backdrop from "@/components/universe/Backdrop";
import { useUniverse } from "@/store/useUniverse";

const STATUS_LABEL: Record<Project["status"], string> = {
  shipped: "● LIVE",
  "in-orbit": "◐ IN ORBIT",
  prototype: "○ PROTOTYPE",
};

function SectionTitle({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <h2
      className="mb-6 font-mono text-xs uppercase tracking-[0.3em]"
      style={{ color }}
    >
      {children}
    </h2>
  );
}

function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`glass rounded-3xl p-8 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function ProjectWorld({ project }: { project: Project }) {
  const { setLoaded, visitProject } = useUniverse();

  useEffect(() => {
    setLoaded();
    visitProject(project.slug, projects.length);
  }, [setLoaded, visitProject, project.slug]);

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="relative">
      <Backdrop />
      <Navigation home={false} />
      <AchievementToast />
      <Companion />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pb-32 pt-32">
        {/* Landing sequence */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/#projects"
            className="font-mono text-xs text-ink-faint transition-colors hover:text-ink"
          >
            ← Return to orbit
          </Link>

          <div
            className="mt-8 font-mono text-xs uppercase tracking-[0.3em]"
            style={{ color: project.color }}
          >
            {project.codename} · {STATUS_LABEL[project.status]} · {project.year}
          </div>

          <h1 className="mt-4 flex items-center gap-4 font-display text-5xl font-bold md:text-7xl">
            <span>{project.emoji}</span>
            <span
              style={{
                background: `linear-gradient(100deg, ${project.color}, #e8eaf6)`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {project.title}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-dim">
            {project.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="rounded-full px-6 py-2.5 text-sm font-semibold text-void transition-transform hover:scale-105"
                style={{ background: project.color }}
              >
                Launch live ↗
              </a>
            )}
            {project.links.source && (
              <a
                href={project.links.source}
                target="_blank"
                rel="noreferrer"
                className="glass rounded-full px-6 py-2.5 text-sm font-semibold text-ink transition-transform hover:scale-105"
              >
                Source code
              </a>
            )}
          </div>
        </motion.div>

        <div className="mt-20 space-y-8">
          <Panel>
            <SectionTitle color={project.color}>The Story</SectionTitle>
            <p className="text-lg leading-relaxed text-ink-dim">{project.story}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div>
                <div className="text-sm font-semibold text-ink">✨ Inspiration</div>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                  {project.inspiration}
                </p>
              </div>
              <div>
                <div className="text-sm font-semibold text-ink">🎯 The Problem</div>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                  {project.problem}
                </p>
              </div>
            </div>
          </Panel>

          <Panel>
            <SectionTitle color={project.color}>The Journey</SectionTitle>
            <ol className="space-y-4">
              {project.journey.map((step, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-void"
                    style={{ background: project.color }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-ink-dim">{step}</span>
                </motion.li>
              ))}
            </ol>
          </Panel>

          <Panel>
            <SectionTitle color={project.color}>Boss Fights — Challenges & Solutions</SectionTitle>
            <div className="space-y-6">
              {project.challenges.map((challenge) => (
                <div
                  key={challenge.title}
                  className="rounded-2xl border border-ink/10 bg-ink/5 p-6"
                >
                  <div className="font-display font-semibold text-ink">
                    ⚔️ {challenge.title}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                    <span style={{ color: project.color }}>Solution → </span>
                    {challenge.solution}
                  </p>
                </div>
              ))}
            </div>
          </Panel>

          <div className="grid gap-8 md:grid-cols-2">
            <Panel>
              <SectionTitle color={project.color}>The Stack</SectionTitle>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-ink/10 bg-ink/5 px-4 py-1.5 font-mono text-xs text-ink-dim"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Panel>

            <Panel>
              <SectionTitle color={project.color}>What&apos;s Next</SectionTitle>
              <ul className="space-y-2 text-sm text-ink-dim">
                {project.futureIdeas.map((idea) => (
                  <li key={idea} className="flex items-center gap-2">
                    <span style={{ color: project.color }}>◈</span> {idea}
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          <Panel>
            <SectionTitle color={project.color}>Lessons Carved In</SectionTitle>
            <div className="space-y-4">
              {project.lessons.map((lesson) => (
                <blockquote
                  key={lesson}
                  className="border-l-2 pl-5 text-lg italic leading-relaxed text-ink"
                  style={{ borderColor: project.color }}
                >
                  “{lesson}”
                </blockquote>
              ))}
            </div>
          </Panel>
        </div>

        {/* Warp to next world */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-ink-faint">
            Continue the expedition
          </div>
          <Link
            href={`/projects/${next.slug}`}
            className="group mt-4 inline-flex items-center gap-3 font-display text-2xl font-bold text-ink transition-colors hover:text-aurora-violet"
          >
            <span>{next.emoji}</span>
            <span>{next.title}</span>
            <span
              className="transition-transform group-hover:translate-x-2"
              style={{ color: next.color }}
            >
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </main>
  );
}

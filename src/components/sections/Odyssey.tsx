"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { story } from "@/data/story";
import { useUniverse } from "@/store/useUniverse";

function ChapterBlock({
  chapter,
  index,
  isLast,
}: {
  chapter: (typeof story)[number];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const unlock = useUniverse((s) => s.unlock);

  useEffect(() => {
    if (inView && isLast) unlock("storyteller");
  }, [inView, isLast, unlock]);

  const fromLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex ${fromLeft ? "md:justify-start" : "md:justify-end"}`}
    >
      {/* Node on the timeline */}
      <div
        className="absolute left-1/2 top-8 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-void md:block"
        style={{ background: chapter.color, boxShadow: `0 0 16px ${chapter.color}` }}
      />

      <motion.div
        initial={{ opacity: 0, x: fromLeft ? -60 : 60, filter: "blur(6px)" }}
        animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="glass w-full rounded-3xl p-8 md:w-[46%]"
      >
        <div
          className="font-mono text-[11px] uppercase tracking-[0.3em]"
          style={{ color: chapter.color }}
        >
          {chapter.chapter} · {chapter.year}
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold text-ink md:text-3xl">
          {chapter.title}
        </h3>
        <p className="mt-4 leading-relaxed text-ink-dim">{chapter.text}</p>
        {chapter.quote && (
          <blockquote
            className="mt-6 border-l-2 pl-4 text-sm italic text-ink-faint"
            style={{ borderColor: chapter.color }}
          >
            “{chapter.quote.text}”
            <footer className="mt-1 not-italic text-xs">— {chapter.quote.by}</footer>
          </blockquote>
        )}
      </motion.div>
    </div>
  );
}

export default function Odyssey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.7", "end 0.6"],
  });
  const beam = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  return (
    <section id="odyssey" className="relative mx-auto max-w-6xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20 text-center"
      >
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-aurora-gold">
          Sector 02 · The Odyssey
        </div>
        <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
          Every hero has an <span className="text-gradient-gold">origin arc</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-ink-dim">
          Five chapters. Real failures included — that&apos;s where the XP is.
        </p>
      </motion.div>

      <div ref={containerRef} className="relative space-y-16 md:space-y-24">
        {/* Timeline beam that fills as you scroll */}
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-ink/10 md:block">
          <motion.div
            className="w-full origin-top bg-gradient-to-b from-aurora-gold via-aurora-violet to-aurora-emerald"
            style={{ scaleY: beam, height: "100%" }}
          />
        </div>

        {story.map((chapter, i) => (
          <ChapterBlock
            key={chapter.id}
            chapter={chapter}
            index={i}
            isLast={i === story.length - 1}
          />
        ))}
      </div>
    </section>
  );
}

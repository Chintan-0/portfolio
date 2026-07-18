"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUniverse } from "@/store/useUniverse";

const BOOT_LINES = [
  "initializing universe…",
  "igniting stars…",
  "calibrating imagination…",
  "loading Chintan.exe…",
  "welcome, traveler.",
];

export default function LoadingScreen() {
  const { loaded, setLoaded, unlock } = useUniverse();
  const [lineIndex, setLineIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setLineIndex((i) => Math.min(i + 1, BOOT_LINES.length - 1));
    }, 420);
    const progressTimer = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 22, 100));
    }, 180);
    const done = setTimeout(() => {
      setLoaded();
      unlock("arrival");
    }, 2400);
    return () => {
      clearInterval(lineTimer);
      clearInterval(progressTimer);
      clearTimeout(done);
    };
  }, [setLoaded, unlock]);

  return (
    <AnimatePresence>
      {!loaded && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-void"
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="mb-10 h-20 w-20 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, #8b5cf6, #22d3ee, #e879f9, #8b5cf6)",
              filter: "blur(1px)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-[6px] rounded-full bg-void" />
          </motion.div>

          <div className="font-mono text-sm text-ink-dim">
            {BOOT_LINES[lineIndex]}
            <span className="animate-blink text-aurora-cyan">▊</span>
          </div>

          <div className="mt-6 h-[2px] w-56 overflow-hidden rounded-full bg-surface">
            <motion.div
              className="h-full bg-gradient-to-r from-aurora-violet to-aurora-cyan"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

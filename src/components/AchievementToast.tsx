"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUniverse } from "@/store/useUniverse";

export default function AchievementToast() {
  const { lastUnlocked, clearToast } = useUniverse();

  useEffect(() => {
    if (!lastUnlocked) return;
    const t = setTimeout(clearToast, 4200);
    return () => clearTimeout(t);
  }, [lastUnlocked, clearToast]);

  return (
    <AnimatePresence>
      {lastUnlocked && (
        <motion.div
          key={lastUnlocked.id}
          className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2"
          initial={{ y: 80, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 40, opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <div className="glass-strong glow-violet flex items-center gap-4 rounded-2xl px-5 py-3.5">
            <span className="text-2xl">{lastUnlocked.icon}</span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-aurora-gold">
                Achievement unlocked
              </div>
              <div className="font-display text-sm font-semibold text-ink">
                {lastUnlocked.title}
              </div>
              <div className="text-xs text-ink-dim">{lastUnlocked.description}</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useUniverse } from "@/store/useUniverse";

const GAME_SECONDS = 20;
const CELLS = 9;

export default function BugHunt() {
  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [bugCell, setBugCell] = useState<number | null>(null);
  const [over, setOver] = useState(false);
  const hopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unlock = useUniverse((s) => s.unlock);

  const hop = () => {
    setBugCell((prev) => {
      let next = Math.floor(Math.random() * CELLS);
      while (next === prev) next = Math.floor(Math.random() * CELLS);
      return next;
    });
    // Bugs get faster as your score climbs
    hopTimer.current = setTimeout(hop, 900 - Math.random() * 300);
  };

  const start = () => {
    setScore(0);
    setTimeLeft(GAME_SECONDS);
    setOver(false);
    setRunning(true);
    hop();
  };

  useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(tick);
          setRunning(false);
          setOver(true);
          setBugCell(null);
          if (hopTimer.current) clearTimeout(hopTimer.current);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(tick);
  }, [running]);

  useEffect(() => {
    if (over) {
      setBest((b) => Math.max(b, score));
      if (score >= 15) unlock("bug-squasher");
    }
  }, [over, score, unlock]);

  useEffect(
    () => () => {
      if (hopTimer.current) clearTimeout(hopTimer.current);
    },
    []
  );

  const squash = (cell: number) => {
    if (!running || cell !== bugCell) return;
    setScore((s) => s + 1);
    if (hopTimer.current) clearTimeout(hopTimer.current);
    hop();
  };

  return (
    <div>
      <p className="mb-4 flex flex-wrap items-center gap-x-4 text-sm text-ink-dim">
        <span>
          Squash 15+ bugs in {GAME_SECONDS}s to earn{" "}
          <span className="text-aurora-gold">🐛 Bug Squasher</span>.
        </span>
        <span className="font-mono text-xs text-ink-faint">
          {running ? `⏱ ${timeLeft}s · ` : ""}Score: {score}
          {best > 0 && ` · Best: ${best}`}
        </span>
      </p>

      <div className="grid max-w-md grid-cols-3 gap-2.5">
        {Array.from({ length: CELLS }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => squash(i)}
            aria-label={bugCell === i ? "Squash the bug!" : "Empty cell"}
            className="flex aspect-square items-center justify-center rounded-xl border border-ink/10 bg-ink/5 font-mono text-[10px] text-ink-faint transition-colors hover:border-aurora-cyan/40"
          >
            <AnimatePresence mode="popLayout">
              {bugCell === i && running ? (
                <motion.span
                  key="bug"
                  className="text-3xl"
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                >
                  🐛
                </motion.span>
              ) : (
                <motion.span key="code" initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}>
                  {"</>"}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-4">
        {!running && (
          <button
            type="button"
            onClick={start}
            className="rounded-full bg-gradient-to-r from-aurora-violet to-aurora-cyan px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            {over ? "Hunt again" : "Start the hunt"}
          </button>
        )}
        {over && (
          <span className="text-sm">
            {score >= 15 ? (
              <span className="text-aurora-emerald">
                {score} bugs squashed. QA fears you. 🏆
              </span>
            ) : (
              <span className="text-ink-dim">
                {score} squashed — the bugs regroup. Try again.
              </span>
            )}
          </span>
        )}
      </div>
    </div>
  );
}

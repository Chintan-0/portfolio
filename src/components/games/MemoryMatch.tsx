"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useUniverse } from "@/store/useUniverse";

const ICONS = ["⚛️", "🦀", "🐍", "☕", "🔥", "🧠", "🚀", "💎"];

interface Card {
  id: number;
  icon: string;
  matched: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function deal(): Card[] {
  return shuffle([...ICONS, ...ICONS]).map((icon, id) => ({
    id,
    icon,
    matched: false,
  }));
}

export default function MemoryMatch() {
  const [cards, setCards] = useState<Card[]>(deal);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const lockRef = useRef(false);
  const unlock = useUniverse((s) => s.unlock);

  const flip = (id: number) => {
    if (lockRef.current || won) return;
    if (flipped.includes(id) || cards[id].matched) return;
    const next = [...flipped, id];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (cards[a].icon === cards[b].icon) {
        setCards((cs) =>
          cs.map((c) => (c.id === a || c.id === b ? { ...c, matched: true } : c))
        );
        setFlipped([]);
      } else {
        lockRef.current = true;
        setTimeout(() => {
          setFlipped([]);
          lockRef.current = false;
        }, 750);
      }
    }
  };

  useEffect(() => {
    if (cards.length > 0 && cards.every((c) => c.matched) && !won) {
      setWon(true);
      unlock("memory-master");
    }
  }, [cards, won, unlock]);

  const restart = () => {
    setCards(deal());
    setFlipped([]);
    setMoves(0);
    setWon(false);
    lockRef.current = false;
  };

  return (
    <div>
      <p className="mb-4 flex flex-wrap items-center gap-x-4 text-sm text-ink-dim">
        <span>
          Match all 8 pairs to earn{" "}
          <span className="text-aurora-gold">🧠 Photographic Memory</span>.
        </span>
        <span className="font-mono text-xs text-ink-faint">Moves: {moves}</span>
      </p>

      <div className="grid max-w-md grid-cols-4 gap-2.5">
        {cards.map((card) => {
          const showing = flipped.includes(card.id) || card.matched;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => flip(card.id)}
              aria-label={showing ? card.icon : "Hidden card"}
              className="aspect-square [perspective:600px]"
            >
              <motion.div
                className="relative h-full w-full [transform-style:preserve-3d]"
                animate={{ rotateY: showing ? 180 : 0 }}
                transition={{ duration: 0.35 }}
              >
                <div className="absolute inset-0 flex items-center justify-center rounded-xl border border-aurora-violet/30 bg-aurora-violet/10 text-lg text-aurora-violet [backface-visibility:hidden]">
                  ✦
                </div>
                <div
                  className={`absolute inset-0 flex items-center justify-center rounded-xl border text-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                    card.matched
                      ? "border-aurora-emerald/50 bg-aurora-emerald/10"
                      : "border-ink/15 bg-surface/70"
                  }`}
                >
                  {card.icon}
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>

      {won && (
        <div className="mt-4 flex items-center gap-4">
          <span className="text-sm text-aurora-emerald">
            Cleared in {moves} moves. {moves <= 14 ? "Actually scary. 🏆" : "🏆"}
          </span>
          <button
            type="button"
            onClick={restart}
            className="rounded-full border border-aurora-cyan/40 px-5 py-2 text-sm font-medium text-aurora-cyan transition-all hover:bg-aurora-cyan/10"
          >
            Shuffle again
          </button>
        </div>
      )}
    </div>
  );
}

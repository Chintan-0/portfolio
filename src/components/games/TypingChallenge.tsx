"use client";

import { useEffect, useRef, useState } from "react";
import { useUniverse } from "@/store/useUniverse";

const SENTENCES = [
  "const universe = await build(imagination);",
  "if (dream.isBig()) { chase(dream); } else { dream.makeBigger(); }",
  "function ship(it) { return polish(test(create(it))); }",
  "while (alive) { learn(); build(); repeat(); }",
  "type Hero = Developer & Designer & Dreamer;",
];

export default function TypingChallenge() {
  const [target, setTarget] = useState(SENTENCES[0]);
  const [typed, setTyped] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [result, setResult] = useState<{ wpm: number; accuracy: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const unlock = useUniverse((s) => s.unlock);

  const reset = (nextSentence = true) => {
    if (nextSentence) {
      setTarget((t) => {
        const others = SENTENCES.filter((s) => s !== t);
        return others[Math.floor(Math.random() * others.length)];
      });
    }
    setTyped("");
    setStartedAt(null);
    setResult(null);
    inputRef.current?.focus();
  };

  useEffect(() => {
    if (!startedAt || typed.length < target.length) return;
    // Finished: score it
    const minutes = (Date.now() - startedAt) / 60000;
    const words = target.length / 5;
    const wpm = Math.round(words / minutes);
    let correct = 0;
    for (let i = 0; i < target.length; i++) {
      if (typed[i] === target[i]) correct++;
    }
    const accuracy = Math.round((correct / target.length) * 100);
    setResult({ wpm, accuracy });
    if (wpm >= 40 && accuracy >= 90) unlock("speed-typer");
  }, [typed, target, startedAt, unlock]);

  return (
    <div>
      <p className="mb-2 text-sm text-ink-dim">
        Type the line below. 40+ WPM at 90%+ accuracy earns{" "}
        <span className="text-aurora-gold">⌨️ Keyboard Samurai</span>.
      </p>

      <div className="rounded-2xl border border-ink/10 bg-ink/5 p-5 font-mono text-sm leading-relaxed md:text-base">
        {target.split("").map((ch, i) => {
          const state =
            i >= typed.length ? "pending" : typed[i] === ch ? "hit" : "miss";
          return (
            <span
              key={i}
              className={
                state === "hit"
                  ? "text-aurora-emerald"
                  : state === "miss"
                    ? "bg-red-500/25 text-red-400"
                    : "text-ink-faint"
              }
            >
              {ch}
            </span>
          );
        })}
      </div>

      <input
        ref={inputRef}
        value={typed}
        onChange={(e) => {
          if (result) return;
          if (!startedAt) setStartedAt(Date.now());
          setTyped(e.target.value.slice(0, target.length));
        }}
        placeholder="Start typing here — the timer starts on your first key…"
        className="mt-4 w-full rounded-xl border border-ink/10 bg-surface/60 px-4 py-3 font-mono text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-aurora-cyan"
        spellCheck={false}
        autoComplete="off"
      />

      {result && (
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="font-display text-lg font-bold text-ink">
            {result.wpm} <span className="text-sm font-normal text-ink-dim">WPM</span>
          </div>
          <div className="font-display text-lg font-bold text-ink">
            {result.accuracy}
            <span className="text-sm font-normal text-ink-dim">% accuracy</span>
          </div>
          <div className="text-sm">
            {result.wpm >= 40 && result.accuracy >= 90 ? (
              <span className="text-aurora-emerald">Samurai speed. 🏆</span>
            ) : (
              <span className="text-ink-dim">The keyboard awaits your revenge.</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => reset()}
            className="ml-auto rounded-full border border-aurora-cyan/40 px-5 py-2 text-sm font-medium text-aurora-cyan transition-all hover:bg-aurora-cyan/10"
          >
            Run it again
          </button>
        </div>
      )}
    </div>
  );
}

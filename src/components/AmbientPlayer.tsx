"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useUniverse } from "@/store/useUniverse";

/**
 * "Now Playing" widget — a generative ambient pad synthesized live
 * with the Web Audio API. No audio files, no network: two detuned
 * oscillators through a lowpass filter with a slow breathing LFO.
 */
export default function AmbientPlayer() {
  const [playing, setPlaying] = useState(false);
  const loaded = useUniverse((s) => s.loaded);
  const audio = useRef<{ ctx: AudioContext; master: GainNode } | null>(null);

  const start = () => {
    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 2.5);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.connect(master);
    master.connect(ctx.destination);

    // Root drone + fifth, gently detuned for width
    for (const [freq, detune] of [
      [110, 0],
      [110, 6],
      [164.81, -4],
      [220, 3],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.detune.value = detune;
      const g = ctx.createGain();
      g.gain.value = freq > 200 ? 0.25 : 0.6;
      osc.connect(g);
      g.connect(filter);
      osc.start();
    }

    // Slow breathing on the filter
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 160;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    audio.current = { ctx, master };
  };

  const stop = () => {
    const a = audio.current;
    if (!a) return;
    a.master.gain.linearRampToValueAtTime(0, a.ctx.currentTime + 0.8);
    setTimeout(() => a.ctx.close(), 900);
    audio.current = null;
  };

  const toggle = () => {
    if (playing) stop();
    else start();
    setPlaying((p) => !p);
  };

  useEffect(() => {
    return () => {
      audio.current?.ctx.close();
    };
  }, []);

  if (!loaded) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 4.2, duration: 0.8 }}
      className="glass-strong fixed bottom-6 left-6 z-40 hidden items-center gap-3 rounded-2xl py-2.5 pl-3 pr-5 lg:flex"
    >
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause ambient audio" : "Play ambient audio"}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-aurora-violet to-aurora-magenta text-xs text-white transition-transform hover:scale-110"
      >
        {playing ? "❚❚" : "▶"}
      </button>
      <div>
        <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-ink-faint">
          {playing ? "Now playing" : "Ambient mode"}
        </div>
        <div className="text-xs font-medium text-ink">
          Nebula Drift — generative pad
        </div>
      </div>
      <div className="ml-1 flex h-5 items-end gap-[3px]" aria-hidden>
        {[0.9, 0.5, 1, 0.65, 0.8].map((h, i) => (
          <motion.span
            key={i}
            className="w-[3px] rounded-full bg-aurora-cyan"
            animate={
              playing
                ? { height: [3, h * 18, 5, h * 14, 3] }
                : { height: 3 }
            }
            transition={
              playing
                ? { duration: 1.2 + i * 0.18, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.3 }
            }
          />
        ))}
      </div>
    </motion.div>
  );
}

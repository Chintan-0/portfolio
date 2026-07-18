"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useUniverse, ACHIEVEMENTS, VAULT_REQUIREMENT } from "@/store/useUniverse";

const VAULT_CONTENTS = [
  {
    id: "diary",
    icon: "📓",
    title: "Developer Diary, Entry 1",
    text: "\"Today I spent six hours on a bug. It was a missing semicolon. I have decided to become a TypeScript person. This is my villain origin story.\"",
  },
  {
    id: "bug",
    icon: "🐞",
    title: "Funniest Bug Ever Shipped",
    text: "A currency formatter that rounded everything to the nearest 7. QA named it 'the lucky number bug'. It ran in staging for three weeks because everyone thought someone else had reported it.",
  },
  {
    id: "proto",
    icon: "🧫",
    title: "Unreleased Prototype: MoodBoard OS",
    text: "A desktop where wallpaper, music, and notification tone shift with your typing rhythm. Died because it kept diagnosing 'stressed' during perfectly normal deadline panic. Accurate, honestly.",
  },
  {
    id: "design",
    icon: "🗃️",
    title: "Old Design: Portfolio v1",
    text: "A single beige page with Times New Roman and a visitor counter. Included here as proof that everyone starts somewhere, and that somewhere can be deeply humbling.",
  },
  {
    id: "idea",
    icon: "💡",
    title: "The Idea That Won't Leave",
    text: "A code editor where every function you write becomes a small creature whose mood reflects its test coverage. Untested functions look nervous. One day. One day.",
  },
];

export default function SecretVault() {
  const { achievements, konamiActive, unlock } = useUniverse();
  // Progress counts everything except the vault's own rewards
  const progress = achievements.filter(
    (a) => a !== "secret-hunter" && a !== "completionist"
  ).length;
  const unlocked = progress >= VAULT_REQUIREMENT || konamiActive;
  const [opened, setOpened] = useState(false);
  const celebrated = useRef(false);

  useEffect(() => {
    if (opened && !celebrated.current) {
      celebrated.current = true;
      unlock("secret-hunter");
    }
  }, [opened, unlock]);

  return (
    <section id="vault" className="relative mx-auto max-w-5xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-12 text-center"
      >
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-ink-faint">
          Restricted Sector · The Secret Vault
        </div>
        <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
          {unlocked ? (
            <>
              The vault <span className="text-gradient">recognizes you</span>
            </>
          ) : (
            <>
              Some doors <span className="text-gradient">must be earned</span>
            </>
          )}
        </h2>
      </motion.div>

      {!opened ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-strong mx-auto max-w-xl rounded-3xl p-10 text-center"
        >
          <motion.div
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 text-4xl"
            style={{
              borderColor: unlocked ? "var(--aurora-emerald)" : "var(--glass-border)",
            }}
            animate={
              unlocked
                ? { boxShadow: ["0 0 20px rgba(52,211,153,0.3)", "0 0 44px rgba(52,211,153,0.5)", "0 0 20px rgba(52,211,153,0.3)"] }
                : {}
            }
            transition={{ duration: 2, repeat: Infinity }}
          >
            {unlocked ? "🔓" : "🔒"}
          </motion.div>

          {unlocked ? (
            <>
              <p className="mt-6 text-ink-dim">
                You explored, you played, you discovered. The lock accepts your
                story.
              </p>
              <button
                type="button"
                onClick={() => setOpened(true)}
                className="glow-violet mt-7 rounded-full bg-gradient-to-r from-aurora-violet to-aurora-cyan px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.15em] text-white transition-transform hover:scale-105"
              >
                Open the vault
              </button>
            </>
          ) : (
            <>
              <p className="mt-6 text-ink-dim">
                Sealed by achievement magic. Explore worlds, win games, find
                easter eggs — the door counts everything.
              </p>
              <div className="mx-auto mt-6 max-w-xs">
                <div className="mb-2 flex justify-between font-mono text-xs text-ink-faint">
                  <span>Progress</span>
                  <span>
                    {Math.min(progress, VAULT_REQUIREMENT)}/{VAULT_REQUIREMENT}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-ink/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-aurora-violet to-aurora-cyan"
                    animate={{ width: `${Math.min(100, (progress / VAULT_REQUIREMENT) * 100)}%` }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {ACHIEVEMENTS.filter(
                    (a) => a.id !== "secret-hunter" && a.id !== "completionist"
                  ).map((a) => (
                    <span
                      key={a.id}
                      title={achievements.includes(a.id) ? a.title : "???"}
                      className={`text-base ${achievements.includes(a.id) ? "" : "opacity-25 grayscale"}`}
                    >
                      {a.icon}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </motion.div>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid gap-5 md:grid-cols-2"
          >
            {VAULT_CONTENTS.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30, rotate: i % 2 ? 1 : -1 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`glass rounded-3xl p-7 ${i === VAULT_CONTENTS.length - 1 ? "md:col-span-2" : ""}`}
              >
                <div className="text-3xl">{item.icon}</div>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { greetings, reactions, companionName } from "@/data/companion";
import { think } from "./engine";
import { useUniverse } from "@/store/useUniverse";

interface Message {
  from: "orbit" | "you";
  text: string;
}

/** Render **bold** segments from Orbit's scripted lines */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-ink">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function Companion() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const greeted = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { konamiActive, visitedTopics, rememberTopic, countAiMessage, loaded } =
    useUniverse();
  const konamiReacted = useRef(false);

  // Welcome bubble a few beats after the universe loads
  useEffect(() => {
    if (!loaded || greeted.current) return;
    greeted.current = true;
    const show = setTimeout(() => setShowGreeting(true), 2600);
    const hide = setTimeout(() => setShowGreeting(false), 14000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [loaded]);

  // Greet on first open
  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          from: "orbit",
          text: greetings[Math.floor(Math.random() * greetings.length)],
        },
      ]);
    }
  }, [open, messages.length]);

  // React to the Konami code
  useEffect(() => {
    if (konamiActive && !konamiReacted.current) {
      konamiReacted.current = true;
      setMessages((m) => [...m, { from: "orbit", text: reactions.konami }]);
      setOpen(true);
    }
  }, [konamiActive]);

  // Auto-scroll on new messages
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  const send = () => {
    const text = input.trim();
    if (!text || typing) return;
    setInput("");
    setMessages((m) => [...m, { from: "you", text }]);
    countAiMessage();
    setTyping(true);

    const { reply, topic } = think(text, visitedTopics);
    if (topic) rememberTopic(topic);

    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "orbit", text: reply }]);
    }, 600 + Math.min(reply.length * 6, 1200));
  };

  if (!loaded) return null;

  return (
    <>
      {/* Welcome speech bubble */}
      <AnimatePresence>
        {showGreeting && !open && (
          <motion.button
            type="button"
            onClick={() => {
              setShowGreeting(false);
              setOpen(true);
            }}
            className="glass-strong fixed bottom-24 right-6 z-[69] max-w-[240px] rounded-2xl rounded-br-md px-4 py-3 text-left"
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
          >
            <div className="text-[13px] leading-relaxed text-ink">
              <span className="font-semibold text-aurora-cyan">{companionName}</span>
              <br />
              <span className="text-ink-dim">
                Where would you like to go today?
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating orb */}
      <motion.button
        type="button"
        onClick={() => {
          setShowGreeting(false);
          setOpen((o) => !o);
        }}
        className="fixed bottom-6 right-6 z-[70] flex h-14 w-14 items-center justify-center rounded-full"
        style={{
          background:
            "conic-gradient(from 180deg, #8b5cf6, #22d3ee, #e879f9, #8b5cf6)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 3.6, type: "spring", stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        aria-label={open ? `Close ${companionName}` : `Chat with ${companionName}, the AI guide`}
      >
        <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-void text-xl">
          {open ? "✕" : "✦"}
        </span>
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-void bg-aurora-emerald" />
        )}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="glass-strong fixed bottom-24 right-6 z-[70] flex h-[480px] w-[min(380px,calc(100vw-3rem))] flex-col overflow-hidden rounded-3xl"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
          >
            <div className="flex items-center gap-3 border-b border-ink/10 px-5 py-4">
              <div className="h-8 w-8 animate-pulse-glow rounded-full bg-gradient-to-br from-aurora-violet to-aurora-cyan" />
              <div>
                <div className="font-display text-sm font-semibold text-ink">
                  {companionName}
                </div>
                <div className="text-[11px] text-aurora-emerald">
                  ● online · holographic guide
                </div>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((message, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.from === "you" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
                      message.from === "you"
                        ? "rounded-br-md bg-aurora-violet/25 text-ink"
                        : "rounded-bl-md bg-ink/[0.05] text-ink-dim"
                    }`}
                  >
                    <RichText text={message.text} />
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md bg-ink/[0.05] px-4 py-3">
                    <span className="inline-flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="h-1.5 w-1.5 rounded-full bg-aurora-cyan"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-ink/10 p-3">
              <div className="flex items-center gap-2 rounded-2xl bg-white/[0.04] px-4 py-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder={`Ask ${companionName} anything…`}
                  className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
                />
                <button
                  type="button"
                  onClick={send}
                  className="text-aurora-cyan transition-transform hover:scale-110 disabled:opacity-40"
                  disabled={!input.trim()}
                  aria-label="Send message"
                >
                  ➤
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

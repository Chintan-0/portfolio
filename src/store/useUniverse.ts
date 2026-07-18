"use client";

import { create } from "zustand";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "arrival", title: "First Contact", description: "Entered the universe", icon: "🛸" },
  { id: "curious", title: "Signal Established", description: "Talked with NOVA", icon: "💬" },
  { id: "ai-friend", title: "AI Friend", description: "Had a real conversation with NOVA (10 messages)", icon: "🤖" },
  { id: "storyteller", title: "Lore Seeker", description: "Read the full odyssey", icon: "📖" },
  { id: "explorer", title: "Deep Space Explorer", description: "Reached the end of the universe", icon: "🌠" },
  { id: "otaku", title: "Nakama", description: "Explored the Anime World", icon: "🍥" },
  { id: "voyager", title: "World Walker", description: "Visited a project world", icon: "🪐" },
  { id: "project-master", title: "Project Master", description: "Explored every project world", icon: "🗺️" },
  { id: "speed-typer", title: "Keyboard Samurai", description: "Hit 40+ WPM in the typing challenge", icon: "⌨️" },
  { id: "memory-master", title: "Photographic Memory", description: "Cleared the memory game", icon: "🧠" },
  { id: "bug-squasher", title: "Bug Squasher", description: "Squashed 15+ bugs in the hunt", icon: "🐛" },
  { id: "hacker", title: "It's Over 9000", description: "Entered the Konami code", icon: "🕹️" },
  { id: "secret-hunter", title: "Secret Hunter", description: "Opened the Secret Vault", icon: "🗝️" },
  { id: "completionist", title: "Completionist", description: "Unlocked every achievement", icon: "👑" },
];

/** Achievements required (any of them) before the Secret Vault opens */
export const VAULT_REQUIREMENT = 7;

export type WorldTheme = "neon" | "sky";

interface UniverseState {
  loaded: boolean;
  theme: WorldTheme;
  achievements: string[];
  konamiActive: boolean;
  lastUnlocked: Achievement | null;
  visitedTopics: string[];
  visitedProjects: string[];
  aiMessages: number;
  setLoaded: () => void;
  setTheme: (theme: WorldTheme) => void;
  toggleTheme: () => void;
  unlock: (id: string) => void;
  clearToast: () => void;
  activateKonami: () => void;
  rememberTopic: (topic: string) => void;
  visitProject: (slug: string, totalProjects: number) => void;
  countAiMessage: () => void;
}

export const useUniverse = create<UniverseState>((set, get) => ({
  loaded: false,
  theme: "neon",
  achievements: [],
  konamiActive: false,
  lastUnlocked: null,
  visitedTopics: [],
  visitedProjects: [],
  aiMessages: 0,

  setLoaded: () => set({ loaded: true }),

  setTheme: (theme) => set({ theme }),

  toggleTheme: () => {
    const theme: WorldTheme = get().theme === "neon" ? "sky" : "neon";
    set({ theme });
    try {
      localStorage.setItem("cverse-theme", theme);
    } catch {}
  },

  unlock: (id) => {
    const { achievements } = get();
    if (achievements.includes(id)) return;
    const achievement = ACHIEVEMENTS.find((a) => a.id === id);
    if (!achievement) return;

    let next = [...achievements, id];

    // Completionist: everything else unlocked → crown them
    const everythingElse = ACHIEVEMENTS.filter((a) => a.id !== "completionist");
    if (
      !next.includes("completionist") &&
      everythingElse.every((a) => next.includes(a.id))
    ) {
      next = [...next, "completionist"];
    }

    set({ achievements: next, lastUnlocked: achievement });
  },

  clearToast: () => set({ lastUnlocked: null }),

  activateKonami: () => {
    set({ konamiActive: true });
    get().unlock("hacker");
  },

  rememberTopic: (topic) => {
    const { visitedTopics } = get();
    if (visitedTopics.includes(topic)) return;
    set({ visitedTopics: [...visitedTopics, topic] });
  },

  visitProject: (slug, totalProjects) => {
    const { visitedProjects, unlock } = get();
    unlock("voyager");
    if (visitedProjects.includes(slug)) return;
    const next = [...visitedProjects, slug];
    set({ visitedProjects: next });
    if (next.length >= totalProjects) unlock("project-master");
  },

  countAiMessage: () => {
    const count = get().aiMessages + 1;
    set({ aiMessages: count });
    if (count >= 1) get().unlock("curious");
    if (count >= 10) get().unlock("ai-friend");
  },
}));

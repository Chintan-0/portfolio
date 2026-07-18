/**
 * ── NOVA: the original AI companion ──────────────────────
 * A floating holographic guide, scripted in pure TypeScript.
 * No API needed — NOVA matches intents from keywords,
 * remembers the session, and reacts to what the visitor
 * has explored.
 */

export const companionName = "NOVA";

export interface Intent {
  id: string;
  /** lowercase keywords/phrases — first match wins, ordered by priority */
  patterns: string[];
  responses: string[];
}

export const greetings = [
  "Hey there! 👋 I'm NOVA — Chintan built me to guide travelers through this universe. Where would you like to go today?",
  "Welcome, traveler. I'm NOVA, resident intelligence of this universe. Curious about the projects? The worlds? The secrets? Just ask.",
];

export const intents: Intent[] = [
  {
    id: "help",
    patterns: ["help", "what can you do", "guide", "how does this work", "commands", "where"],
    responses: [
      "Here's what I know about: **projects** (ask 'show me projects'), **Chintan's story**, **skills**, **games** (yes, playable ones), **anime**, the **AI lab**, **hobbies**, **contact**... and if you ask about *secrets*, I might let something slip. 👀",
    ],
  },
  {
    id: "projects",
    patterns: ["project", "work", "portfolio", "built", "apps", "showcase"],
    responses: [
      "Chintan's flagship work: **Nebula AI** (an assistant with real memory), **PixelForge** (physics-powered design tool), **SkyFrame** (3D drone shot planning), and **CodeArena** (multiplayer coding battles). Fly to the Projects island — each one is a world you can enter.",
    ],
  },
  {
    id: "nebula",
    patterns: ["nebula"],
    responses: [
      "Nebula AI is the one I'm most biased about — it's basically my cousin. 🌌 An AI assistant with session memory and tool use. The retrieval layer was rewritten 3 times to get under 200ms. Perfectionism runs in the family.",
    ],
  },
  {
    id: "games",
    patterns: ["game", "play", "arcade", "typing", "memory", "bug hunt", "challenge"],
    responses: [
      "The **Games island** has three live challenges: a ⌨️ typing sprint, a 🧠 memory match, and a 🐛 bug hunt. Each one hides an achievement. Fair warning: the bug hunt gets competitive. Head to the arcade and show me what you've got.",
    ],
  },
  {
    id: "ailab",
    patterns: ["ai lab", "lab", "experiment", "llm", "artificial intelligence", "machine learning", "research"],
    responses: [
      "The **AI Lab** is where the experiments live — agents, prompt systems, and concepts still evolving. It's also technically where I was born. The holograms are load-bearing, please don't touch. 🧪",
    ],
  },
  {
    id: "story",
    patterns: ["story", "journey", "about", "who is chintan", "background", "history", "timeline"],
    responses: [
      "It began with a broken game and a kid who edited a config file to jump higher. Five chapters later: failures, 2 AM tutorials, one project that died before launch (Chapter III — the important one), and the ascent. Walk the **Journey island** to experience it.",
    ],
  },
  {
    id: "skills",
    patterns: ["skill", "stack", "technolog", "language", "tools", "typescript", "react"],
    responses: [
      "The arsenal: TypeScript, React/Next.js, Node, Python, AI/LLM engineering, Three.js (this whole universe runs on it), and a suspicious obsession with UI polish. The skills constellation is in the Universe sector.",
    ],
  },
  {
    id: "anime",
    patterns: ["anime", "naruto", "luffy", "gojo", "character", "manga", "one piece", "frieren"],
    responses: [
      "Ah, you found the good topic. 🍥 The **Anime World** isn't a favorites list — each character maps to a value: Naruto = relentless belief, Zoro = discipline, Senku = science as a superpower, Frieren = the long view. Visit the torii gate and flip the cards.",
    ],
  },
  {
    id: "hobbies",
    patterns: ["hobby", "hobbies", "photography", "music", "books", "drone", "travel"],
    responses: [
      "Beyond the keyboard: 📷 photography, 🚁 drone cinematography (it became a whole project — SkyFrame), 🎮 gaming, 🎧 music, 📚 books, and endless tinkering. The **Hobbies island** lets you wander through each one.",
    ],
  },
  {
    id: "vault",
    patterns: ["vault", "locked", "secret vault", "unlock the vault"],
    responses: [
      "The **Secret Vault** 🔒... it only opens for true explorers. Collect achievements — explore worlds, win games, find easter eggs — and the lock will give. What's inside? Old prototypes, funny bugs, and things Chintan never shipped. That's all I'm saying.",
    ],
  },
  {
    id: "contact",
    patterns: ["contact", "hire", "email", "reach", "job", "work with", "collab", "freelance"],
    responses: [
      "Want to build something together? Fly to the **Contact portal** at the edge of the universe — every great project starts with a conversation. Chintan replies to humans faster than to recruiters' automated emails. 📡",
    ],
  },
  {
    id: "secrets",
    patterns: ["secret", "easter egg", "hidden", "konami", "cheat"],
    responses: [
      "...you didn't hear this from me, but: try the **Konami code** (↑ ↑ ↓ ↓ ← → ← → B A) anywhere on the page. Also, achievements stack toward opening the **Vault**. Also, I've already said too much. 🤫",
    ],
  },
  {
    id: "worlds",
    patterns: ["theme", "light mode", "dark mode", "sky", "island", "toggle", "day", "night", "switch world"],
    responses: [
      "This universe has **two worlds**: the Neon City (night 🌃) and the Sky Islands (day ☁️). Hit the ☀️/🌙 button in the top navigation to travel between them. The Sky Islands even follow your local time — visit at sunset. Trust me.",
    ],
  },
  {
    id: "who-are-you",
    patterns: ["who are you", "what are you", "nova", "orbit", "are you real", "are you ai", "chatgpt", "claude"],
    responses: [
      "I'm NOVA — a holographic companion written in pure TypeScript. No cloud, no API, no data leaving your browser. Chintan coded my entire personality, which explains the anime references.",
    ],
  },
  {
    id: "gaming",
    patterns: ["gamer"],
    responses: [
      "Gaming is where Chintan learned systems thinking — every hard boss has a pattern, every meta can be broken. Fun fact: CodeArena (Project 04) exists because leetcode needed a tournament arc.",
    ],
  },
  {
    id: "compliment",
    patterns: ["cool", "awesome", "amazing", "love this", "beautiful", "nice site", "impressive", "wow"],
    responses: [
      "Right?? I live here and I'm still impressed. Wait until you find the hidden stuff. 💜",
    ],
  },
  {
    id: "greeting",
    patterns: ["hello", "hi", "hey", "yo", "sup", "good morning", "good evening"],
    responses: [
      "Hey hey! 👋 Enjoying the universe so far? Ask me about the projects, the games, or say 'secrets' if you're feeling brave.",
    ],
  },
  {
    id: "thanks",
    patterns: ["thank", "thx", "ty"],
    responses: ["Anytime, traveler. That's literally my whole job. ✨"],
  },
  {
    id: "bye",
    patterns: ["bye", "goodbye", "see you", "later"],
    responses: [
      "Safe travels! And hey — the contact portal is always open if you want to build something with Chintan. 🛸",
    ],
  },
];

export const fallbacks = [
  "Hmm, that's beyond my star charts. 🌠 Try asking about **projects**, **games**, **anime**, **the vault**, or **secrets**.",
  "My neural pathways are handcrafted, not cloud-powered — so that one's outside my orbit. Ask me about the projects or the games!",
  "I don't have an answer for that (Chintan hasn't scripted it yet — I'll file a complaint). Try 'help' to see what I know.",
];

/** Reactions NOVA drops when the visitor does something notable */
export const reactions = {
  konami: "WAIT. You actually did the Konami code?? Okay, you're officially my favorite visitor. 🏆 That's one big step toward the Vault, by the way.",
  achievementFirst: "Ooh, your first achievement! There are more. I'm contractually forbidden from saying where.",
  deepScroll: "You made it to the end of the universe. Most travelers don't. Respect. 🫡",
  vaultOpened: "The Vault... it's open. I've never actually seen inside. Go — and tell me what you find. 🗝️",
};

/**
 * ── PROFILE ──────────────────────────────────────────────
 * Swap the placeholder values below for your real details.
 * Everything on the site reads from these data files.
 */

export const profile = {
  name: "Chintan",
  tagline: "I don't build websites. I build worlds.",
  hero: {
    eyebrow: "Welcome to my digital universe",
    headlineTop: "I BUILD",
    headlineAccent: "EXPERIENCES",
    subline: "Developer. Designer. Dreamer.",
    sublineAccent: "Turning ideas into interactive realities.",
  },
  stats: [
    { label: "Projects Built", value: "20+", note: "and counting", icon: "◆" },
    { label: "Years of Code", value: "5+", note: "journey", icon: "❮/❯" },
    { label: "Technologies", value: "30+", note: "and growing", icon: "▲" },
    { label: "Coffee Consumed", value: "∞", note: "and beyond", icon: "☕" },
    { label: "Lines of Code", value: "100K+", note: "and more", icon: "⌨" },
  ],
  roles: [
    "Software Developer",
    "AI Builder",
    "UI/UX Enthusiast",
    "Storyteller",
    "Creative Thinker",
    "Technology Explorer",
  ],
  location: "Earth · Sector 7",
  email: "hello@chintan.dev", // ← replace with your real contact email
  socials: {
    github: "https://github.com/your-handle",
    linkedin: "https://linkedin.com/in/your-handle",
    twitter: "https://x.com/your-handle",
  },
  identities: [
    {
      id: "developer",
      title: "Software Developer",
      description:
        "I turn ideas into systems that breathe — clean architecture, thoughtful abstractions, code that reads like prose.",
      color: "#8b5cf6",
    },
    {
      id: "ai-builder",
      title: "AI Builder",
      description:
        "I build with intelligence, not just logic. Agents, assistants, and systems that learn and adapt.",
      color: "#22d3ee",
    },
    {
      id: "designer",
      title: "UI/UX Enthusiast",
      description:
        "Every pixel has a purpose. I obsess over the details most people feel but never notice.",
      color: "#e879f9",
    },
    {
      id: "storyteller",
      title: "Storyteller",
      description:
        "Software is a medium. The best products don't just function — they say something.",
      color: "#fbbf24",
    },
    {
      id: "gamer",
      title: "Gamer",
      description:
        "Games taught me systems thinking, patience, and that every hard boss has a pattern.",
      color: "#34d399",
    },
    {
      id: "dreamer",
      title: "Continuous Learner",
      description:
        "The day I stop learning is the day I stop building. Curiosity is my operating system.",
      color: "#f472b6",
    },
  ],
  skills: [
    { name: "TypeScript", level: 92 },
    { name: "React / Next.js", level: 94 },
    { name: "Node.js", level: 88 },
    { name: "Python", level: 85 },
    { name: "AI / LLM Engineering", level: 87 },
    { name: "Three.js / WebGL", level: 78 },
    { name: "UI/UX Design", level: 84 },
    { name: "Cloud & DevOps", level: 75 },
  ],
};

export type Identity = (typeof profile.identities)[number];

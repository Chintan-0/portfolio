/**
 * ── STORY ────────────────────────────────────────────────
 * The personal journey, told as chapters of an odyssey.
 * Replace with your real milestones — keep the arc.
 */

export interface Chapter {
  id: string;
  chapter: string;
  title: string;
  year: string;
  text: string;
  quote?: { text: string; by: string };
  color: string;
}

export const story: Chapter[] = [
  {
    id: "spark",
    chapter: "Chapter I",
    title: "The First Spark",
    year: "The Beginning",
    text: "It started with a broken game and a stubborn kid who refused to accept 'it just doesn't work.' I opened the files, changed a number, and the character jumped twice as high. That was the moment — the realization that the world behind the screen was editable. I never closed the editor again.",
    quote: {
      text: "Every expert was once a beginner who refused to quit.",
      by: "The rule I live by",
    },
    color: "#fbbf24",
  },
  {
    id: "grind",
    chapter: "Chapter II",
    title: "The Grind Arc",
    year: "The Learning Years",
    text: "Tutorials at 2 AM. Projects that collapsed under their own weight. A hundred half-finished ideas in a folder named 'final_v2_REAL'. But every failure left a scar of knowledge — and slowly, things started to work. Then they started to work *well*.",
    quote: {
      text: "I fell down seven times. I stood up eight.",
      by: "Every shonen protagonist, basically",
    },
    color: "#8b5cf6",
  },
  {
    id: "failure",
    chapter: "Chapter III",
    title: "The Fall",
    year: "The Hard Lesson",
    text: "My most ambitious project died two weeks before launch — over-engineered, under-tested, built for an audience I never talked to. It hurt. But it taught me the lesson no tutorial could: build for humans first, architecture second. That failure is the foundation everything since stands on.",
    color: "#e879f9",
  },
  {
    id: "ascent",
    chapter: "Chapter IV",
    title: "The Ascent",
    year: "Now",
    text: "Today I build systems that ship, interfaces that feel alive, and AI that actually helps. I've stopped counting technologies and started counting the people my work reaches. The grind never ended — it just became joyful.",
    quote: {
      text: "Whether you win or lose, you learn. Then you win.",
      by: "Personal philosophy",
    },
    color: "#22d3ee",
  },
  {
    id: "horizon",
    chapter: "Chapter V",
    title: "The Horizon",
    year: "The Future",
    text: "The goal isn't a title or a company — it's to build things people remember. Experiences that make someone stop and think 'I didn't know software could feel like this.' This website is a promise: the best work is still ahead.",
    quote: {
      text: "The universe is under no obligation to make sense — so I build ones that do.",
      by: "Chintan",
    },
    color: "#34d399",
  },
];

/**
 * ── ANIME CHARACTERS ─────────────────────────────────────
 * Not a list of favorites — a map of values. Each character
 * represents something real about how I think and work.
 */

export interface AnimeCharacter {
  id: string;
  name: string;
  series: string;
  represents: string;
  meaning: string;
  kanji: string;
  color: string;
}

export const characters: AnimeCharacter[] = [
  {
    id: "naruto",
    name: "Naruto",
    series: "Naruto",
    represents: "Relentless Belief",
    meaning:
      "The dead-last who outworked everyone. He taught me that talent is a head start, not a ceiling — persistence rewrites destiny.",
    kanji: "忍",
    color: "#fb923c",
  },
  {
    id: "asta",
    name: "Asta",
    series: "Black Clover",
    represents: "Zero Talent, Infinite Grind",
    meaning:
      "Born with nothing in a world of magic, he trained his body instead. When I feel behind, I remember: your limits are a rumor.",
    kanji: "反",
    color: "#a3a3a3",
  },
  {
    id: "luffy",
    name: "Luffy",
    series: "One Piece",
    represents: "Unshakeable Dreams",
    meaning:
      "He declares his dream out loud and never flinches. Ambition without embarrassment — that's how big things get built.",
    kanji: "夢",
    color: "#ef4444",
  },
  {
    id: "zoro",
    name: "Zoro",
    series: "One Piece",
    represents: "Discipline",
    meaning:
      "Trains in the dark while others sleep. Mastery is boring repetition done with religious intensity. (Also, I too get lost easily.)",
    kanji: "剣",
    color: "#34d399",
  },
  {
    id: "killua",
    name: "Killua",
    series: "Hunter x Hunter",
    represents: "Quiet Genius",
    meaning:
      "Effortless skill hiding deep loyalty. He reminds me that the smartest person in the room doesn't need to prove it.",
    kanji: "電",
    color: "#22d3ee",
  },
  {
    id: "itachi",
    name: "Itachi",
    series: "Naruto",
    represents: "Sacrifice & Foresight",
    meaning:
      "He played the long game at unbearable cost. Some decisions only make sense years later — think in decades, not sprints.",
    kanji: "烏",
    color: "#dc2626",
  },
  {
    id: "levi",
    name: "Levi",
    series: "Attack on Titan",
    represents: "Excellence Under Pressure",
    meaning:
      "Humanity's strongest, and the most precise. Chaos outside, order inside. That's the engineering mindset in a nutshell.",
    kanji: "翼",
    color: "#94a3b8",
  },
  {
    id: "sung-jinwoo",
    name: "Sung Jin-Woo",
    series: "Solo Leveling",
    represents: "Compounding Growth",
    meaning:
      "The weakest hunter who leveled up daily until he was unrecognizable. 1% better every day isn't a cliché — it's an exponent.",
    kanji: "影",
    color: "#8b5cf6",
  },
  {
    id: "gojo",
    name: "Gojo",
    series: "Jujutsu Kaisen",
    represents: "Confidence With Receipts",
    meaning:
      "Throughout heaven and earth, he alone backs it up. Confidence isn't arrogance when you've done the work.",
    kanji: "無",
    color: "#38bdf8",
  },
  {
    id: "l",
    name: "L",
    series: "Death Note",
    represents: "First-Principles Thinking",
    meaning:
      "Sits weird, thinks weirder, solves the unsolvable. Question every assumption — especially the comfortable ones.",
    kanji: "探",
    color: "#94a3b8",
  },
  {
    id: "senku",
    name: "Senku",
    series: "Dr. Stone",
    represents: "Science as Superpower",
    meaning:
      "Rebuilt civilization from zero with knowledge alone. Ten billion percent proof that understanding *how things work* is the ultimate cheat code.",
    kanji: "科",
    color: "#a3e635",
  },
  {
    id: "frieren",
    name: "Frieren",
    series: "Frieren: Beyond Journey's End",
    represents: "The Long View",
    meaning:
      "An immortal learning, too late, to treasure moments. She reminds me why I build at all: time with people is the only non-renewable resource.",
    kanji: "永",
    color: "#34d399",
  },
];

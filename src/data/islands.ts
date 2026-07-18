/**
 * ── SKY ISLANDS ──────────────────────────────────────────
 * The 3D world map. Positions are scene coordinates for the
 * fly-through camera; href is the world each island opens.
 */

export interface SkyIsland {
  id: string;
  label: string;
  emoji: string;
  href: string;
  color: string;
  /** [x, y, z] in scene space */
  pos: [number, number, number];
  scale: number;
  /** seed for the procedural rock shape */
  seed: number;
}

export const SKY_ISLANDS: SkyIsland[] = [
  { id: "projects", label: "Projects", emoji: "💠", href: "#projects", color: "#4f8bff", pos: [-13, 3.2, -5], scale: 1.15, seed: 11 },
  { id: "ailab", label: "AI Lab", emoji: "🧪", href: "#ailab", color: "#00d4ff", pos: [-4.5, 5.2, -9], scale: 0.95, seed: 22 },
  { id: "anime", label: "Anime World", emoji: "⛩️", href: "#nexus", color: "#fb7185", pos: [5.2, 4.4, -10], scale: 1.25, seed: 33 },
  { id: "games", label: "Games", emoji: "🎮", href: "#games", color: "#a855f7", pos: [-11.5, -2.6, 1.5], scale: 1.0, seed: 44 },
  { id: "hobbies", label: "Hobbies", emoji: "🎨", href: "#hobbies", color: "#f59e0b", pos: [5.0, -0.8, -2.5], scale: 0.85, seed: 55 },
  { id: "journey", label: "Journey", emoji: "🌳", href: "#odyssey", color: "#34d399", pos: [13, 2.4, -6], scale: 1.0, seed: 66 },
  { id: "vault", label: "Secret Vault", emoji: "🔒", href: "#vault", color: "#8b9cbd", pos: [-5.2, -4.8, 4.5], scale: 0.8, seed: 77 },
  { id: "contact", label: "Contact", emoji: "🗼", href: "#contact", color: "#e879f9", pos: [11.5, -3.4, 2.5], scale: 0.85, seed: 88 },
];

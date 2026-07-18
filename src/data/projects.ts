/**
 * ── PROJECTS ─────────────────────────────────────────────
 * Each project is a world of its own. Replace these
 * placeholders with your real projects — the structure
 * supports the full journey: story, challenges, stack,
 * lessons, and links.
 */

export interface Project {
  slug: string;
  title: string;
  codename: string;
  tagline: string;
  color: string;
  emoji: string;
  year: string;
  status: "shipped" | "in-orbit" | "prototype";
  story: string;
  inspiration: string;
  problem: string;
  journey: string[];
  challenges: { title: string; solution: string }[];
  stack: string[];
  lessons: string[];
  futureIdeas: string[];
  links: { live?: string; source?: string };
}

export const projects: Project[] = [
  {
    slug: "nebula-ai",
    title: "Nebula AI",
    codename: "PROJECT-01 · NEBULA",
    tagline: "An AI assistant that understands context like a colleague, not a chatbot.",
    color: "#8b5cf6",
    emoji: "🌌",
    year: "2025",
    status: "shipped",
    story:
      "Nebula started as a weekend experiment: could an AI assistant remember the way a teammate does? Three months later it had become a full context-engine with session memory, tool use, and a personality of its own.",
    inspiration:
      "Every AI chat I used felt like talking to a goldfish. I wanted one that felt like it had been in the room the whole time.",
    problem:
      "AI assistants lose context between sessions and can't reason across a user's actual workflow, making them assistants in name only.",
    journey: [
      "Sketched the memory architecture on a whiteboard at 2 AM",
      "Built a prototype with vector recall over conversation history",
      "Rewrote the retrieval layer three times until latency dropped under 200ms",
      "Added tool-use so it could act, not just answer",
      "Shipped to first real users and watched them talk to it like a person",
    ],
    challenges: [
      {
        title: "Memory that scales without drowning in noise",
        solution:
          "Hybrid retrieval: recency-weighted vector search plus a distilled 'facts ledger' that compresses long histories into structured memory.",
      },
      {
        title: "Latency vs. depth of reasoning",
        solution:
          "Streaming-first architecture with speculative retrieval — the context is being fetched while the user is still typing.",
      },
    ],
    stack: ["TypeScript", "Next.js", "Claude API", "PostgreSQL + pgvector", "Redis"],
    lessons: [
      "Users forgive slow answers, but never wrong memories.",
      "Personality is a feature — the assistant people liked most was the one that felt alive.",
    ],
    futureIdeas: ["Voice-first mode", "Multi-agent task delegation", "Local model fallback"],
    links: { live: "#", source: "#" },
  },
  {
    slug: "pixel-forge",
    title: "PixelForge",
    codename: "PROJECT-02 · FORGE",
    tagline: "A browser-based design playground where physics meets pixels.",
    color: "#22d3ee",
    emoji: "⚡",
    year: "2024",
    status: "shipped",
    story:
      "PixelForge began as a challenge: build a design tool where every element obeys physics. Drag a card and it swings. Throw a button and it bounces. It turned into a playground designers actually use for motion prototyping.",
    inspiration:
      "Watching a designer struggle to explain 'bouncy but elegant' to a developer. What if you could just... feel it?",
    problem:
      "Motion design tools output videos, not physics. Developers rebuild animations by eye, and the soul gets lost in translation.",
    journey: [
      "Prototyped a spring-physics engine in a single HTML file",
      "Built the canvas editor with layered scene graphs",
      "Added one-click export to Framer Motion and CSS springs",
      "Open-sourced the physics core",
    ],
    challenges: [
      {
        title: "60fps with hundreds of physics bodies",
        solution:
          "Moved simulation to a WebWorker with a fixed timestep and interpolated rendering — the main thread only paints.",
      },
      {
        title: "Making physics parameters designer-friendly",
        solution:
          "Replaced 'stiffness/damping' with a 2D feel-pad: playful ↔ serious on one axis, snappy ↔ smooth on the other.",
      },
    ],
    stack: ["React", "TypeScript", "Canvas API", "WebWorkers", "Framer Motion"],
    lessons: [
      "The best interface for a number is often not a number.",
      "Open-sourcing the core brought in contributors who found bugs I never would have.",
    ],
    futureIdeas: ["Collaborative editing", "Lottie export", "Plugin API"],
    links: { live: "#", source: "#" },
  },
  {
    slug: "skyframe",
    title: "SkyFrame",
    codename: "PROJECT-03 · SKYFRAME",
    tagline: "Drone cinematography planning with 3D flight-path previews.",
    color: "#fbbf24",
    emoji: "🚁",
    year: "2024",
    status: "in-orbit",
    story:
      "Born from my own drone flights — I kept losing golden-hour light while figuring out camera moves on site. SkyFrame lets you choreograph the entire shot in 3D before the drone ever leaves the ground.",
    inspiration:
      "A perfect sunset wasted because I was fiddling with waypoints instead of flying.",
    problem:
      "Drone pilots plan cinematic shots by trial and error, burning battery and light on rehearsal flights.",
    journey: [
      "Mapped real terrain data into a Three.js scene",
      "Built a spline-based flight path editor with camera preview",
      "Added sun-position simulation for golden-hour planning",
      "Testing exports to real drone waypoint formats",
    ],
    challenges: [
      {
        title: "Rendering real-world terrain smoothly in the browser",
        solution:
          "Tiled elevation meshes with distance-based LOD, streamed as the camera moves.",
      },
      {
        title: "Previewing what the drone camera will actually see",
        solution:
          "A second render pass through a virtual camera that matches the drone's exact sensor and lens profile.",
      },
    ],
    stack: ["Three.js", "React Three Fiber", "Mapbox Terrain", "TypeScript"],
    lessons: [
      "Domain passion is a superpower — I was my own most demanding user.",
      "3D UX is 10x harder than 2D. Constrain the camera, always.",
    ],
    futureIdeas: ["Live telemetry overlay", "Shot library sharing", "Mobile companion app"],
    links: { live: "#" },
  },
  {
    slug: "codearena",
    title: "CodeArena",
    codename: "PROJECT-04 · ARENA",
    tagline: "Multiplayer coding battles with anime-style power-up mechanics.",
    color: "#e879f9",
    emoji: "⚔️",
    year: "2023",
    status: "prototype",
    story:
      "What if leetcode felt like a shonen tournament arc? CodeArena pits two coders against each other in real time — solve faster to charge your special move and sabotage your rival's editor with visual chaos.",
    inspiration:
      "Tournament arcs. Every anime fan knows the feeling — I wanted coding practice to feel like that.",
    problem:
      "Practicing algorithms alone is a grind. Motivation dies without stakes, rivals, and spectacle.",
    journey: [
      "Built real-time duel rooms over WebSockets",
      "Designed the power-up system: screen shake, code rain, editor rotation",
      "Ran a 32-player tournament with friends — chaos, in the best way",
    ],
    challenges: [
      {
        title: "Running untrusted code safely",
        solution:
          "Sandboxed execution in ephemeral containers with strict CPU/memory limits and no network.",
      },
      {
        title: "Keeping duels fair across problem difficulty",
        solution:
          "ELO-style matchmaking plus problem calibration from historical solve times.",
      },
    ],
    stack: ["React", "WebSockets", "Docker", "Node.js", "Monaco Editor"],
    lessons: [
      "Fun is a feature you have to playtest — half my 'great ideas' weren't fun at all.",
      "Real-time systems fail in creative ways. Design for disconnects from day one.",
    ],
    futureIdeas: ["Ranked seasons", "Team battles", "Spectator mode with commentary"],
    links: { source: "#" },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

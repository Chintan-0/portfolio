# 🌌 Chintan's Digital Universe

Not a portfolio — a living world. A cinematic, interactive journey through who I am as a developer, creator, and storyteller. Built with Next.js, React Three Fiber, and an unreasonable attention to detail.

## Run it

```bash
npm install
npm run dev      # → http://localhost:3000
npm run build    # production build (fully static)
```

## Two worlds, one universe

The ☀️/🌙 toggle in the nav travels between two complete experiences (choice is remembered):

- **🌃 Neon City (default)** — indigo night, WebGL starfield + nebulae, the circular city-portal hero ("I BUILD EXPERIENCES"), neon *Dream Build Repeat* sign, stats bar
- **☁️ Sky Islands** — daylight world with drifting clouds and a **day/night system that follows the visitor's local time** (morning gold, bright afternoon, sunset, starry night). "Explore. Play. Discover." hero with **eight floating islands in a real-time 3D scene** (React Three Fiber): procedural low-poly islands with trees and glowing gems, drifting volumetric cloud sprites, a pulsing crystal hub, mouse-parallax overview camera, and **click-to-fly camera travel** — select an island and the camera swoops to it, bursts through a cloud-warp flash, and lands you inside that world. Day-aware scene lighting matches the sky phase

## The worlds

- **🧪 AI Lab** — holographic experiment panels with scanline animations (NOVA Core, Context Engine, Agent Swarm, Dream Compiler)
- **🕹️ Games Arena** — three fully playable mini-games, each hiding an achievement: Typing Sprint (WPM + accuracy scoring), Memory Match (8 pairs, flip animations), Bug Hunt (20-second whack-a-bug with accelerating bugs)
- **🎨 Hobbies** — rooms of a curious life; each hobby expands into its own story
- **🗝️ Secret Vault** — locked until 7 achievements are earned (or the Konami code is entered); contains the developer diary, funniest shipped bug, unreleased prototypes, and portfolio v1
- **📡 Contact portal** — every anime character appears one last time, NOVA thanks the traveler, and the final message invites a conversation

## The experience

- **Boot sequence** — cinematic loading screen that initializes the universe
- **3D starfield** — 2,600 stars + drifting nebulae, mouse-reactive parallax (React Three Fiber)
- **Origin** — hero with typing identity cycle
- **Identity sector** — 3D-tilt identity cards + animated skills constellation
- **The Odyssey** — scroll-driven five-chapter life story with a light-beam timeline
- **The Worlds** — each project is a planet with its own page: story, journey, boss-fight challenges, stack, lessons, future ideas
- **Anime Nexus** — flip cards mapping characters to the values they represent
- **NOVA** — an original scripted AI companion (100% local, zero API): session memory, personality, reacts to your discoveries
- **Achievements** — 14 unlockables tracked in the nav, including Completionist for earning them all
- **Easter eggs** — try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A

## Make it yours — swap the placeholder content

All content lives in data files. No component edits needed:

| File | What's in it |
|---|---|
| [src/data/profile.ts](src/data/profile.ts) | Name, tagline, email, socials, identities, skills |
| [src/data/projects.ts](src/data/projects.ts) | Projects — full journey structure per project |
| [src/data/story.ts](src/data/story.ts) | The five chapters of your odyssey |
| [src/data/characters.ts](src/data/characters.ts) | Anime mentors and what each represents |
| [src/data/companion.ts](src/data/companion.ts) | NOVA's personality: intents, replies, reactions |

Achievements are defined in [src/store/useUniverse.ts](src/store/useUniverse.ts).

## Stack

Next.js 16 (App Router, static export-ready) · TypeScript · Tailwind CSS v4 · React Three Fiber + Three.js · Framer Motion · Zustand

## Roadmap (next layers)

- Character guides appearing contextually per world (dialogue bubbles)
- Weather system (rain, snow, fog) for the Sky Islands
- Per-world ambient soundtracks + UI sounds
- Optional real-LLM mode for NOVA (Claude API behind a route handler)
- 3D camera fly-through navigation between islands (R3F scene graph)

"use client";

import { motion } from "framer-motion";

const ICONS: { id: string; label: string; path: string }[] = [
  {
    id: "hero",
    label: "Home",
    path: "M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5",
  },
  {
    id: "identity",
    label: "Identity",
    path: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  },
  {
    id: "odyssey",
    label: "Journey",
    path: "M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h13M9 7h6",
  },
  {
    id: "projects",
    label: "Projects",
    path: "m8 8-4 4 4 4m8-8 4 4-4 4M14 5l-4 14",
  },
  {
    id: "ailab",
    label: "AI Lab",
    path: "M10 3v5L5 17a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 17L14 8V3M8.5 3h7M7.5 13h9",
  },
  {
    id: "games",
    label: "Games",
    path: "M6 9h4m-2-2v4m7-1h.01M18 8h.01M7 5h10a4 4 0 0 1 4 4v5a3 3 0 0 1-5.2 2L14 14h-4l-1.8 2A3 3 0 0 1 3 14V9a4 4 0 0 1 4-4Z",
  },
  {
    id: "nexus",
    label: "Anime World",
    path: "M12 3l2.4 5.3 5.6.6-4.2 3.9 1.2 5.7L12 15.6l-5 2.9 1.2-5.7L4 8.9l5.6-.6L12 3Z",
  },
  {
    id: "vault",
    label: "Secret Vault",
    path: "M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5V11Zm7 4v3",
  },
  {
    id: "contact",
    label: "Contact",
    path: "M4 6h16v12H4V6Zm0 1 8 6 8-6",
  },
];

export default function SideRail() {
  return (
    <motion.aside
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 3.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
    >
      <div className="glass-strong flex flex-col gap-1 rounded-2xl p-2">
        {ICONS.map((icon) => (
          <a
            key={icon.id}
            href={`#${icon.id}`}
            aria-label={icon.label}
            title={icon.label}
            className="group flex h-10 w-10 items-center justify-center rounded-xl text-ink-faint transition-all hover:bg-aurora-violet/15 hover:text-ink"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-[18px] w-[18px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={icon.path} />
            </svg>
          </a>
        ))}
      </div>
    </motion.aside>
  );
}

"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { useUniverse, type WorldTheme } from "@/store/useUniverse";
import SkyBackdrop from "./SkyBackdrop";

const UniverseCanvas = dynamic(() => import("./UniverseCanvas"), {
  ssr: false,
});

/**
 * Renders the world behind the content — neon starfield or sky islands —
 * and keeps the <html data-theme> attribute + saved preference in sync.
 */
export default function Backdrop() {
  const { theme, setTheme } = useUniverse();

  // Restore the visitor's chosen world once on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cverse-theme") as WorldTheme | null;
      if (saved === "sky" || saved === "neon") setTheme(saved);
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return theme === "sky" ? <SkyBackdrop /> : <UniverseCanvas />;
}

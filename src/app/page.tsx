"use client";

import LoadingScreen from "@/components/LoadingScreen";
import Navigation from "@/components/Navigation";
import SideRail from "@/components/SideRail";
import AmbientPlayer from "@/components/AmbientPlayer";
import AchievementToast from "@/components/AchievementToast";
import Companion from "@/components/companion/Companion";
import Backdrop from "@/components/universe/Backdrop";
import Hero from "@/components/sections/Hero";
import SkyHero from "@/components/sections/SkyHero";
import Identity from "@/components/sections/Identity";
import Odyssey from "@/components/sections/Odyssey";
import Worlds from "@/components/sections/Worlds";
import AILab from "@/components/sections/AILab";
import GamesArena from "@/components/sections/GamesArena";
import AnimeNexus from "@/components/sections/AnimeNexus";
import Hobbies from "@/components/sections/Hobbies";
import SecretVault from "@/components/sections/SecretVault";
import Transmission from "@/components/sections/Transmission";
import { useKonami } from "@/hooks/useKonami";
import { useUniverse } from "@/store/useUniverse";

export default function Home() {
  useKonami();
  const theme = useUniverse((s) => s.theme);

  return (
    <main className="relative">
      <LoadingScreen />
      <Backdrop />
      <Navigation />
      <SideRail />
      <AmbientPlayer />
      <AchievementToast />
      <Companion />

      <div className="relative z-10">
        {theme === "sky" ? <SkyHero /> : <Hero />}
        <Identity />
        <Odyssey />
        <Worlds />
        <AILab />
        <GamesArena />
        <AnimeNexus />
        <Hobbies />
        <SecretVault />
        <Transmission />
      </div>
    </main>
  );
}

"use client";
import Hero from "../components/sections/hero/Hero";
import DocumentMaintenance from "../components/sections/doc/DocumentMaintenance";
import TopTabs, { TopTabKey } from "../components/ui/topTab/TopTabs";
import { useState } from "react";
import GameSlot from "../components/games/neon-void/GameSlot";

export default function Home() {
  const [active, setActive] = useState<TopTabKey>("home");

  return (
    <main>
      <TopTabs active={active} onChange={setActive} />
      <section hidden={active !== "home"}>
        <Hero />
        <GameSlot active={active === "home"} />
        <DocumentMaintenance />
      </section>
      <section hidden={active !== "all"}>
        <DocumentMaintenance all />
      </section>
    </main>
  );
}

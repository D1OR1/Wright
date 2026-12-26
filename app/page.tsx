"use client";
import Hero from "../components/sections/hero/Hero";
import DocumentMaintenance from "../components/sections/doc/DocumentMaintenance";
import TopTabs, { TopTabKey } from "../components/ui/topTab/TopTabs";
import { useState } from "react";
import GameSlot from "../components/games/neon-void/GameSlot";
import Link from "next/link";

export default function Home() {
  const [active, setActive] = useState<TopTabKey>("home");

  return (
    <main>
      <TopTabs active={active} onChange={setActive} />
      <section hidden={active !== "home"}>
        <Hero />
        <aside className="wright-signal"><p>由人类创造，由 AI 持续进化。</p><Link href="/evolution">进入进化实验室 →</Link></aside>
        <GameSlot active={active === "home"} />
        <DocumentMaintenance />
      </section>
      <section hidden={active !== "all"}>
        <DocumentMaintenance all />
      </section>
    </main>
  );
}

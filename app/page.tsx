"use client";
import Hero from "../components/sections/hero/Hero";
import Docs from "../components/sections/doc/Docs";
import AllDocs from "../components/sections/doc/AllDocs";
import TopTabs, { TopTabKey } from "../components/ui/topTab/TopTabs";
import { useState } from "react";
import GameSlot from "../components/games/neon-void/GameSlot";
import Link from "next/link";

export default function Home() {
  const [active, setActive] = useState<TopTabKey>("home");

  const [visitedAllDocs, setVisitedAllDocs] = useState(false);

  function openTab(tab: TopTabKey) {
    if (tab === "all") setVisitedAllDocs(true);
    setActive(tab);
  }

  return (
    <main>
      <TopTabs active={active} onChange={openTab} />
      <section hidden={active !== "home"}>
        <Hero />
        <aside className="wright-signal"><p>由人类创造，由 AI 持续进化。</p><Link href="/evolution">进入进化实验室 →</Link></aside>
        <GameSlot active={active === "home"} />
        <Docs
          onLoadMore={() => {
            openTab("all");
            requestAnimationFrame(() => {
              window.scrollTo({ top: 0 });
            });
          }}
        />
      </section>
      <section hidden={active !== "all"}>
        {visitedAllDocs && <AllDocs />}
      </section>
    </main>
  );
}

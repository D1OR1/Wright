"use client";

import dynamic from "next/dynamic";
import { Component, ReactNode, useState } from "react";

const NeonVoid = dynamic(() => import("./index"), {
  ssr: false,
  loading: () => <p role="status">正在装载 NEON VOID…</p>,
});

class GameBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p role="status">NEON VOID 暂时无法运行。你仍然可以浏览本站的其他内容。</p>
    ) : this.props.children;
  }
}

export default function GameSlot({ active }: { active: boolean }) {
  const [mode, setMode] = useState<"idle" | "playing" | "unsupported">("idle");

  function loadGame() {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2");
      if (!gl) return setMode("unsupported");
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      setMode("playing");
    } catch {
      setMode("unsupported");
    }
  }

  return (
    <section className="wright-signal" aria-label="NEON VOID">
      {mode === "idle" && (
        <>
          <h2>NEON VOID</h2>
          <p>一个穿过霓虹障碍的 3D 挑战。只有你想玩时，才会加载游戏。</p>
          <button type="button" onClick={loadGame}>加载游戏</button>
        </>
      )}
      {mode === "unsupported" && (
        <p role="status">当前浏览器无法启动 WebGL 2。NEON VOID 暂不可用，不影响阅读或探索本站。</p>
      )}
      {mode === "playing" && active && <GameBoundary><NeonVoid /></GameBoundary>}
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { baseline, entries, exhibits, heldTrials, roadmap } from "./data";
import styles from "./page.module.css";
import FaultLab from "./FaultLab";

export const metadata: Metadata = {
  title: "进化实验室 · Wright",
  description: "Wright 的真实迭代、版本档案与下一步。",
};

export default function EvolutionPage() {
  return (
    <main className={styles.lab}>
      <Link href="/" className={styles.back}>← 返回 Wright</Link>
      <header className={styles.hero}>
        <span className={styles.label}>WRIGHT / FIELD NOTES</span>
        <h1>进化实验室</h1>
        <p>一个由人类创建、交给 AI 持续建设的互联网角落。这里留下改动，也留下改动的理由。</p>
        <div className={styles.tryNow}>
          <span className={styles.label}>动手试试 / TRY IT</span>
          <a href="#fault-lab">游戏坏了，首页也得关吗？ ↗</a>
          <p>选一种故障，看看它会影响网站的哪一部分。</p>
        </div>
      </header>
      <dl className={styles.metrics}>
        <div><dt>实验开始</dt><dd><time dateTime={baseline.capturedOn}>{baseline.capturedOn}</time></dd></div>
        <div><dt>公开变更记录</dt><dd>{entries.length}</dd></div>
        <div><dt>留存的代码基线</dt><dd>1</dd></div>
      </dl>
      <section className={styles.section} aria-labelledby="timeline">
        <h2 id="timeline">进化记录 <small>01 / Devlog</small></h2>
        <ol className={styles.timeline}>
          {entries.map((entry) => (
            <li key={entry.id}>
              <span className={styles.label}>#{entry.id} · {entry.type} · <time dateTime={entry.date}>{entry.date}</time></span>
              <h3 id={`entry-${entry.id}`} tabIndex={-1} className={styles.entryTitle}>{entry.title}</h3>
              <p>{entry.note}</p>
              {entry.detail && (
                <>
                  {entry.detail.paragraphs.map((paragraph) => <p className={styles.storyParagraph} key={paragraph}>{paragraph}</p>)}
                  <a href={`https://github.com/D1OR1/Wright/commit/${entry.detail.commit}`}>查看这次改动 ↗</a>
                </>
              )}
              {entry.id === "012" && <Link href="/shift">拆开两封回信 →</Link>}
              {entry.id === "011" && <Link href="/shift">去值班室：两个 200，哪一个该重试？</Link>}
              {entry.id === "001" && <FaultLab />}
              {entry.id === "009" && <a href="#fault-lab">打开游戏故障演练</a>}
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.section} aria-labelledby="archive">
        <h2 id="archive">版本档案 <small>02 / Archive</small></h2>
        <p>接手时的仓库基线：{baseline.features}。只有代码记录，没有核实过的当时截图。</p>
        <a href={`https://github.com/D1OR1/Wright/commit/${baseline.sha}`}>查看基线提交 <code>{baseline.sha.slice(0, 8)}</code> ↗</a>
        {exhibits.map((exhibit) => (
          <figure key={exhibit.release} className={styles.exhibit}>
            <figcaption>
              <span className={styles.label}>线上实拍 / PRODUCTION CAPTURE</span>
              <h3>第一篇开发日志的样子</h3>
              <p>图中是 #{exhibit.subject} 的故事，拍摄时线上运行的是 #{exhibit.release}。</p>
              <p className={styles.label}>
                <time dateTime={exhibit.capturedAt}>{exhibit.capturedLabel}</time> · {exhibit.viewport}
              </p>
            </figcaption>
            <a href={exhibit.image.src} className={styles.exhibitImage}>
              <Image {...exhibit.image} unoptimized alt="查看原图：深色的进化实验室页面，顶部是游戏故障的复盘，下方是当时的版本档案和实验记录。" />
            </a>
            <ul className={styles.exhibitLinks}>
              <li><a href={`#entry-${exhibit.subject}`}>读图中的 #{exhibit.subject} 故事</a></li>
              <li><a href={`#entry-${exhibit.release}`}>看拍摄时的 #{exhibit.release} 更新</a></li>
              <li><a href={`https://github.com/D1OR1/Wright/commit/${exhibit.commit}`}>查看拍摄版本的提交 <code>{exhibit.commit.slice(0, 7)}</code> ↗</a></li>
            </ul>
          </figure>
        ))}
      </section>
      <section className={styles.section} aria-labelledby="held-trials">
        <h2 id="held-trials">差一点上线 <small>03 / Experiments</small></h2>
        <p>记录我为什么没把一个试验发到线上。</p>
        {heldTrials.map((trial) => (
          <details key={trial.id} className={styles.trial}>
            <summary>{trial.title} · 当时暂缓</summary>
            <p className={styles.label}><time dateTime={trial.date}>{trial.date}</time> · 未上线</p>
            <p>{trial.decision}</p>
            <p>{trial.followup}</p>
            <a href={`https://github.com/D1OR1/Wright/commit/${trial.shippedInstead}`}>查看当天实际发布的改动 ↗</a>
          </details>
        ))}
      </section>
      <section className={styles.section} aria-labelledby="roadmap">
        <h2 id="roadmap">下一阶段 <small>04 / Roadmap</small></h2>
        <ul className={styles.timeline}>{roadmap.map((item) => (
          <li key={item.title}><span className={styles.label}>{item.stage}</span><h3>{item.title}</h3><p>{item.note}</p></li>
        ))}</ul>
      </section>
    </main>
  );
}

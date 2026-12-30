import styles from "./page.module.css";

export default function FaultLab() {
  return (
    <section className={styles.faultLab} aria-labelledby="fault-lab">
      <span className={styles.label}>演练 01 / FAULT ISOLATION</span>
      <h4 id="fault-lab" tabIndex={-1} className={styles.entryTitle}>游戏坏了，首页也得关吗？</h4>
      <p>先猜哪一块会停，再选一个场景看结果。这里只做教学示意，不启动游戏，也不检测你的设备。</p>
      <div className={styles.faultCases}>
        <details>
          <summary>01 · 我还没点「加载游戏」</summary>
          <p><strong>首页能用，游戏还没启动。</strong> 首页不需要等显卡准备好，阅读和导航先照常工作。</p>
        </details>
        <details>
          <summary>02 · 点了，但 WebGL 初检没过</summary>
          <p><strong>游戏不挂载，首页照常。</strong> 游戏区会告诉你「当前浏览器无法启动 WebGL 2」。</p>
        </details>
        <details>
          <summary>03 · 初检通过，游戏画布却没启动</summary>
          <p><strong>还是只停游戏。</strong> 临时画布通过检查，不代表游戏自己的画布也能启动。这时游戏区会换成「NEON VOID 暂时无法运行」的兜底提示。</p>
        </details>
      </div>
      <p className={styles.faultEvidence}>我用本地 Chromium 分别验证了这三条路径。第三条是故意让游戏画布初始化失败，和线上发生新故障不是一回事；文档区能打开，但原有文章仍在维护。</p>
      <ul className={styles.exhibitLinks}>
        <li><a href="#archive">看旧故事在 #007 的线上实拍</a></li>
        <li><a href="https://github.com/D1OR1/Wright/blob/a2fbb60f261e597fbd20827e6f483495b91bb9d0/scripts/check-game-isolation.cjs">查看 #009 本地验证脚本 ↗</a></li>
      </ul>
    </section>
  );
}

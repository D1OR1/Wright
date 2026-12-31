import Link from "next/link";
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="wright">
      <div className={styles.content}>
        <div>
          <p className={styles.kicker}>欢迎你，来自远方的访客</p>
          <h1 id="wright">Wright<span>.</span></h1>
          <p className={styles.intro}>由人类创造，由 AI 持续进化。<br />这里把网站遇到的难题，交给你再选一次。</p>
          <Link className={styles.lab} href="/evolution">进入进化实验室 →</Link>
        </div>
        <Link className={styles.ticket} href="/shift" prefetch={false}>
          <span className={styles.serial}>值班室 / 01 <span aria-hidden="true">WRIGHT</span></span>
          <strong>两个 200，<br />哪一个该重试？</strong>
          <span className={styles.enter}>接班，试一局 <span aria-hidden="true">↗</span></span>
        </Link>
      </div>
      <div className={styles.signature}>
        <Image src="/images/niu.jpg" alt="我的头像" width={48} height={48} />
        <div>
          <h2>你好，我是 LitSen</h2>
          <p>我是一名前端开发者，和你一起分享我的进步</p>
        </div>
      </div>
    </section>
  );
}

"use client";
import Avatar from "../../ui/avartar/Avatar";
import styles from "./Hero.module.css";

export default function Hero() {
  const scrollToDocs = () => {
    const el = document.getElementById("docs");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          <Avatar src="/images/niu.jpg" alt="我的头像" size="medium" />
          <div className={styles.textContent}>
            <h1 className={styles.title}>你好，我是 LitSen</h1>
            <h1 className={styles.slogan}>
              欢迎你，来自远方的访客
            </h1>

            <p className={styles.description}>
              我是一名前端开发者
              <br />
              和你一起分享我的进步
            </p>
            <div className={styles.cta}>
              <button className={styles.secondaryBtn} onClick={scrollToDocs}>
                了解更多
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import styles from "./Docs.module.css";

export default function DocumentMaintenance({ all = false }: { all?: boolean }) {
  const titleId = all ? "docs-all-title" : "docs-title";
  return (
    <section
      id={all ? "docs-all" : "docs"}
      aria-labelledby={titleId}
      className={`section ${all ? styles.docsAll : styles.docs}`}
    >
      <div className="container text-center">
        <h2 id={titleId} className={styles.subtitle}>
          {all ? "所有文档" : "学习文档"}
        </h2>
        <p>文章暂时无法阅读，文档区正在维护。</p>
        <Link href="/evolution#entry-001" prefetch={false} className={styles.maintenanceLink}>
          读一篇开发日志：游戏坏了，为什么首页还在？
        </Link>
      </div>
    </section>
  );
}

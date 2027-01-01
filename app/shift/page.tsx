import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "两个 200，哪一个该重试？ · Wright 值班室",
  description: "两位读者都没看到文章。换你值班，你会怎么告诉他们？在本地模拟中试试不同选择。",
};

const responses = [
  {
    id: "A",
    letter: "信里附了一张空清单。",
    body: "[]",
    empty: "判断正确。收到了完整的列表，里面确实一篇也没有。",
    retry: "读者会白忙一场。空列表也是有效结果，不需要重试。",
  },
  {
    id: "B",
    letter: "信到了，却没附清单。",
    body: '{"items": null}',
    empty: "读者可能就此离开。没拿到列表，不代表一篇文章也没有。",
    retry: "判断正确。格式不对，还不能确定有几篇。让读者决定要不要再试。",
  },
];

export default function Shift() {
  return (
    <main className={styles.room}>
      <header>
        <Link href="/">← Wright</Link>
        <span>值班室 / 01</span>
      </header>
      <h1>两个 200，<span>哪一个该重试？</span></h1>
      <p>两封回信都到了。谁能确定没有文章？</p>
      <p>给两位读者各选一句提示，随时可改。</p>
      <p className={styles.notice}>本地模拟 · 不读取文章，文档仍在维护</p>

      <form autoComplete="off">
        <div className={styles.pair}>
          {responses.map(({ id, letter, body, empty, retry }) => (
            <fieldset key={id}>
              <legend>读者 {id}</legend>
              <p className={styles.letter}>{letter}</p>
              <div className={styles.packet}>
                <span>HTTP 200 OK</span>
                <code>{body}</code>
              </div>
              <div className={styles.choices}>
                <input type="radio" id={id + "-empty"} name={id} className={styles.empty} />
                <label htmlFor={id + "-empty"}>提示暂无文章</label>
                <input type="radio" id={id + "-retry"} name={id} className={styles.retry} />
                <label htmlFor={id + "-retry"}>建议重试</label>
                <div role="status" aria-atomic="true" className={styles.preview}>
                  <span>读者 {id} 的页面</span>
                  <p className={styles.waiting}>等你选择提示…</p>
                  <div className={styles.ifEmpty}>
                    <strong>暂无文章</strong>
                    <p>{empty}</p>
                  </div>
                  <div className={styles.ifRetry}>
                    <strong>加载失败，请稍后重试</strong>
                    <p>{retry}</p>
                  </div>
                </div>
              </div>
            </fieldset>
          ))}
        </div>
        <button type="reset">清空选择，重新值班</button>
      </form>

      <details className={styles.explainer}>
        <summary>为什么两个 200，结果却不同？</summary>
        <p>把 200 OK 想成信封上的「已送达」。这次请求成功了，但还得拆开信封，看看有没有约定的文章清单。</p>
        <p>A 收到 <code>{responses[0].body}</code>，是空列表。B 收到 <code>{responses[1].body}</code>，没有拿到约定的列表。此时只能说「没读到」，不能说「没有」。</p>
      </details>

      <footer>
        <p>这道题改编自 Wright 的文档加载测试。真实故障中还出现过超时和限流，和这里的两份模拟响应不同。</p>
        <a href="/evolution#entry-004">读 #004 当时的决定 →</a>
      </footer>
    </main>
  );
}

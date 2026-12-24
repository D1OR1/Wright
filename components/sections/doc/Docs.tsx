"use client";
import styles from "./Docs.module.css";
import { jumpToArticle } from "./utils";
import Article from "./Article";
import SkeletonCard from "@/components/ui/skeleton/SkeletonCard";

import { useArticleStream } from "./useArticleStream";
import ArticleStatus from "./ArticleStatus";
import { defaultRepo } from "@/config";

export default function Docs({ onLoadMore }: { onLoadMore: () => void }) {
  const {
    articles: dataList,
    loading,
    error,
    loadMore,
  } = useArticleStream({
    repo: defaultRepo,
    limit: 6,
  });

  const visible = dataList.filter(Boolean).slice(0, 6);

  return (
    <section id="docs" className={`section ${styles.docs}`}>
      <div className="container">
        <div className="text-center">
          <p className={styles.subtitle}>分享我的学习文档</p>
        </div>

        <div className={styles.docsGrid}>
          {visible.map((data) => (
                <Article
                  key={data.id}
                  title={data.title}
                  description={data.description}
                  body={data.body}
                  body_html={data.body_html}
                  date={data.published_at}
                  count={data.word_count}
                  onReadMore={() => {
                    window.open(jumpToArticle(data.id));
                  }}
                />
          ))}
          {loading && Array.from({ length: 6 - visible.length }, (_, i) => <SkeletonCard key={i} />)}
        </div>
        <ArticleStatus loading={loading} error={error} empty={!visible.length} onRetry={() => void loadMore(true)} />

        <div className="text-center">
          <button className={styles.loadMoreBtn} onClick={onLoadMore}>
            加载更多
          </button>
        </div>
      </div>
    </section>
  );
}

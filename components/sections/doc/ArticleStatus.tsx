import styles from "./Docs.module.css";

export default function ArticleStatus({ loading, error, empty, onRetry }: {
  loading: boolean;
  error: string | null;
  empty: boolean;
  onRetry: () => void;
}) {
  return (
    <div className="text-center">
      <p role="status">{loading ? "正在加载文档…" : error ?? (empty ? "暂无可阅读的文档。" : "")}</p>
      {error && !loading && (
        <button type="button" className={styles.loadMoreBtn} onClick={onRetry}>重试</button>
      )}
    </div>
  );
}

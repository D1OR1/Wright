import { useState, useCallback, useEffect, useRef } from "react";
import { ArticleType, fetchArticlesStream } from "./utils";

interface UseArticleStreamOptions {
  repo: string;
  limit?: number;
  pageSize?: number;
}

const BATCH_TIMEOUT_MS = 15_000;

export function useArticleStream({ repo, limit, pageSize = 10 }: UseArticleStreamOptions) {
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const cursor = useRef(0);
  const active = useRef<AbortController | null>(null);

  const loadMore = useCallback(async (retry = false) => {
    if (active.current || !hasMore || (error && !retry)) return;
    const controller = new AbortController();
    active.current = controller;
    setLoading(true);
    setError(null);
    let timedOut = false;
    const timeout = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, BATCH_TIMEOUT_MS);
    const startIndex = cursor.current;

    try {
      const batch = await fetchArticlesStream({
        repo,
        startIndex,
        limit: limit ?? pageSize,
        onArticleFound: (article, index) => {
          if (active.current !== controller || controller.signal.aborted) return;
          setArticles((previous) => {
            const next = [...previous];
            next[index] = article;
            return next;
          });
        },
        abortSignal: controller.signal,
      });
      if (active.current !== controller) return;
      if (timedOut) throw new Error("Timed out");
      if (batch.failed) {
        setError("部分文档未能加载，请重试。");
      } else {
        cursor.current = batch.nextIndex;
        setHasMore(limit ? false : batch.hasMore);
      }
    } catch {
      if (active.current !== controller) return;
      setError(timedOut ? "加载超时，请重试。" : "暂时无法加载文档，请重试。");
    } finally {
      clearTimeout(timeout);
      if (active.current === controller) {
        active.current = null;
        setLoading(false);
      }
    }
  }, [repo, limit, pageSize, hasMore, error]);

  useEffect(() => {
    void loadMore();
    return () => {
      active.current?.abort();
      active.current = null;
    };
    // Initial load only; pagination and retries are explicit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { articles, loading, error, hasMore, loadMore };
}

'use client';

import { useEffect, useCallback, useRef, useState } from 'react';
import useAppStore, { selectNews } from '@/store/useAppStore';
import { getTopHeadlines } from '@/services/newsService';

const ROTATION_INTERVAL = 2000; // 2 seconds

/**
 * Hook to manage news fetching, auto-rotation, and pause-on-hover
 */
export function useNews() {
  const news = useAppStore(selectNews);
  const setNewsLoading = useAppStore((s) => s.setNewsLoading);
  const setNewsArticles = useAppStore((s) => s.setNewsArticles);
  const setNewsError = useAppStore((s) => s.setNewsError);
  const nextNewsArticle = useAppStore((s) => s.nextNewsArticle);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const fetchNews = useCallback(async () => {
    setNewsLoading();
    try {
      const articles = await getTopHeadlines();
      setNewsArticles(articles);
    } catch (err) {
      setNewsError(err.message);
    }
  }, [setNewsLoading, setNewsArticles, setNewsError]);

  // Initial fetch
  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  // Auto-rotation with pause support
  useEffect(() => {
    if (isPaused || news.articles.length === 0) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      nextNewsArticle();
    }, ROTATION_INTERVAL);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, news.articles.length, nextNewsArticle]);

  const pause = useCallback(() => setIsPaused(true), []);
  const resume = useCallback(() => setIsPaused(false), []);

  const currentArticle = news.articles[news.currentIndex] || null;

  return {
    ...news,
    currentArticle,
    isPaused,
    pause,
    resume,
    refetch: fetchNews,
  };
}

export default useNews;

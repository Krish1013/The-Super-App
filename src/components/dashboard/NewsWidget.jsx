'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useNews } from '@/hooks/useNews';
import Skeleton from '@/components/ui/Skeleton';
import { IoRefresh } from 'react-icons/io5';

/**
 * News Widget — Matches Figma Page 3/4
 * Light/cyan card with large image, title, date, description
 * Auto-rotates every 2 seconds with fade animation
 */
export default function NewsWidget() {
  const {
    articles,
    currentArticle,
    currentIndex,
    loading,
    error,
    isPaused,
    pause,
    resume,
    refetch,
  } = useNews();

  if (loading) {
    return (
      <div className="rounded-2xl overflow-hidden h-full bg-white p-0">
        <Skeleton height="200px" className="w-full" rounded="" />
        <div className="p-4 space-y-2">
          <Skeleton height="20px" className="w-3/4" />
          <Skeleton height="14px" className="w-1/2" />
          <Skeleton height="80px" className="w-full" />
        </div>
      </div>
    );
  }

  if (error && articles.length === 0) {
    return (
      <div className="rounded-2xl overflow-hidden h-full flex flex-col items-center justify-center text-center p-6" style={{ background: '#1a1a2e' }}>
        <p className="text-red-400 mb-3 text-sm">Failed to load news</p>
        <button
          onClick={refetch}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm text-white transition-colors"
        >
          <IoRefresh className="w-4 h-4" />
          Retry
        </button>
      </div>
    );
  }

  if (!currentArticle) {
    return (
      <div className="rounded-2xl overflow-hidden h-full flex items-center justify-center" style={{ background: '#1a1a2e' }}>
        <p className="text-gray-500">No news available</p>
      </div>
    );
  }

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    const month = d.getMonth() + 1;
    const day = d.getDate();
    const year = d.getFullYear();
    const hours = d.getHours();
    const mins = String(d.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const h12 = hours % 12 || 12;
    return `${month}-${day}-${year} | ${String(h12).padStart(2, '0')}:${mins} ${ampm}`;
  };

  return (
    <motion.div
      className="rounded-2xl overflow-hidden h-full flex flex-col"
      style={{ background: '#87CEEB' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col h-full"
        >
          {/* Article image */}
          {currentArticle.image && (
            <div className="w-full h-48 flex-shrink-0">
              <img
                src={currentArticle.image}
                alt={currentArticle.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          )}

          {/* Content on sky blue background */}
          <div className="p-4 flex-1 flex flex-col">
            {/* Title */}
            <h4 className="text-base font-bold text-gray-900 line-clamp-2 mb-1">
              {currentArticle.title}
            </h4>

            {/* Date */}
            <p className="text-xs text-gray-600 mb-2">
              {formatDate(currentArticle.publishedAt)}
            </p>

            {/* Description */}
            {currentArticle.description && (
              <p className="text-sm text-gray-800 leading-relaxed line-clamp-5 flex-1">
                {currentArticle.description}
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

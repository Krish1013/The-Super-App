'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import MovieCard from './MovieCard';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

/**
 * Horizontal scrollable row of movie cards grouped by category
 */
export default function CategoryRow({ categoryName, movies, onMovieClick }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = direction === 'left' ? -300 : 300;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <motion.section
      className="mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Category title */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">{categoryName}</h2>
        <div className="hidden sm:flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors focus:outline-none"
            aria-label={`Scroll ${categoryName} left`}
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors focus:outline-none"
            aria-label={`Scroll ${categoryName} right`}
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal scroll container */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="flex-shrink-0 w-[160px] sm:w-[180px] lg:w-[200px] snap-start"
          >
            <MovieCard movie={movie} onClick={onMovieClick} />
          </div>
        ))}
      </div>
    </motion.section>
  );
}

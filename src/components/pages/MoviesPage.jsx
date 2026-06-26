'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import DashboardLayout from '@/components/layout/DashboardLayout';
import MovieDetailModal from '@/components/movies/MovieDetailModal';
import useAppStore, { selectUser, selectCategories } from '@/store/useAppStore';
import { CATEGORIES } from '@/constants/categories';
import { getMoviesForCategory } from '@/services/movieService';
import Skeleton from '@/components/ui/Skeleton';
import { IoRefresh } from 'react-icons/io5';
import { MdMovieFilter } from 'react-icons/md';

/**
 * Entertainment Page — Matches Figma Page 5
 * No sidebar. Header: "Super app" + user avatar. "Entertainment according to your choice"
 * Category rows with movie poster grids
 */
export default function MoviesPage() {
  const router = useRouter();
  const user = useAppStore(selectUser);
  const selectedCategoryIds = useAppStore(selectCategories);
  const movies = useAppStore((s) => s.movies);
  const setMoviesByCategory = useAppStore((s) => s.setMoviesByCategory);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  const selectedCats = CATEGORIES.filter((c) =>
    selectedCategoryIds.includes(c.id)
  );

  const initials = user.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const fetchAllMovies = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    let hasError = false;
    let errorMsg = '';

    try {
      await Promise.all(
        selectedCats.map(async (cat) => {
          if (movies.byCategory[cat.id]?.length > 0) return;
          try {
            const results = await getMoviesForCategory(cat);
            setMoviesByCategory(cat.id, results);
          } catch (err) {
            hasError = true;
            errorMsg = err.message;
          }
        })
      );
    } finally {
      setLoading(false);
      if (hasError && Object.keys(movies.byCategory).length === 0) {
        setFetchError(errorMsg || 'Failed to load movies');
      }
    }
  }, [selectedCats, movies.byCategory, setMoviesByCategory]);

  useEffect(() => {
    fetchAllMovies();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const hasMovies = selectedCats.some(
    (cat) => (movies.byCategory[cat.id] || []).length > 0
  );

  return (
    <DashboardLayout>
      <motion.div
        className="p-6 lg:p-8 max-w-[1400px] mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header — Matches Figma Page 5 */}
        <div className="flex items-center justify-between mb-2">
          <h2
            className="text-xl font-bold text-green-500"
            style={{ fontStyle: 'italic' }}
          >
            Super app
          </h2>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white border-2 border-purple-500"
            style={{ background: 'linear-gradient(135deg, #6366F1, #A855F7)' }}
          >
            {initials}
          </div>
        </div>

        <h1 className="text-xl font-bold text-white mb-6">
          Entertainment according to your choice
        </h1>

        {/* Loading skeleton */}
        {loading && !hasMovies ? (
          <div className="space-y-8">
            {[1, 2, 3].map((i) => (
              <div key={i}>
                <Skeleton height="20px" className="w-24 mb-3" />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((j) => (
                    <Skeleton key={j} height="160px" className="rounded-xl" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : fetchError && !hasMovies ? (
          /* Error state */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
              <MdMovieFilter className="w-8 h-8 text-red-400" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2">Unable to load movies</h2>
            <p className="text-gray-400 text-sm mb-1">{fetchError}</p>
            <p className="text-gray-500 text-xs mb-5">
              Set <code className="bg-gray-800 px-1 rounded text-green-400">NEXT_PUBLIC_TMDB_API_KEY</code> in <code className="bg-gray-800 px-1 rounded text-green-400">.env.local</code>
            </p>
            <button
              onClick={fetchAllMovies}
              className="flex items-center gap-2 px-6 py-2.5 bg-green-600 hover:bg-green-700 rounded-lg text-white font-bold transition-colors cursor-pointer"
            >
              <IoRefresh className="w-4 h-4" />
              Retry
            </button>
          </div>
        ) : (
          /* Movie category rows — Matches Figma: category label + 4-column poster grid */
          <div className="space-y-8">
            {selectedCats.map((cat) => {
              const catMovies = movies.byCategory[cat.id] || [];
              if (catMovies.length === 0) return null;
              return (
                <section key={cat.id}>
                  <h3 className="text-base font-bold text-white/80 mb-3">{cat.name}</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {catMovies.slice(0, 5).map((movie) => {
                      if (!movie.posterPath) return null;
                      return (
                        <motion.button
                          key={movie.id}
                          type="button"
                          onClick={() => setSelectedMovie(movie)}
                          className="relative rounded-xl overflow-hidden bg-gray-800 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-green-500"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                          <div className="aspect-[2/3] relative">
                            <Image
                              src={movie.posterPath}
                              alt={movie.title}
                              fill
                              sizes="200px"
                              className="object-cover transition-transform duration-300 group-hover:scale-110"
                              unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* Back to dashboard */}
        <div className="flex justify-center mt-10">
          <motion.button
            onClick={() => router.push('/dashboard')}
            className="px-8 py-2.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-white font-bold text-sm transition-colors cursor-pointer"
            whileHover={{ scale: 1.03 }}
          >
            ← Back to Dashboard
          </motion.button>
        </div>

        {/* Movie Detail Modal */}
        <MovieDetailModal
          movie={selectedMovie}
          isOpen={!!selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      </motion.div>
    </DashboardLayout>
  );
}

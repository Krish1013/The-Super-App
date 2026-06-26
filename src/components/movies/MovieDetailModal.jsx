'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Modal from '@/components/ui/Modal';
import { getMovieDetails } from '@/services/movieService';
import Skeleton from '@/components/ui/Skeleton';
import { FiStar, FiClock, FiCalendar } from 'react-icons/fi';

/**
 * Movie detail modal — works with OMDB data format
 * Shows poster, title, genres, rating, runtime, plot, cast, director
 */
export default function MovieDetailModal({ movie, isOpen, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDetails = useCallback(async () => {
    if (!movie?.id) return;
    setLoading(true);
    try {
      const data = await getMovieDetails(movie.id);
      setDetails(data);
    } catch (err) {
      console.error('[MovieDetail]', err);
    } finally {
      setLoading(false);
    }
  }, [movie?.id]);

  useEffect(() => {
    if (isOpen && movie?.id) {
      fetchDetails();
    } else {
      setDetails(null);
    }
  }, [isOpen, movie?.id, fetchDetails]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" title={movie?.title}>
      {loading ? (
        <div className="p-8 space-y-4">
          <div className="flex gap-6">
            <Skeleton height="300px" className="w-48 flex-shrink-0" />
            <div className="flex-1 space-y-3">
              <Skeleton height="32px" className="w-3/4" />
              <Skeleton height="20px" className="w-1/2" />
              <Skeleton height="100px" className="w-full" />
            </div>
          </div>
        </div>
      ) : details ? (
        <div className="p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Poster */}
            {details.posterPath && (
              <div className="relative w-48 h-72 flex-shrink-0 rounded-xl overflow-hidden shadow-2xl mx-auto sm:mx-0">
                <Image
                  src={details.posterPath}
                  alt={details.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}

            {/* Info */}
            <div className="flex-1">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-1">
                {details.title}
              </h2>

              {details.rated && details.rated !== 'N/A' && (
                <span className="inline-block px-2 py-0.5 text-xs rounded bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 mb-3">
                  {details.rated}
                </span>
              )}

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4">
                {details.rating && (
                  <span className="flex items-center gap-1.5 text-yellow-400">
                    <FiStar className="w-4 h-4 fill-yellow-400" />
                    {details.rating}/10
                  </span>
                )}
                {details.runtime > 0 && (
                  <span className="flex items-center gap-1.5">
                    <FiClock className="w-4 h-4" />
                    {details.runtime} min
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <FiCalendar className="w-4 h-4" />
                  {details.releaseDate || details.releaseYear}
                </span>
              </div>

              {/* Genres */}
              {details.genres?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {details.genres.map((genre) => (
                    <span
                      key={genre}
                      className="px-3 py-1 text-xs rounded-full bg-green-500/15 text-green-400 border border-green-500/20"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              )}

              {/* Director */}
              {details.director && details.director !== 'N/A' && (
                <p className="text-sm text-gray-400 mb-2">
                  <span className="text-white font-medium">Director:</span> {details.director}
                </p>
              )}

              {/* Awards */}
              {details.awards && details.awards !== 'N/A' && (
                <p className="text-sm text-yellow-400/80 mb-2">
                  🏆 {details.awards}
                </p>
              )}
            </div>
          </div>

          {/* Overview / Plot */}
          {details.overview && details.overview !== 'N/A' && (
            <div className="mt-6">
              <h3 className="text-lg font-bold text-white mb-2">Plot</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {details.overview}
              </p>
            </div>
          )}

          {/* Cast */}
          {details.cast?.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-bold text-white mb-3">Cast</h3>
              <div className="flex flex-wrap gap-2">
                {details.cast.map((member) => (
                  <span
                    key={member.id}
                    className="px-3 py-1.5 text-sm rounded-full bg-white/5 text-gray-300 border border-white/10"
                  >
                    {member.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Box Office */}
          {details.boxOffice && details.boxOffice !== 'N/A' && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-sm text-gray-400">
                <span className="text-white font-medium">Box Office:</span> {details.boxOffice}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="p-8 text-center text-gray-500">
          No details available
        </div>
      )}
    </Modal>
  );
}

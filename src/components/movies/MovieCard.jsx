'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiStar } from 'react-icons/fi';

/**
 * Movie card with poster, hover scale/glow, and click handler
 */
export default function MovieCard({ movie, onClick }) {
  if (!movie.posterPath) return null;

  return (
    <motion.button
      type="button"
      onClick={() => onClick(movie)}
      className="
        relative group
        w-full rounded-xl overflow-hidden
        bg-[#2A2A3C]
        movie-glow cursor-pointer
        focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-[#1E1E2E]
      "
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      aria-label={`View details for ${movie.title}`}
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] w-full">
        <Image
          src={movie.posterPath}
          alt={movie.title}
          fill
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 200px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          unoptimized
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Info */}
      <div className="p-3">
        <h4 className="text-sm font-bold text-white truncate">{movie.title}</h4>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-xs text-gray-500">{movie.releaseYear}</span>
          <span className="flex items-center gap-1 text-xs text-yellow-400">
            <FiStar className="w-3 h-3 fill-yellow-400" />
            {movie.rating}
          </span>
        </div>
      </div>
    </motion.button>
  );
}

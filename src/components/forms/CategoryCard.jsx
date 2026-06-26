'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

/**
 * Category card with selectable state, colored background, and green border on selection
 * Matches Figma: 250×251px cards, 6px green border when selected
 */
export default function CategoryCard({ category, isSelected, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={() => onToggle(category.id)}
      className={`
        relative w-full aspect-square overflow-hidden rounded-xl
        cursor-pointer group
        transition-all duration-300
        focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-[#1E1E2E]
        ${
          isSelected
            ? 'ring-[6px] ring-[#11B800] shadow-lg shadow-green-500/20'
            : 'ring-0 hover:ring-2 hover:ring-white/20'
        }
      `}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      layout
      aria-pressed={isSelected}
      aria-label={`${category.name} category${isSelected ? ' (selected)' : ''}`}
    >
      {/* Background color */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: category.color }}
      />

      {/* Category image */}
      <div className="absolute inset-0 flex items-end justify-center">
        <div className="relative w-[80%] h-[65%]">
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes="250px"
            className="object-cover rounded-lg"
            unoptimized
          />
        </div>
      </div>

      {/* Category name overlay */}
      <div className="absolute top-3 left-3 z-10">
        <span className="text-white font-bold text-lg drop-shadow-lg">
          {category.name}
        </span>
      </div>

      {/* Selection checkmark */}
      {isSelected && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          className="absolute top-3 right-3 z-10 w-7 h-7 bg-[#11B800] rounded-full flex items-center justify-center"
        >
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </motion.div>
      )}
    </motion.button>
  );
}

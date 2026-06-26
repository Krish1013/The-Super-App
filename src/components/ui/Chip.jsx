'use client';

import { motion } from 'framer-motion';
import { IoClose } from 'react-icons/io5';

/**
 * Selected category chip — green bg, removable, matching Figma
 */
export default function Chip({ label, onRemove, color = '#11B800' }) {
  return (
    <motion.span
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.2 }}
      className="
        inline-flex items-center gap-1.5
        px-4 py-2
        rounded-full
        text-sm font-medium text-white
        cursor-default
      "
      style={{ backgroundColor: color }}
    >
      {label}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="
            flex items-center justify-center
            w-5 h-5 rounded-full
            hover:bg-black/20
            transition-colors duration-150
            focus:outline-none
          "
          aria-label={`Remove ${label}`}
        >
          <IoClose className="w-3.5 h-3.5" />
        </button>
      )}
    </motion.span>
  );
}

'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import useAppStore, { selectNotes } from '@/store/useAppStore';
import { useDebounce } from '@/hooks/useDebounce';

/**
 * Notes Widget — Matches Figma Page 4
 * "All notes" header, scrollable textarea, auto-saves to localStorage via Zustand
 */
export default function NotesWidget() {
  const storedNotes = useAppStore(selectNotes);
  const setNotes = useAppStore((s) => s.setNotes);
  const [localNotes, setLocalNotes] = useState(storedNotes);
  const debouncedNotes = useDebounce(localNotes, 500);

  useEffect(() => {
    setLocalNotes(storedNotes);
  }, [storedNotes]);

  useEffect(() => {
    if (debouncedNotes !== storedNotes) {
      setNotes(debouncedNotes);
    }
  }, [debouncedNotes, storedNotes, setNotes]);

  const handleChange = useCallback((e) => {
    setLocalNotes(e.target.value);
  }, []);

  const handleClear = useCallback(() => {
    setLocalNotes('');
    setNotes('');
  }, [setNotes]);

  return (
    <motion.div
      className="rounded-2xl h-full flex flex-col overflow-hidden"
      style={{ background: '#1a1a2e' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-2">
        <h3 className="text-lg font-bold text-white">All notes</h3>
        {localNotes && (
          <button
            onClick={handleClear}
            className="text-xs text-red-400 hover:text-red-300 transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {/* Notes content area with scrolling */}
      <div className="flex-1 px-5 pb-5 overflow-hidden">
        <textarea
          value={localNotes}
          onChange={handleChange}
          placeholder="This is how I am going to learn MERN Stack in next 3 months..."
          className="
            w-full h-full min-h-[140px]
            bg-transparent
            text-white text-sm leading-relaxed
            placeholder-gray-500
            border-none
            focus:outline-none
            resize-none
            overflow-y-auto
          "
          style={{ scrollbarWidth: 'thin', scrollbarColor: '#6366F1 transparent' }}
          aria-label="Notes editor"
        />
      </div>
    </motion.div>
  );
}

'use client';

import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoClose } from 'react-icons/io5';

/**
 * Animated modal with backdrop blur, ESC close, outside click close
 */
export default function Modal({ isOpen, onClose, children, title, size = 'lg' }) {
  // ESC key handler
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, handleKeyDown]);

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-3xl',
    xl: 'max-w-5xl',
    full: 'max-w-[90vw]',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`
              relative w-full ${sizeClasses[size]}
              max-h-[85vh] overflow-y-auto
              bg-[#1E1E2E] border border-gray-700/50
              rounded-2xl shadow-2xl
              scrollbar-thin
            `}
            role="dialog"
            aria-modal="true"
            aria-label={title || 'Dialog'}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="
                absolute top-4 right-4 z-10
                w-9 h-9 rounded-full
                bg-gray-800/80 hover:bg-gray-700
                flex items-center justify-center
                text-gray-400 hover:text-white
                transition-colors duration-200
                focus:outline-none focus:ring-2 focus:ring-green-500
              "
              aria-label="Close dialog"
            >
              <IoClose className="w-5 h-5" />
            </button>

            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

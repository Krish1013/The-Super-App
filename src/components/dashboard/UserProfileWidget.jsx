'use client';

import { motion } from 'framer-motion';
import useAppStore, { selectUser, selectCategories } from '@/store/useAppStore';
import { CATEGORIES } from '@/constants/categories';

/**
 * User Profile Widget — Matches Figma Page 3/4
 * Purple gradient card with avatar, name, email, username, and category chips
 */
export default function UserProfileWidget() {
  const user = useAppStore(selectUser);
  const selectedCategoryIds = useAppStore(selectCategories);

  const selectedCategories = CATEGORIES.filter((c) =>
    selectedCategoryIds.includes(c.id)
  );

  const initials = user.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl h-full"
      style={{
        background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 50%, #7C3AED 100%)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
      <div className="absolute bottom-12 -left-6 w-20 h-20 bg-white/5 rounded-full" />

      <div className="relative z-10 p-5 flex flex-col h-full">
        {/* Top section — Avatar + Info */}
        <div className="flex items-center gap-4 mb-4">
          {/* Oval avatar */}
          <div
            className="w-20 h-24 rounded-[40px] flex items-center justify-center text-3xl font-bold text-white border-3 border-white/30 flex-shrink-0"
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
          >
            {initials}
          </div>
          <div className="overflow-hidden">
            <h3 className="text-lg font-bold text-white truncate">{user.name}</h3>
            <p className="text-white/70 text-sm truncate">{user.email}</p>
            <p className="text-2xl font-extrabold text-white mt-0.5 truncate">{user.username}</p>
          </div>
        </div>

        {/* Category chips */}
        {selectedCategories.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto">
            {selectedCategories.map((cat) => (
              <span
                key={cat.id}
                className="px-4 py-1.5 text-sm rounded-full font-medium text-white"
                style={{ backgroundColor: cat.color || '#6366F1' }}
              >
                {cat.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

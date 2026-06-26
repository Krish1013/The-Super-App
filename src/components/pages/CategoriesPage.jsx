'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import useAppStore, { selectCategories, selectUser } from '@/store/useAppStore';
import { CATEGORIES, MIN_CATEGORIES } from '@/constants/categories';
import CategoryCard from '@/components/forms/CategoryCard';
import SelectedChips from '@/components/forms/SelectedChips';
import { useHydration } from '@/hooks/useHydration';
import { useEffect, useState } from 'react';

/**
 * Category Selection Page — Route: /categories
 * Left panel: logo, heading, chips, validation
 * Right panel: 3×3 grid of selectable category cards
 */
export default function CategoriesPage() {
  const router = useRouter();
  const hydrated = useHydration();
  const user = useAppStore(selectUser);
  const selectedCategories = useAppStore(selectCategories);
  const toggleCategory = useAppStore((s) => s.toggleCategory);
  const removeCategory = useAppStore((s) => s.removeCategory);
  const confirmCategories = useAppStore((s) => s.confirmCategories);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Route guard
  useEffect(() => {
    if (hydrated && !user.isRegistered) {
      router.replace('/');
    }
  }, [hydrated, user.isRegistered, router]);

  if (!hydrated || !user.isRegistered) {
    return (
      <div className="min-h-screen bg-[#1E1E2E] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isValid = selectedCategories.length >= MIN_CATEGORIES;

  const handleToggle = (id) => {
    if (!hasInteracted) setHasInteracted(true);
    toggleCategory(id);
  };

  const handleContinue = () => {
    if (isValid) {
      confirmCategories();
      router.push('/dashboard');
    }
  };

  return (
    <main className="min-h-screen bg-[#1E1E2E] flex flex-col lg:flex-row">
      {/* ─── Left Panel ──────────────────────────────── */}
      <div className="lg:w-[38%] flex flex-col justify-center p-8 lg:p-12 lg:pl-16">
        {/* Logo */}
        <motion.h2
          className="text-2xl lg:text-3xl font-bold text-green-500 mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          style={{ fontStyle: 'italic' }}
        >
          Super app
        </motion.h2>

        {/* Heading */}
        <motion.h1
          className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Choose your entertainment category
        </motion.h1>

        {/* Selected chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <SelectedChips
            selectedIds={selectedCategories}
            onRemove={removeCategory}
            showValidation={hasInteracted}
          />
        </motion.div>
      </div>

      {/* ─── Right Panel — Category Grid ─────────────── */}
      <div className="lg:w-[62%] flex flex-col items-center justify-center p-6 lg:p-12">
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-5 w-full max-w-[650px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * index }}
            >
              <CategoryCard
                category={category}
                isSelected={selectedCategories.includes(category.id)}
                onToggle={handleToggle}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Continue Button */}
        <motion.div
          className="mt-8 flex justify-end w-full max-w-[650px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <motion.button
            onClick={handleContinue}
            disabled={!isValid}
            className={`
              px-10 py-3 rounded-full font-bold text-base
              transition-all duration-300
              focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-[#1E1E2E]
              ${
                isValid
                  ? 'bg-[#11B800] hover:bg-[#0EA300] text-white shadow-lg shadow-green-600/25 cursor-pointer'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }
            `}
            whileHover={isValid ? { scale: 1.03 } : {}}
            whileTap={isValid ? { scale: 0.97 } : {}}
          >
            Next Page
          </motion.button>
        </motion.div>
      </div>
    </main>
  );
}

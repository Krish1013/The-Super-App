'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';
import UserProfileWidget from '@/components/dashboard/UserProfileWidget';
import WeatherWidget from '@/components/dashboard/WeatherWidget';
import NotesWidget from '@/components/dashboard/NotesWidget';
import NewsWidget from '@/components/dashboard/NewsWidget';
import TimerWidget from '@/components/dashboard/TimerWidget';

/**
 * Dashboard Page — Matches Figma Page 4
 * No sidebar. Grid layout:
 *   Row 1: Profile | Notes | News
 *   Row 2: Weather | Timer
 *   Bottom: Browse button → /movies
 */
export default function DashboardPage() {
  const router = useRouter();

  return (
    <DashboardLayout>
      <motion.div
        className="p-6 lg:p-8 max-w-[1400px] mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Row 1: Profile | Notes | News */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          <div className="min-h-[280px]">
            <UserProfileWidget />
          </div>
          <div className="min-h-[280px]">
            <NotesWidget />
          </div>
          <div className="min-h-[280px]">
            <NewsWidget />
          </div>
        </div>

        {/* Row 2: Weather | Timer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          <div className="min-h-[200px]">
            <WeatherWidget />
          </div>
          <div className="min-h-[280px]">
            <TimerWidget />
          </div>
        </div>

        {/* Browse button → Movies */}
        <div className="flex justify-center">
          <motion.button
            onClick={() => router.push('/movies')}
            className="px-10 py-3 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold text-base transition-colors cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Browse
          </motion.button>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}

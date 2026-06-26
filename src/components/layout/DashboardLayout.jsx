'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import useAppStore, { selectUser, selectIsCategoriesConfirmed } from '@/store/useAppStore';
import { useHydration } from '@/hooks/useHydration';
import ErrorBoundary from '@/components/ui/ErrorBoundary';

/**
 * Simplified layout for dashboard/movies — NO sidebar, just route guard + content
 */
export default function DashboardLayout({ children }) {
  const router = useRouter();
  const hydrated = useHydration();
  const user = useAppStore(selectUser);
  const isCategoriesConfirmed = useAppStore(selectIsCategoriesConfirmed);

  useEffect(() => {
    if (hydrated) {
      if (!user.isRegistered) {
        router.replace('/');
      } else if (!isCategoriesConfirmed) {
        router.replace('/categories');
      }
    }
  }, [hydrated, user.isRegistered, isCategoriesConfirmed, router]);

  if (!hydrated || !user.isRegistered || !isCategoriesConfirmed) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <ErrorBoundary>
        {children}
      </ErrorBoundary>
    </div>
  );
}

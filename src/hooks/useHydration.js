'use client';

import { useState, useEffect } from 'react';

/**
 * Hydration-safe hook to prevent SSR/client mismatch with persisted state
 */
export function useHydration() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}

export default useHydration;

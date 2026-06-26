'use client';

import { useState, useEffect } from 'react';

/**
 * Generic debounce hook
 * @param {any} value - Value to debounce
 * @param {number} delay - Debounce delay in ms (default: 500)
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;

'use client';

import { useState, useEffect } from 'react';

// Hyderabad coordinates as fallback
const FALLBACK_COORDS = { latitude: 17.385, longitude: 78.4867 };

/**
 * Hook to get user's geolocation with Hyderabad fallback
 */
export function useGeolocation() {
  const [coords, setCoords] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setCoords(FALLBACK_COORDS);
      setError('Geolocation not supported');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        console.warn('[Geolocation] Falling back to Hyderabad:', err.message);
        setCoords(FALLBACK_COORDS);
        setError(err.message);
        setLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 600000, // 10 minutes cache
      }
    );
  }, []);

  return { coords, error, loading };
}

export default useGeolocation;

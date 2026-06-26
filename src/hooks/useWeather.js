'use client';

import { useEffect, useCallback, useRef } from 'react';
import useAppStore, { selectWeather } from '@/store/useAppStore';
import { getWeatherByCoords, getWeatherByCity } from '@/services/weatherService';
import { useGeolocation } from './useGeolocation';

const REFRESH_INTERVAL = 15 * 60 * 1000; // 15 minutes

/**
 * Hook to manage weather data fetching, auto-refresh, and error handling
 */
export function useWeather() {
  const weather = useAppStore(selectWeather);
  const setWeatherLoading = useAppStore((s) => s.setWeatherLoading);
  const setWeatherData = useAppStore((s) => s.setWeatherData);
  const setWeatherError = useAppStore((s) => s.setWeatherError);
  const { coords, loading: geoLoading } = useGeolocation();
  const intervalRef = useRef(null);

  const fetchWeather = useCallback(async () => {
    setWeatherLoading();
    try {
      let data;
      if (coords) {
        data = await getWeatherByCoords(coords.latitude, coords.longitude);
      } else {
        data = await getWeatherByCity('Hyderabad');
      }
      setWeatherData(data);
    } catch (err) {
      setWeatherError(err.message);
    }
  }, [coords, setWeatherLoading, setWeatherData, setWeatherError]);

  // Initial fetch when coords are available
  useEffect(() => {
    if (!geoLoading) {
      fetchWeather();
    }
  }, [geoLoading, fetchWeather]);

  // Auto-refresh every 15 minutes
  useEffect(() => {
    intervalRef.current = setInterval(fetchWeather, REFRESH_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchWeather]);

  return {
    ...weather,
    refetch: fetchWeather,
  };
}

export default useWeather;

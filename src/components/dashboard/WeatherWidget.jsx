'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useWeather } from '@/hooks/useWeather';
import Skeleton from '@/components/ui/Skeleton';
import { IoRefresh } from 'react-icons/io5';

/**
 * Weather Widget — Matches Figma Page 3/4
 * Pink/magenta datetime bar at top, weather data below with icon, temp, metrics
 */
export default function WeatherWidget() {
  const { data, loading, error, refetch } = useWeather();
  const [dateTime, setDateTime] = useState({ date: '', time: '' });

  // Live clock
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const month = now.getMonth() + 1;
      const day = now.getDate();
      const year = now.getFullYear();
      const hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const h12 = hours % 12 || 12;
      setDateTime({
        date: `${month}-${day}-${year}`,
        time: `${String(h12).padStart(2, '0')}:${minutes} ${ampm}`,
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl overflow-hidden h-full" style={{ background: '#1a1a2e' }}>
        <Skeleton height="48px" className="w-full" rounded="" />
        <div className="p-4 space-y-3">
          <Skeleton height="80px" />
          <div className="grid grid-cols-3 gap-2">
            <Skeleton height="40px" />
            <Skeleton height="40px" />
            <Skeleton height="40px" />
          </div>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="rounded-2xl overflow-hidden h-full" style={{ background: '#1a1a2e' }}>
        {/* DateTime bar always visible */}
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ background: 'linear-gradient(90deg, #FF006E, #FF4DA6)' }}
        >
          <span className="text-white font-bold text-lg">{dateTime.date}</span>
          <span className="text-white font-bold text-lg">{dateTime.time}</span>
        </div>
        <div className="p-5 flex flex-col items-center justify-center text-center min-h-[120px]">
          <p className="text-red-400 mb-3 text-sm">{error}</p>
          <button
            onClick={refetch}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm text-white transition-colors"
          >
            <IoRefresh className="w-4 h-4" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <motion.div
      className="rounded-2xl overflow-hidden h-full"
      style={{ background: '#1a1a2e', border: '2px dashed #FFD700' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Pink datetime bar */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ background: 'linear-gradient(90deg, #FF006E, #FF4DA6)' }}
      >
        <span className="text-white font-bold text-lg">{dateTime.date}</span>
        <span className="text-white font-bold text-lg">{dateTime.time}</span>
      </div>

      {/* Weather data */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          {/* Icon + condition */}
          <div className="flex flex-col items-center">
            <Image
              src={data.iconUrl}
              alt={data.description}
              width={56}
              height={56}
              className="drop-shadow-lg"
              unoptimized
            />
            <p className="text-white text-xs capitalize mt-1">{data.description}</p>
          </div>

          {/* Temperature */}
          <div className="text-center px-4 border-l border-white/20">
            <span className="text-3xl font-bold text-white">{data.temperature}°C</span>
          </div>

          {/* Wind + Pressure + Humidity */}
          <div className="flex flex-col gap-1.5 text-xs text-white/80 border-l border-white/20 pl-4">
            <div className="flex items-center gap-1.5">
              <span className="text-white/50">💨</span>
              <span>{data.windSpeed} km/h</span>
              <span className="text-white/50 ml-1">Wind</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-white/50">🌡</span>
              <span>{data.pressure} mbar</span>
              <span className="text-white/50 ml-1">Pressure</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-white/50">💧</span>
              <span>{data.humidity}%</span>
              <span className="text-white/50 ml-1">Humidity</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

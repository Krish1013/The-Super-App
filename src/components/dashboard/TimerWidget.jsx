'use client';

import { motion } from 'framer-motion';
import { useCountdownTimer } from '@/hooks/useCountdownTimer';

/**
 * Timer Widget — Matches Figma Page 4
 * Red circular ring, digital time inside, H/M/S inputs, Start/Pause/Reset buttons
 */
export default function TimerWidget() {
  const {
    timer,
    displayTime,
    progress,
    setTimerInput,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
  } = useCountdownTimer();

  const isIdle = !timer.isRunning && !timer.isPaused && timer.remainingSeconds === 0;
  const isComplete = !timer.isRunning && !timer.isPaused && timer.totalSeconds > 0 && timer.remainingSeconds === 0;

  const circumference = 2 * Math.PI * 52;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const formatNum = (n) => String(n).padStart(2, '0');

  return (
    <motion.div
      className="rounded-2xl p-5 h-full flex flex-col items-center"
      style={{ background: '#1a1a2e' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      {/* Progress ring — RED per Figma */}
      <div className="relative w-36 h-36 mb-5">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60" cy="60" r="52"
            stroke="#3A3A4C"
            strokeWidth="6"
            fill="none"
          />
          <circle
            cx="60" cy="60" r="52"
            stroke={isComplete ? '#FFD700' : '#FF004D'}
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`text-2xl font-bold font-mono ${
              isComplete ? 'text-yellow-400 animate-pulse' : 'text-white'
            }`}
          >
            {formatNum(displayTime.hours)}:{formatNum(displayTime.minutes)}:{formatNum(displayTime.seconds)}
          </span>
        </div>
      </div>

      {/* Input fields */}
      {isIdle && !isComplete && (
        <div className="flex items-center gap-2 mb-4">
          {['hours', 'minutes', 'seconds'].map((field, i) => (
            <div key={field} className="flex items-center">
              {i > 0 && <span className="text-white/50 text-xl font-bold mx-1">:</span>}
              <div className="text-center">
                <input
                  type="number"
                  min="0"
                  max={field === 'hours' ? 99 : 59}
                  value={timer[field]}
                  onChange={(e) =>
                    setTimerInput(
                      field,
                      Math.max(0, Math.min(field === 'hours' ? 99 : 59, parseInt(e.target.value) || 0))
                    )
                  }
                  className="
                    w-14 h-12 text-center text-xl font-bold
                    bg-white/10 rounded-lg text-white
                    border border-white/20
                    focus:border-red-500/50 focus:outline-none
                    appearance-none
                    [&::-webkit-inner-spin-button]:appearance-none
                    [&::-webkit-outer-spin-button]:appearance-none
                  "
                  aria-label={field}
                />
                <p className="text-[10px] text-gray-500 mt-1 capitalize">{field.charAt(0).toUpperCase() + field.slice(1)}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-3 mt-auto">
        {isIdle && !isComplete && (
          <button
            onClick={startTimer}
            disabled={timer.hours === 0 && timer.minutes === 0 && timer.seconds === 0}
            className="
              px-8 py-2.5 rounded-full
              text-white font-bold text-sm
              disabled:opacity-40 disabled:cursor-not-allowed
              transition-colors cursor-pointer
            "
            style={{ background: 'linear-gradient(90deg, #FF004D, #FF4D4D)' }}
          >
            Start
          </button>
        )}

        {timer.isRunning && (
          <button
            onClick={pauseTimer}
            className="px-8 py-2.5 rounded-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold text-sm transition-colors cursor-pointer"
          >
            Pause
          </button>
        )}

        {timer.isPaused && (
          <button
            onClick={resumeTimer}
            className="px-8 py-2.5 rounded-full text-white font-bold text-sm transition-colors cursor-pointer"
            style={{ background: 'linear-gradient(90deg, #FF004D, #FF4D4D)' }}
          >
            Resume
          </button>
        )}

        {(timer.isRunning || timer.isPaused || isComplete) && (
          <button
            onClick={resetTimer}
            className="px-8 py-2.5 rounded-full bg-gray-700 hover:bg-gray-600 text-white font-bold text-sm transition-colors cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      {isComplete && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-yellow-400 text-sm mt-3 font-bold"
        >
          ⏰ Time&apos;s up!
        </motion.p>
      )}
    </motion.div>
  );
}

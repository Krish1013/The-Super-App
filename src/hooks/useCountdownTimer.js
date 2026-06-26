'use client';

import { useEffect, useRef, useCallback } from 'react';
import useAppStore, { selectTimer } from '@/store/useAppStore';

/**
 * Hook to manage countdown timer with persist-on-refresh support
 */
export function useCountdownTimer() {
  const timer = useAppStore(selectTimer);
  const startTimer = useAppStore((s) => s.startTimer);
  const pauseTimer = useAppStore((s) => s.pauseTimer);
  const resumeTimer = useAppStore((s) => s.resumeTimer);
  const tickTimer = useAppStore((s) => s.tickTimer);
  const resetTimer = useAppStore((s) => s.resetTimer);
  const setTimerInput = useAppStore((s) => s.setTimerInput);
  const intervalRef = useRef(null);

  // Restore timer state on refresh
  useEffect(() => {
    if (timer.isRunning && timer.targetTime) {
      const remaining = Math.max(
        0,
        Math.round((timer.targetTime - Date.now()) / 1000)
      );
      if (remaining <= 0) {
        resetTimer();
        playCompletionSound();
        showNotification();
      } else {
        useAppStore.setState((state) => ({
          timer: { ...state.timer, remainingSeconds: remaining },
        }));
      }
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Tick interval
  useEffect(() => {
    if (timer.isRunning) {
      intervalRef.current = setInterval(() => {
        tickTimer();
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [timer.isRunning, tickTimer]);

  // Completion detection
  useEffect(() => {
    if (
      timer.totalSeconds > 0 &&
      timer.remainingSeconds === 0 &&
      !timer.isRunning &&
      !timer.isPaused
    ) {
      playCompletionSound();
      showNotification();
    }
  }, [timer.remainingSeconds, timer.isRunning, timer.isPaused, timer.totalSeconds]);

  const progress =
    timer.totalSeconds > 0
      ? ((timer.totalSeconds - timer.remainingSeconds) / timer.totalSeconds) * 100
      : 0;

  const displayTime = {
    hours: Math.floor(timer.remainingSeconds / 3600),
    minutes: Math.floor((timer.remainingSeconds % 3600) / 60),
    seconds: timer.remainingSeconds % 60,
  };

  return {
    timer,
    displayTime,
    progress,
    setTimerInput,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
  };
}

/**
 * Play a completion beep using Web Audio API
 */
function playCompletionSound() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 1
    );

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 1);
  } catch (e) {
    console.warn('[Timer] Could not play sound:', e.message);
  }
}

/**
 * Show browser notification on completion
 */
function showNotification() {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Timer Complete! ⏰', {
      body: 'Your countdown timer has finished.',
      icon: '/favicon.ico',
    });
  } else if ('Notification' in window && Notification.permission !== 'denied') {
    Notification.requestPermission();
  }
}

export default useCountdownTimer;

'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Central Zustand store with persist middleware
 * Slices: user, categories, notes, weather, news, timer, movies
 */
const useAppStore = create(
  persist(
    (set, get) => ({
      // ─── User Slice ───────────────────────────────────
      user: {
        name: '',
        username: '',
        email: '',
        mobile: '',
        isRegistered: false,
      },
      setUser: (userData) =>
        set((state) => ({
          user: { ...state.user, ...userData, isRegistered: true },
        })),
      resetUser: () =>
        set({
          user: {
            name: '',
            username: '',
            email: '',
            mobile: '',
            isRegistered: false,
          },
        }),

      // ─── Categories Slice ─────────────────────────────
      selectedCategories: [],
      isCategoriesConfirmed: false,
      toggleCategory: (categoryId) =>
        set((state) => {
          const isSelected = state.selectedCategories.includes(categoryId);
          return {
            selectedCategories: isSelected
              ? state.selectedCategories.filter((id) => id !== categoryId)
              : [...state.selectedCategories, categoryId],
          };
        }),
      removeCategory: (categoryId) =>
        set((state) => ({
          selectedCategories: state.selectedCategories.filter(
            (id) => id !== categoryId
          ),
        })),
      confirmCategories: () => set({ isCategoriesConfirmed: true }),
      resetCategories: () =>
        set({ selectedCategories: [], isCategoriesConfirmed: false }),

      // ─── Notes Slice ──────────────────────────────────
      notes: '',
      setNotes: (content) => set({ notes: content }),

      // ─── Weather Slice ────────────────────────────────
      weather: {
        data: null,
        loading: false,
        error: null,
        lastFetched: null,
      },
      setWeatherLoading: () =>
        set((state) => ({
          weather: { ...state.weather, loading: true, error: null },
        })),
      setWeatherData: (data) =>
        set({
          weather: {
            data,
            loading: false,
            error: null,
            lastFetched: Date.now(),
          },
        }),
      setWeatherError: (error) =>
        set((state) => ({
          weather: { ...state.weather, loading: false, error },
        })),

      // ─── News Slice ───────────────────────────────────
      news: {
        articles: [],
        currentIndex: 0,
        loading: false,
        error: null,
      },
      setNewsLoading: () =>
        set((state) => ({
          news: { ...state.news, loading: true, error: null },
        })),
      setNewsArticles: (articles) =>
        set({
          news: { articles, currentIndex: 0, loading: false, error: null },
        }),
      setNewsError: (error) =>
        set((state) => ({
          news: { ...state.news, loading: false, error },
        })),
      setNewsIndex: (index) =>
        set((state) => ({
          news: { ...state.news, currentIndex: index },
        })),
      nextNewsArticle: () =>
        set((state) => {
          const { articles, currentIndex } = state.news;
          if (articles.length === 0) return state;
          return {
            news: {
              ...state.news,
              currentIndex: (currentIndex + 1) % articles.length,
            },
          };
        }),

      // ─── Timer Slice ──────────────────────────────────
      timer: {
        hours: 0,
        minutes: 0,
        seconds: 0,
        totalSeconds: 0,
        remainingSeconds: 0,
        isRunning: false,
        isPaused: false,
        targetTime: null,
      },
      setTimerInput: (field, value) =>
        set((state) => ({
          timer: { ...state.timer, [field]: value },
        })),
      startTimer: () =>
        set((state) => {
          const total =
            state.timer.hours * 3600 +
            state.timer.minutes * 60 +
            state.timer.seconds;
          if (total <= 0) return state;
          return {
            timer: {
              ...state.timer,
              totalSeconds: total,
              remainingSeconds: total,
              isRunning: true,
              isPaused: false,
              targetTime: Date.now() + total * 1000,
            },
          };
        }),
      pauseTimer: () =>
        set((state) => ({
          timer: {
            ...state.timer,
            isRunning: false,
            isPaused: true,
            targetTime: null,
          },
        })),
      resumeTimer: () =>
        set((state) => ({
          timer: {
            ...state.timer,
            isRunning: true,
            isPaused: false,
            targetTime: Date.now() + state.timer.remainingSeconds * 1000,
          },
        })),
      tickTimer: () =>
        set((state) => {
          if (!state.timer.isRunning) return state;
          const remaining = state.timer.remainingSeconds - 1;
          if (remaining <= 0) {
            return {
              timer: {
                ...state.timer,
                remainingSeconds: 0,
                isRunning: false,
                isPaused: false,
                targetTime: null,
              },
            };
          }
          return {
            timer: { ...state.timer, remainingSeconds: remaining },
          };
        }),
      resetTimer: () =>
        set({
          timer: {
            hours: 0,
            minutes: 0,
            seconds: 0,
            totalSeconds: 0,
            remainingSeconds: 0,
            isRunning: false,
            isPaused: false,
            targetTime: null,
          },
        }),

      // ─── Movies Slice ─────────────────────────────────
      movies: {
        byCategory: {},
        loading: false,
        error: null,
      },
      setMoviesLoading: () =>
        set((state) => ({
          movies: { ...state.movies, loading: true, error: null },
        })),
      setMoviesByCategory: (categoryId, moviesList) =>
        set((state) => ({
          movies: {
            ...state.movies,
            byCategory: { ...state.movies.byCategory, [categoryId]: moviesList },
            loading: false,
          },
        })),
      setMoviesError: (error) =>
        set((state) => ({
          movies: { ...state.movies, loading: false, error },
        })),

      // ─── Selected Movie (for modal) ───────────────────
      selectedMovie: null,
      setSelectedMovie: (movie) => set({ selectedMovie: movie }),
      clearSelectedMovie: () => set({ selectedMovie: null }),
    }),
    {
      name: 'super-app-storage',
      partialize: (state) => ({
        user: state.user,
        selectedCategories: state.selectedCategories,
        isCategoriesConfirmed: state.isCategoriesConfirmed,
        notes: state.notes,
        timer: state.timer,
      }),
    }
  )
);

// ─── Selectors (prevents unnecessary re-renders) ────────
export const selectUser = (state) => state.user;
export const selectCategories = (state) => state.selectedCategories;
export const selectIsCategoriesConfirmed = (state) =>
  state.isCategoriesConfirmed;
export const selectNotes = (state) => state.notes;
export const selectWeather = (state) => state.weather;
export const selectNews = (state) => state.news;
export const selectTimer = (state) => state.timer;
export const selectMovies = (state) => state.movies;
export const selectSelectedMovie = (state) => state.selectedMovie;

export default useAppStore;

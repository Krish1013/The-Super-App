'use client';

import { useEffect } from 'react';
import { BiError } from 'react-icons/bi';

/**
 * Custom error page with retry functionality
 */
export default function Error({ error, reset }) {
  useEffect(() => {
    console.error('[App Error]', error);
  }, [error]);

  return (
    <main className="min-h-screen bg-[#1E1E2E] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
        <BiError className="w-10 h-10 text-red-500" />
      </div>

      <h1 className="text-3xl font-bold text-white mb-2">
        Something went wrong
      </h1>

      <p className="text-gray-400 mb-8 max-w-md">
        An unexpected error occurred. Please try again or return to the home
        page.
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="
            px-6 py-3 rounded-xl
            bg-green-600 hover:bg-green-700
            text-white font-bold
            transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-green-500
          "
        >
          Try Again
        </button>
        <a
          href="/"
          className="
            px-6 py-3 rounded-xl
            bg-gray-700 hover:bg-gray-600
            text-white font-bold
            transition-colors duration-200
            focus:outline-none
          "
        >
          Go Home
        </a>
      </div>
    </main>
  );
}

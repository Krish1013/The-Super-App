import Link from 'next/link';

/**
 * Custom 404 page with dark theme
 */
export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#1E1E2E] flex flex-col items-center justify-center px-6 text-center">
      {/* 404 number */}
      <h1 className="text-[120px] lg:text-[180px] font-bold leading-none bg-gradient-to-b from-green-400 to-green-800 bg-clip-text text-transparent">
        404
      </h1>

      <h2 className="text-2xl lg:text-3xl font-bold text-white mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-3 max-w-md text-base">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back on track.
      </p>

      <Link
        href="/"
        className="
          mt-8 px-8 py-3.5 rounded-xl
          bg-green-600 hover:bg-green-700
          text-white font-bold text-base
          transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-[#1E1E2E]
          shadow-lg shadow-green-600/25
        "
      >
        Back to Home
      </Link>
    </main>
  );
}

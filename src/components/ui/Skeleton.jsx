'use client';

/**
 * Loading skeleton with shimmer animation
 */
export default function Skeleton({
  className = '',
  width,
  height,
  rounded = 'rounded-lg',
}) {
  return (
    <div
      className={`
        animate-pulse bg-gray-700/50
        ${rounded}
        ${className}
      `}
      style={{ width, height }}
      role="status"
      aria-label="Loading..."
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}

/**
 * Pre-composed skeleton variants for common patterns
 */
export function SkeletonText({ lines = 3, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height="16px"
          className={i === lines - 1 ? 'w-2/3' : 'w-full'}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`space-y-4 p-4 ${className}`}>
      <Skeleton height="160px" className="w-full" />
      <SkeletonText lines={2} />
    </div>
  );
}

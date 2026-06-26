'use client';

import dynamic from 'next/dynamic';

const MoviesPage = dynamic(
  () => import('@/components/pages/MoviesPage'),
  { ssr: false }
);

export default function Movies() {
  return <MoviesPage />;
}

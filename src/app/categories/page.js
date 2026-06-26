'use client';

import dynamic from 'next/dynamic';

const CategoriesPage = dynamic(
  () => import('@/components/pages/CategoriesPage'),
  { ssr: false }
);

export default function Categories() {
  return <CategoriesPage />;
}

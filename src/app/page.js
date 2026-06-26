'use client';

import dynamic from 'next/dynamic';

const RegistrationPage = dynamic(
  () => import('@/components/pages/RegistrationPage'),
  { ssr: false }
);

export default function Home() {
  return <RegistrationPage />;
}

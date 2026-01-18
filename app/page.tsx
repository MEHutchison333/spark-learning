'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Splash from './components/Splash';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/dashboard');
    }, 3500); // Show splash for 3.5 seconds before redirecting

    return () => clearTimeout(timer);
  }, [router]);

  return <Splash />;
}

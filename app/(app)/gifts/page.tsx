'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function GiftsIndexPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/gifts/current');
  }, [router]);

  return null;
}

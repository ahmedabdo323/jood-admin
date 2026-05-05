'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ProjectsActivitiesIndexPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/projects-activities/current');
  }, [router]);

  return null;
}

'use client';

import { useEffect, useState } from 'react';
import { useNooraStore } from '@/store';
import Onboarding from '@/components/Onboarding';
import AppShell from '@/components/AppShell';

export default function Home() {
  const { profile } = useNooraStore();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-noora-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl text-noora-wine mb-2">NOORA</h1>
          <p className="text-noora-text-muted text-sm">Загрузка...</p>
        </div>
      </div>
    );
  }

  if (!profile.onboardingCompleted) {
    return <Onboarding />;
  }

  return <AppShell />;
}

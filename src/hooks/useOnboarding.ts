'use client';

import React from 'react';
import { useSession } from 'next-auth/react';

interface OnboardingData {
  username?: string;
  interests: string[];
  musicGenres: string[];
  fashionStyles: string[];
  preferences: {
    notifications: boolean;
    privacy: 'public' | 'private' | 'friends';
    aiRecommendations: boolean;
  };
}

export function useOnboarding() {
  const { data: session } = useSession();
  const [isOnboardingComplete, setIsOnboardingComplete] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const checkOnboardingStatus = async () => {
      if (!session?.user?.id) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch('/api/user/onboarding-status');
        const data = await response.json();
        setIsOnboardingComplete(data.completed || false);
      } catch (error) {
        console.error('Erreur lors de la vérification de l\'onboarding:', error);
        setIsOnboardingComplete(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkOnboardingStatus();
  }, [session]);

  const completeOnboarding = async (data: OnboardingData) => {
    try {
      const response = await fetch('/api/user/complete-onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsOnboardingComplete(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Erreur lors de la completion de l\'onboarding:', error);
      return false;
    }
  };

  const skipOnboarding = async () => {
    try {
      const response = await fetch('/api/user/skip-onboarding', {
        method: 'POST',
      });

      if (response.ok) {
        setIsOnboardingComplete(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Erreur lors du skip de l\'onboarding:', error);
      return false;
    }
  };

  return {
    isOnboardingComplete,
    isLoading,
    completeOnboarding,
    skipOnboarding,
  };
}

'use client';

import React from 'react';
import { useSession } from 'next-auth/react';
import { useOnboarding } from '@/hooks/useOnboarding';
import OnboardingFlow from './OnboardingFlow';

interface OnboardingWrapperProps {
  children: React.ReactNode;
}

const OnboardingWrapper: React.FC<OnboardingWrapperProps> = ({ children }) => {
  const { data: session, status } = useSession();
  const { isOnboardingComplete, isLoading, completeOnboarding, skipOnboarding } = useOnboarding();
  
  // Attendre le chargement de la session
  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-lg">Chargement...</div>
      </div>
    );
  }

  // Si pas connecté, afficher les enfants normalement
  if (!session) {
    return <>{children}</>;
  }

  // Si l'onboarding n'est pas complété, afficher le flow
  if (!isOnboardingComplete) {
    return (
      <OnboardingFlow
        onComplete={async (data) => {
          const success = await completeOnboarding(data);
          if (success) {
            // Rediriger vers le dashboard après completion
            window.location.href = '/dashboard';
          }
        }}
        onSkip={async () => {
          const success = await skipOnboarding();
          if (success) {
            window.location.href = '/dashboard';
          }
        }}
      />
    );
  }

  // Sinon, afficher l'application normale
  return <>{children}</>;
};

export default OnboardingWrapper;

'use client';

import React from 'react';
import { useSession } from 'next-auth/react';
import { useLocale } from 'next-intl';
import SimpleAnalytics from '@/lib/analytics/simple-analytics';

interface AnalyticsContextType {
  trackEvent: (event: string, properties?: Record<string, any>) => void;
  trackPageView: (page: string) => void;
  trackUserInteraction: (interaction: string, target: string) => void;
}

const AnalyticsContext = React.createContext<AnalyticsContextType | undefined>(undefined);

export function useAnalytics() {
  const context = React.useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
}

interface AnalyticsProviderProps {
  children: React.ReactNode;
}

export default function SimpleAnalyticsProvider({ children }: AnalyticsProviderProps) {
  const { data: session } = useSession();
  const locale = useLocale();

  const trackEvent = React.useCallback((event: string, properties?: Record<string, any>) => {
    SimpleAnalytics.trackEvent({
      userId: session?.user?.id,
      event,
      properties,
      timestamp: new Date().toISOString(),
      culturalContext: {
        country: 'FR', // À déterminer dynamiquement
        language: locale,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      }
    });
  }, [session, locale]);

  const trackPageView = React.useCallback((page: string) => {
    trackEvent('page_view', { page });
  }, [trackEvent]);

  const trackUserInteraction = React.useCallback((interaction: string, target: string) => {
    trackEvent('user_interaction', { interaction, target });
  }, [trackEvent]);

  // Tracker automatiquement les vues de page
  React.useEffect(() => {
    trackPageView(window.location.pathname);
  }, [trackPageView]);

  const value = React.useMemo(() => ({
    trackEvent,
    trackPageView,
    trackUserInteraction
  }), [trackEvent, trackPageView, trackUserInteraction]);

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
}

// @ts-nocheck
'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useLocale } from 'next-intl';
import SimpleAnalytics from '@/lib/analytics/simple-analytics';

interface AnalyticsContextType {
  trackEvent: (event: string, properties?: Record<string, any>) => void;
  trackPageView: (page: string) => void;
  trackCulturalInteraction: (type: string, content: any) => void;
  setUserProperties: (properties: Record<string, any>) => void;
}

const AnalyticsContext = createContext<AnalyticsContextType | null>(null);

export function useAnalytics() {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within AnalyticsProvider');
  }
  return context;
}

interface AnalyticsProviderProps {
  children: React.ReactNode;
}

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  const { data: session } = useSession();
  const locale = useLocale();
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialisation des analytics
  useEffect(() => {
    if (typeof window !== 'undefined' && !isInitialized) {
      // Initialiser les analytics côté client
      initializeAnalytics();
      setIsInitialized(true);
    }
  }, [isInitialized]);

  // Tracking automatique des sessions
  useEffect(() => {
    if (session?.user?.id && isInitialized) {
      trackEvent('session_start', {
        userId: session.user.id,
        locale,
        timestamp: new Date().toISOString()
      });

      // Heartbeat pour mesurer le temps passé
      const heartbeatInterval = setInterval(() => {
        trackEvent('session_heartbeat', {
          userId: session.user.id,
          timestamp: new Date().toISOString()
        });
      }, 30000); // Toutes les 30 secondes

      return () => clearInterval(heartbeatInterval);
    }
  }, [session, isInitialized]);

  const initializeAnalytics = () => {
    // Configuration des analytics
    if (typeof window !== 'undefined') {
      // Détection des informations du navigateur
      const browserInfo = {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        cookieEnabled: navigator.cookieEnabled,
        onLine: navigator.onLine
      };

      // Détection de la géolocalisation (avec permission)
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            trackEvent('geolocation_detected', {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: position.coords.accuracy
            });
          },
          () => {
            // Géolocalisation refusée ou non disponible
            trackEvent('geolocation_denied');
          },
          { timeout: 5000, enableHighAccuracy: false }
        );
      }

      // Tracking des informations de performance
      if ('performance' in window) {
        window.addEventListener('load', () => {
          setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
            trackEvent('page_performance', {
              loadTime: perfData.loadEventEnd - perfData.loadEventStart,
              domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
              firstPaint: getFirstPaint(),
              connectionType: getConnectionType()
            });
          }, 0);
        });
      }

      // Tracking des erreurs JavaScript
      window.addEventListener('error', (event) => {
        trackEvent('javascript_error', {
          message: event.message,
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno,
          stack: event.error?.stack
        });
      });

      // Tracking des erreurs de promesses non gérées
      window.addEventListener('unhandledrejection', (event) => {
        trackEvent('unhandled_promise_rejection', {
          reason: event.reason?.toString(),
          stack: event.reason?.stack
        });
      });
    }
  };

  const getFirstPaint = (): number => {
    const paintEntries = performance.getEntriesByType('paint');
    const firstPaint = paintEntries.find(entry => entry.name === 'first-paint');
    return firstPaint ? firstPaint.startTime : 0;
  };

  const getConnectionType = (): string => {
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    return connection ? connection.effectiveType || 'unknown' : 'unknown';
  };

  const trackEvent = async (event: string, properties: Record<string, any> = {}) => {
    if (!isInitialized) return;

    try {
      const culturalContext = {
        country: await detectCountry(),
        language: locale,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      };

      const enrichedProperties = {
        ...properties,
        locale,
        timestamp: new Date().toISOString(),
        sessionId: getSessionId(),
        pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        referrer: typeof window !== 'undefined' ? document.referrer : '',
        screenResolution: typeof window !== 'undefined' ? `${window.screen.width}x${window.screen.height}` : '',
        viewportSize: typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : ''
      };

      // Tracking côté serveur pour les utilisateurs connectés
      if (session?.user?.id) {
        await globalAnalytics.trackUserEvent(
          session.user.id,
          event,
          enrichedProperties,
          culturalContext
        );
      }

      // Tracking côté client (Google Analytics, etc.)
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', event, {
          ...enrichedProperties,
          user_id: session?.user?.id,
          custom_parameter_1: culturalContext.country,
          custom_parameter_2: culturalContext.language
        });
      }

      // Tracking Hotjar (si disponible)
      if (typeof window !== 'undefined' && window.hj) {
        window.hj('event', event);
      }

    } catch (error) {
      console.error('Error tracking event:', error);
    }
  };

  const trackPageView = (page: string) => {
    trackEvent('page_view', {
      page,
      title: typeof window !== 'undefined' ? document.title : ''
    });
  };

  const trackCulturalInteraction = (type: string, content: any) => {
    trackEvent('cultural_interaction', {
      interactionType: type,
      contentType: content.type,
      contentId: content.id,
      culturalOrigin: content.country,
      culturalCategory: content.category || content.type
    });
  };

  const setUserProperties = (properties: Record<string, any>) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
        user_properties: properties
      });
    }
  };

  const getSessionId = (): string => {
    if (typeof window === 'undefined') return '';
    
    let sessionId = sessionStorage.getItem('culturapulse_session_id');
    if (!sessionId) {
      sessionId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('culturapulse_session_id', sessionId);
    }
    return sessionId;
  };

  const detectCountry = async (): Promise<string> => {
    try {
      // Utiliser l'API de géolocalisation IP (gratuite)
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      return data.country_code || 'Unknown';
    } catch {
      return 'Unknown';
    }
  };

  const value: AnalyticsContextType = {
    trackEvent,
    trackPageView,
    trackCulturalInteraction,
    setUserProperties
  };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
}

// Types pour les analytics globaux
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    hj: (...args: any[]) => void;
  }
}

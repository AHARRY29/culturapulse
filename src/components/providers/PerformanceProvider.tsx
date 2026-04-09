// @ts-nocheck
'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useAnalytics } from './AnalyticsProvider';

interface PerformanceMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
  memoryUsage?: number;
  connectionSpeed?: string;
}

interface PerformanceContextType {
  metrics: PerformanceMetrics;
  isSlowConnection: boolean;
  optimizeForPerformance: boolean;
  reportWebVitals: (metric: any) => void;
}

const PerformanceContext = createContext<PerformanceContextType | null>(null);

export function usePerformance() {
  const context = useContext(PerformanceContext);
  if (!context) {
    throw new Error('usePerformance must be used within PerformanceProvider');
  }
  return context;
}

interface PerformanceProviderProps {
  children: React.ReactNode;
}

export function PerformanceProvider({ children }: PerformanceProviderProps) {
  const { trackEvent } = useAnalytics();
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fcp: 0,
    lcp: 0,
    fid: 0,
    cls: 0,
    ttfb: 0
  });
  const [isSlowConnection, setIsSlowConnection] = useState(false);
  const [optimizeForPerformance, setOptimizeForPerformance] = useState(false);

  // Détection de la vitesse de connexion
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
      
      if (connection) {
        const slowConnections = ['slow-2g', '2g', '3g'];
        const isSlow = slowConnections.includes(connection.effectiveType) || connection.downlink < 1.5;
        setIsSlowConnection(isSlow);
        setOptimizeForPerformance(isSlow);

        // Écouter les changements de connexion
        connection.addEventListener('change', () => {
          const newIsSlow = slowConnections.includes(connection.effectiveType) || connection.downlink < 1.5;
          setIsSlowConnection(newIsSlow);
          setOptimizeForPerformance(newIsSlow);
          
          trackEvent('connection_change', {
            effectiveType: connection.effectiveType,
            downlink: connection.downlink,
            rtt: connection.rtt,
            saveData: connection.saveData
          });
        });
      }

      // Détection du mode économie de données
      if (connection?.saveData) {
        setOptimizeForPerformance(true);
      }
    }
  }, [trackEvent]);

  // Monitoring de la mémoire
  useEffect(() => {
    if (typeof window !== 'undefined' && 'memory' in performance) {
      const checkMemory = () => {
        const memory = (performance as any).memory;
        const memoryUsage = memory.usedJSHeapSize / memory.jsHeapSizeLimit;
        
        setMetrics(prev => ({
          ...prev,
          memoryUsage: memoryUsage
        }));

        // Alerter si l'utilisation mémoire est élevée
        if (memoryUsage > 0.8) {
          trackEvent('high_memory_usage', {
            usedJSHeapSize: memory.usedJSHeapSize,
            jsHeapSizeLimit: memory.jsHeapSizeLimit,
            totalJSHeapSize: memory.totalJSHeapSize
          });
        }
      };

      const memoryInterval = setInterval(checkMemory, 30000); // Toutes les 30 secondes
      return () => clearInterval(memoryInterval);
    }
  }, [trackEvent]);

  // Observer pour les Web Vitals
  const reportWebVitals = useCallback((metric: any) => {
    setMetrics(prev => ({
      ...prev,
      [metric.name.toLowerCase()]: metric.value
    }));

    // Tracker les métriques importantes
    trackEvent('web_vital', {
      name: metric.name,
      value: metric.value,
      id: metric.id,
      delta: metric.delta,
      rating: getVitalRating(metric.name, metric.value)
    });

    // Alertes pour les métriques critiques
    const rating = getVitalRating(metric.name, metric.value);
    if (rating === 'poor') {
      trackEvent('poor_performance_metric', {
        metric: metric.name,
        value: metric.value,
        threshold: getThreshold(metric.name)
      });
    }
  }, [trackEvent]);

  // Fonction pour évaluer les Web Vitals
  const getVitalRating = (name: string, value: number): 'good' | 'needs-improvement' | 'poor' => {
    const thresholds: Record<string, { good: number; poor: number }> = {
      'FCP': { good: 1800, poor: 3000 },
      'LCP': { good: 2500, poor: 4000 },
      'FID': { good: 100, poor: 300 },
      'CLS': { good: 0.1, poor: 0.25 },
      'TTFB': { good: 800, poor: 1800 }
    };

    const threshold = thresholds[name];
    if (!threshold) return 'good';

    if (value <= threshold.good) return 'good';
    if (value <= threshold.poor) return 'needs-improvement';
    return 'poor';
  };

  const getThreshold = (name: string): number => {
    const thresholds: Record<string, number> = {
      'FCP': 3000,
      'LCP': 4000,
      'FID': 300,
      'CLS': 0.25,
      'TTFB': 1800
    };
    return thresholds[name] || 0;
  };

  // Observer pour les Long Tasks
  useEffect(() => {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      try {
        const longTaskObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.duration > 50) { // Tâches > 50ms
              trackEvent('long_task', {
                duration: entry.duration,
                startTime: entry.startTime,
                name: entry.name
              });
            }
          }
        });

        longTaskObserver.observe({ entryTypes: ['longtask'] });

        return () => longTaskObserver.disconnect();
      } catch (error) {
        console.warn('Long Task Observer not supported:', error);
      }
    }
  }, [trackEvent]);

  // Observer pour les Layout Shifts
  useEffect(() => {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      try {
        let clsValue = 0;
        let clsEntries: PerformanceEntry[] = [];

        const clsObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            // Seulement les shifts non causés par l'interaction utilisateur
            if (!(entry as any).hadRecentInput) {
              const firstSessionEntry = clsEntries[0];
              const lastSessionEntry = clsEntries[clsEntries.length - 1];

              // Nouvelle session si > 1s depuis la dernière entrée ou > 5s depuis la première
              if (!firstSessionEntry || 
                  entry.startTime - lastSessionEntry.startTime > 1000 ||
                  entry.startTime - firstSessionEntry.startTime > 5000) {
                clsEntries = [entry];
                clsValue = (entry as any).value;
              } else {
                clsEntries.push(entry);
                clsValue += (entry as any).value;
              }

              setMetrics(prev => ({ ...prev, cls: clsValue }));
            }
          }
        });

        clsObserver.observe({ entryTypes: ['layout-shift'] });

        return () => clsObserver.disconnect();
      } catch (error) {
        console.warn('Layout Shift Observer not supported:', error);
      }
    }
  }, []);

  // Optimisations automatiques basées sur les performances
  useEffect(() => {
    if (optimizeForPerformance) {
      // Réduire la qualité des images
      document.documentElement.style.setProperty('--image-quality', '0.7');
      
      // Désactiver certaines animations
      document.documentElement.style.setProperty('--animation-duration', '0.1s');
      
      // Réduire la fréquence des mises à jour
      document.documentElement.style.setProperty('--update-frequency', '1000ms');
      
      trackEvent('performance_optimization_enabled', {
        reason: isSlowConnection ? 'slow_connection' : 'high_memory_usage'
      });
    } else {
      // Restaurer les valeurs par défaut
      document.documentElement.style.removeProperty('--image-quality');
      document.documentElement.style.removeProperty('--animation-duration');
      document.documentElement.style.removeProperty('--update-frequency');
    }
  }, [optimizeForPerformance, isSlowConnection, trackEvent]);

  // Monitoring des ressources critiques
  useEffect(() => {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      try {
        const resourceObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const resource = entry as PerformanceResourceTiming;
            
            // Tracker les ressources lentes
            if (resource.duration > 2000) {
              trackEvent('slow_resource', {
                name: resource.name,
                duration: resource.duration,
                size: resource.transferSize,
                type: resource.initiatorType
              });
            }

            // Tracker les erreurs de ressources
            if (resource.transferSize === 0 && resource.duration > 0) {
              trackEvent('resource_error', {
                name: resource.name,
                type: resource.initiatorType
              });
            }
          }
        });

        resourceObserver.observe({ entryTypes: ['resource'] });

        return () => resourceObserver.disconnect();
      } catch (error) {
        console.warn('Resource Observer not supported:', error);
      }
    }
  }, [trackEvent]);

  const value: PerformanceContextType = {
    metrics,
    isSlowConnection,
    optimizeForPerformance,
    reportWebVitals
  };

  return (
    <PerformanceContext.Provider value={value}>
      {children}
    </PerformanceContext.Provider>
  );
}

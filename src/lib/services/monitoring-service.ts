/**
 * Service de monitoring et analytics pour Worldwide Cultural Heritage
 * Centralise les métriques, logs et monitoring performance
 */

interface PerformanceMetric {
  name: string;
  value: number;
  timestamp: Date;
  tags?: Record<string, string>;
}

interface ErrorLog {
  message: string;
  stack?: string;
  userId?: string;
  url?: string;
  userAgent?: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

interface UserEvent {
  event: string;
  userId?: string;
  properties?: Record<string, any>;
  timestamp: Date;
}

class MonitoringService {
  private readonly metrics: PerformanceMetric[] = [];
  private readonly errors: ErrorLog[] = [];
  private readonly events: UserEvent[] = [];

  /**
   * Enregistre une métrique de performance
   */
  trackMetric(name: string, value: number, tags?: Record<string, string>) {
    const metric: PerformanceMetric = {
      name,
      value,
      timestamp: new Date(),
      tags
    };

    this.metrics.push(metric);

    // En production, envoyer vers service externe (DataDog, NewRelic, etc.)
    if (process.env.NODE_ENV === 'production') {
      this.sendToExternalService('metric', metric);
    }

    // Nettoyer les anciennes métriques (garder seulement les 1000 dernières)
    if (this.metrics.length > 1000) {
      this.metrics.splice(0, this.metrics.length - 1000);
    }
  }

  /**
   * Enregistre une erreur
   */
  trackError(error: Error | string, userId?: string, severity: ErrorLog['severity'] = 'medium') {
    const errorLog: ErrorLog = {
      message: typeof error === 'string' ? error : error.message,
      stack: typeof error === 'object' ? error.stack : undefined,
      userId,
      url: typeof window !== 'undefined' ? window.location.href : undefined,
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : undefined,
      timestamp: new Date(),
      severity
    };

    this.errors.push(errorLog);

    // Envoyer vers Sentry ou service externe
    if (process.env.NODE_ENV === 'production') {
      this.sendToExternalService('error', errorLog);
    }

    console.error('[MONITORING ERROR]', errorLog);

    // Nettoyer les anciennes erreurs
    if (this.errors.length > 500) {
      this.errors.splice(0, this.errors.length - 500);
    }
  }

  /**
   * Enregistre un événement utilisateur
   */
  trackEvent(event: string, userId?: string, properties?: Record<string, any>) {
    const userEvent: UserEvent = {
      event,
      userId,
      properties,
      timestamp: new Date()
    };

    this.events.push(userEvent);

    // Envoyer vers service d'analytics
    if (process.env.NODE_ENV === 'production') {
      this.sendToExternalService('event', userEvent);
    }

    // Nettoyer les anciens événements
    if (this.events.length > 2000) {
      this.events.splice(0, this.events.length - 2000);
    }
  }

  /**
   * Mesure le temps d'exécution d'une fonction
   */
  async measureTime<T>(
    name: string,
    fn: () => Promise<T> | T,
    tags?: Record<string, string>
  ): Promise<T> {
    const startTime = performance.now();
    
    try {
      const result = await fn();
      const duration = performance.now() - startTime;
      
      this.trackMetric(`${name}.duration`, duration, {
        ...tags,
        status: 'success'
      });
      
      return result;
    } catch (error) {
      const duration = performance.now() - startTime;
      
      this.trackMetric(`${name}.duration`, duration, {
        ...tags,
        status: 'error'
      });
      
      this.trackError(error as Error, undefined, 'high');
      throw error;
    }
  }

  /**
   * Surveille les métriques Web Vitals
   */
  trackWebVitals() {
    if (typeof window === 'undefined') return;

    // Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
          const timing = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
          if (timing) {
            const loadTime = timing.loadEventEnd - timing.fetchStart;
            const domContentLoaded = timing.domContentLoadedEventEnd - timing.fetchStart;
            
            // Time to First Byte
            this.trackMetric('web_vitals.ttfb', timing.responseStart - timing.requestStart);
            
            // DOM Content Loaded
            this.trackMetric('web_vitals.dcl', domContentLoaded);
            
            // Page Load
            this.trackMetric('web_vitals.load', loadTime);
          }
        }
        
        if (entry.entryType === 'paint') {
          // First Paint / First Contentful Paint
          this.trackMetric(`web_vitals.${entry.name.replace('-', '_')}`, entry.startTime);
        }
      }
    });

    observer.observe({ entryTypes: ['navigation', 'paint'] });

    // Largest Contentful Paint
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      this.trackMetric('web_vitals.lcp', lastEntry.startTime);
    }).observe({ entryTypes: ['largest-contentful-paint'] });

    // Cumulative Layout Shift
    let clsValue = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!(entry as any).hadRecentInput) {
          clsValue += (entry as any).value;
        }
      }
      this.trackMetric('web_vitals.cls', clsValue);
    }).observe({ entryTypes: ['layout-shift'] });
  }

  /**
   * Surveille l'utilisation mémoire
   */
  trackMemoryUsage() {
    if (typeof window === 'undefined' || !(window as any).performance?.memory) return;

    const memory = (window as any).performance.memory;
    
    this.trackMetric('memory.used', memory.usedJSHeapSize);
    this.trackMetric('memory.total', memory.totalJSHeapSize);
    this.trackMetric('memory.limit', memory.jsHeapSizeLimit);
  }

  /**
   * Surveille les erreurs JavaScript globales
   */
  setupGlobalErrorHandling() {
    if (typeof window === 'undefined') return;

    // Erreurs JavaScript
    window.addEventListener('error', (event) => {
      this.trackError(new Error(event.message), undefined, 'high');
    });

    // Promesses rejetées
    window.addEventListener('unhandledrejection', (event) => {
      this.trackError(new Error(`Unhandled Promise: ${event.reason}`), undefined, 'high');
    });
  }

  /**
   * Génère un rapport de santé système
   */
  getHealthReport(): {
    status: 'healthy' | 'warning' | 'critical';
    metrics: {
      errorRate: number;
      averageResponseTime: number;
      memoryUsage: number;
      activeUsers: number;
    };
    issues: string[];
  } {
    const now = Date.now();
    const oneHourAgo = now - 3600000;

    // Erreurs de la dernière heure
    const recentErrors = this.errors.filter(e => e.timestamp.getTime() > oneHourAgo);
    const errorRate = recentErrors.length;

    // Temps de réponse moyen
    const responseTimeMetrics = this.metrics.filter(
      m => m.name.includes('duration') && m.timestamp.getTime() > oneHourAgo
    );
    const averageResponseTime = responseTimeMetrics.length > 0
      ? responseTimeMetrics.reduce((sum, m) => sum + m.value, 0) / responseTimeMetrics.length
      : 0;

    // Utilisation mémoire
    const memoryMetrics = this.metrics.filter(
      m => m.name === 'memory.used' && m.timestamp.getTime() > oneHourAgo
    );
    const memoryUsage = memoryMetrics.length > 0
      ? memoryMetrics[memoryMetrics.length - 1].value
      : 0;

    // Utilisateurs actifs
    const recentEvents = this.events.filter(e => e.timestamp.getTime() > oneHourAgo);
    const activeUsers = new Set(recentEvents.map(e => e.userId).filter(Boolean)).size;

    // Déterminer le statut
    const issues: string[] = [];
    let status: 'healthy' | 'warning' | 'critical' = 'healthy';

    if (errorRate > 50) {
      issues.push('Taux d\'erreur élevé');
      status = 'critical';
    } else if (errorRate > 10) {
      issues.push('Taux d\'erreur modéré');
      status = 'warning';
    }

    if (averageResponseTime > 2000) {
      issues.push('Temps de réponse lent');
      status = status === 'critical' ? 'critical' : 'warning';
    }

    if (memoryUsage > 100000000) { // 100MB
      issues.push('Utilisation mémoire élevée');
      status = status === 'critical' ? 'critical' : 'warning';
    }

    return {
      status,
      metrics: {
        errorRate,
        averageResponseTime,
        memoryUsage,
        activeUsers
      },
      issues
    };
  }

  /**
   * Envoie les données vers un service externe
   */
  private async sendToExternalService(type: 'metric' | 'error' | 'event', data: any) {
    // Placeholder pour intégration avec services externes
    // DataDog, New Relic, Sentry, etc.
    
    try {
      // Exemple d'envoi vers webhook
      if (process.env.MONITORING_WEBHOOK_URL) {
        await fetch(process.env.MONITORING_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type, data, timestamp: new Date() })
        });
      }
    } catch (error) {
      console.error('Failed to send monitoring data:', error);
    }
  }

  /**
   * Démarre le monitoring automatique
   */
  startMonitoring() {
    this.setupGlobalErrorHandling();
    this.trackWebVitals();
    
    // Surveiller la mémoire toutes les minutes
    setInterval(() => {
      this.trackMemoryUsage();
    }, 60000);

    // Générer un rapport de santé toutes les 5 minutes
    setInterval(() => {
      const health = this.getHealthReport();
      this.trackEvent('health_check', undefined, health);
    }, 300000);
  }
}

export const monitoringService = new MonitoringService();
export type { PerformanceMetric, ErrorLog, UserEvent };

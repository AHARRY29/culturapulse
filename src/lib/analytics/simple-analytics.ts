// Analytics simple sans Redis pour éviter les problèmes client/serveur
import { cache } from '@/lib/cache/simple-cache';

// Types pour l'analytics
export interface UserAnalytics {
  userId: string;
  country?: string;
  language: string;
  timezone: string;
  lastActive: string;
  sessionCount: number;
  totalTimeSpent: number;
  culturalInterests: string[];
  engagementScore: number;
}

export interface CulturalMetrics {
  country: string;
  language: string;
  popularGenres: string[];
  trendingArtists: string[];
  activeUsers: number;
  engagementRate: number;
}

export interface EventData {
  userId?: string;
  event: string;
  properties?: Record<string, any>;
  timestamp: string;
  culturalContext?: {
    country: string;
    language: string;
    timezone: string;
  };
}

export class SimpleAnalytics {
  // Enregistrer une interaction utilisateur
  static async trackUserInteraction(data: UserAnalytics): Promise<void> {
    try {
      const userKey = `user:analytics:${data.userId}`;
      await cache.set(userKey, data, 86400); // 24h
    } catch (error) {
      console.error('Erreur analytics utilisateur:', error);
    }
  }

  // Enregistrer un événement
  static async trackEvent(data: EventData): Promise<void> {
    try {
      const eventKey = `event:${Date.now()}:${Math.random()}`;
      await cache.set(eventKey, data, 3600); // 1h
      
      // Incrémenter les compteurs globaux
      const today = new Date().toISOString().split('T')[0];
      const dailyKey = `daily:${today}`;
      
      const dailyStats = await cache.get(dailyKey) || {};
      dailyStats[data.event] = (dailyStats[data.event] || 0) + 1;
      
      if (data.culturalContext) {
        const countryKey = `country:${data.culturalContext.country}:${data.event}`;
        dailyStats[countryKey] = (dailyStats[countryKey] || 0) + 1;
      }
      
      await cache.set(dailyKey, dailyStats, 86400 * 7); // 7 jours
    } catch (error) {
      console.error('Erreur tracking événement:', error);
    }
  }

  // Obtenir les métriques culturelles
  static async getCulturalMetrics(country?: string): Promise<CulturalMetrics[]> {
    try {
      const today = new Date().toISOString().split('T')[0];
      const dailyKey = `daily:${today}`;
      const dailyStats = await cache.get(dailyKey) || {};
      
      // Simuler des métriques pour la démo
      const mockMetrics: CulturalMetrics[] = [
        {
          country: 'FR',
          language: 'fr',
          popularGenres: ['pop', 'rap', 'rock'],
          trendingArtists: ['Daft Punk', 'Stromae', 'Christine and the Queens'],
          activeUsers: dailyStats['page_view'] || 0,
          engagementRate: 0.75
        },
        {
          country: 'US',
          language: 'en',
          popularGenres: ['hip-hop', 'pop', 'country'],
          trendingArtists: ['Beyoncé', 'Drake', 'Taylor Swift'],
          activeUsers: dailyStats['page_view'] || 0,
          engagementRate: 0.82
        }
      ];
      
      return country ? mockMetrics.filter(m => m.country === country) : mockMetrics;
    } catch (error) {
      console.error('Erreur métriques culturelles:', error);
      return [];
    }
  }

  // Obtenir les statistiques utilisateur
  static async getUserAnalytics(userId: string): Promise<UserAnalytics | null> {
    try {
      const userKey = `user:analytics:${userId}`;
      return await cache.get(userKey);
    } catch (error) {
      console.error('Erreur analytics utilisateur:', error);
      return null;
    }
  }

  // Obtenir les tendances globales
  static async getGlobalTrends(): Promise<Record<string, number>> {
    try {
      const today = new Date().toISOString().split('T')[0];
      const dailyKey = `daily:${today}`;
      return await cache.get(dailyKey) || {};
    } catch (error) {
      console.error('Erreur tendances globales:', error);
      return {};
    }
  }

  // Nettoyer les anciennes données
  static async cleanup(): Promise<void> {
    try {
      // En production, implémenter un nettoyage plus sophistiqué
      console.log('Nettoyage des analytics...');
    } catch (error) {
      console.error('Erreur nettoyage analytics:', error);
    }
  }
}

// Export par défaut
export default SimpleAnalytics;

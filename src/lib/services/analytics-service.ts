/**
 * Service d'analytics pour Worldwide Cultural Heritage
 * Collecte et analyse les données de performance des créateurs
 */

import { redisCacheService } from './redis-cache-service';

interface EngagementMetrics {
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  clicks: number;
  engagementRate: number;
  reach: number;
}

interface ContentPerformance {
  contentId: string;
  type: 'playlist' | 'look' | 'post';
  title: string;
  publishDate: Date;
  metrics: EngagementMetrics;
  demographics: {
    ageGroups: { [key: string]: number };
    genderSplit: { [key: string]: number };
    locations: { [key: string]: number };
  };
}

interface CreatorAnalytics {
  userId: string;
  period: 'day' | 'week' | 'month' | 'year';
  totalFollowers: number;
  followerGrowth: number;
  totalContent: number;
  averageEngagement: number;
  topContent: ContentPerformance[];
  revenueMetrics?: {
    totalEarnings: number;
    avgPerPost: number;
    topEarningContent: string;
  };
}

interface TrendingData {
  hashtags: Array<{ tag: string; count: number; growth: number }>;
  songs: Array<{ title: string; artist: string; usage: number }>;
  styles: Array<{ name: string; popularity: number; trend: 'up' | 'down' | 'stable' }>;
}

class AnalyticsService {
  private readonly CACHE_TTL = 60 * 60; // 1 heure

  /**
   * Enregistre un événement d'engagement
   */
  async trackEngagement(
    userId: string,
    contentId: string,
    action: 'view' | 'like' | 'comment' | 'share' | 'save' | 'click',
    metadata?: any
  ): Promise<void> {
    try {
      const timestamp = Date.now();
      const eventKey = `analytics:${contentId}:${action}:${timestamp}`;
      
      const eventData = {
        userId,
        contentId,
        action,
        timestamp,
        metadata: {
          userAgent: metadata?.userAgent,
          referrer: metadata?.referrer,
          location: metadata?.location,
          device: metadata?.device
        }
      };

      // Stocker l'événement avec TTL de 30 jours
      await redisCacheService.set(eventKey, eventData, 30 * 24 * 60 * 60);
      
      // Incrémenter les compteurs en temps réel
      await this.incrementCounter(`content:${contentId}:${action}`, 1);
      await this.incrementCounter(`user:${userId}:total_${action}s`, 1);
      
      // Mettre à jour les métriques quotidiennes
      const dayKey = this.getDayKey(new Date());
      await this.incrementCounter(`daily:${contentId}:${action}:${dayKey}`, 1);

    } catch (error) {
      console.error('Erreur tracking engagement:', error);
    }
  }

  /**
   * Récupère les analytics d'un créateur
   */
  async getCreatorAnalytics(
    userId: string,
    period: 'day' | 'week' | 'month' | 'year' = 'month'
  ): Promise<CreatorAnalytics | null> {
    try {
      const cacheKey = `creator_analytics:${userId}:${period}`;
      
      return await redisCacheService.getOrSet(
        cacheKey,
        async () => {
          return await this.calculateCreatorAnalytics(userId, period);
        },
        this.CACHE_TTL
      );

    } catch (error) {
      console.error('Erreur récupération analytics créateur:', error);
      return null;
    }
  }

  /**
   * Récupère les performances d'un contenu spécifique
   */
  async getContentPerformance(contentId: string): Promise<ContentPerformance | null> {
    try {
      const cacheKey = `content_performance:${contentId}`;
      
      return await redisCacheService.getOrSet(
        cacheKey,
        async () => {
          return await this.calculateContentPerformance(contentId);
        },
        this.CACHE_TTL
      );

    } catch (error) {
      console.error('Erreur performance contenu:', error);
      return null;
    }
  }

  /**
   * Récupère les tendances globales
   */
  async getTrendingData(): Promise<TrendingData> {
    try {
      const cacheKey = 'global_trends';
      
      return await redisCacheService.getOrSet(
        cacheKey,
        async () => {
          return await this.calculateTrendingData();
        },
        30 * 60 // 30 minutes
      ) || this.getDefaultTrends();

    } catch (error) {
      console.error('Erreur trends:', error);
      return this.getDefaultTrends();
    }
  }

  /**
   * Compare les performances entre périodes
   */
  async getPerformanceComparison(
    userId: string,
    currentPeriod: Date,
    previousPeriod: Date
  ): Promise<{
    current: any;
    previous: any;
    growth: { [key: string]: number };
  }> {
    try {
      const currentStats = await this.getMetricsForPeriod(userId, currentPeriod);
      const previousStats = await this.getMetricsForPeriod(userId, previousPeriod);
      
      const growth: { [key: string]: number } = {};
      
      for (const metric of ['views', 'likes', 'comments', 'shares']) {
        const current = currentStats[metric] || 0;
        const previous = previousStats[metric] || 0;
        growth[metric] = previous > 0 ? ((current - previous) / previous) * 100 : 0;
      }

      return { current: currentStats, previous: previousStats, growth };

    } catch (error) {
      console.error('Erreur comparaison performance:', error);
      return { current: {}, previous: {}, growth: {} };
    }
  }

  /**
   * Recommandations basées sur les analytics
   */
  async getContentRecommendations(userId: string): Promise<{
    bestTimes: string[];
    suggestedTags: string[];
    contentTypes: string[];
    insights: string[];
  }> {
    try {
      const analytics = await this.getCreatorAnalytics(userId, 'month');
      if (!analytics) throw new Error('Analytics non disponibles');

      const trends = await this.getTrendingData();
      
      return {
        bestTimes: this.calculateBestPostingTimes(userId),
        suggestedTags: trends.hashtags.slice(0, 5).map(h => h.tag),
        contentTypes: this.getRecommendedContentTypes(analytics),
        insights: this.generateInsights(analytics, trends)
      };

    } catch (error) {
      console.error('Erreur recommandations:', error);
      return {
        bestTimes: ['18:00', '20:00'],
        suggestedTags: ['#music', '#style'],
        contentTypes: ['playlist', 'look'],
        insights: ['Continuez à publier régulièrement']
      };
    }
  }

  /**
   * Exporte les données analytics
   */
  async exportAnalytics(
    userId: string,
    format: 'json' | 'csv',
    period: 'month' | 'year'
  ): Promise<string> {
    try {
      const analytics = await this.getCreatorAnalytics(userId, period);
      if (!analytics) throw new Error('Données non disponibles');

      if (format === 'csv') {
        return this.convertToCSV(analytics);
      } else {
        return JSON.stringify(analytics, null, 2);
      }

    } catch (error) {
      console.error('Erreur export analytics:', error);
      throw error;
    }
  }

  // Méthodes privées

  private async calculateCreatorAnalytics(
    userId: string,
    period: 'day' | 'week' | 'month' | 'year'
  ): Promise<CreatorAnalytics> {
    // Simulation - en production, récupérer de la vraie DB
    const mockAnalytics: CreatorAnalytics = {
      userId,
      period,
      totalFollowers: Math.floor(Math.random() * 10000) + 1000,
      followerGrowth: Math.floor(Math.random() * 200) - 100,
      totalContent: Math.floor(Math.random() * 50) + 10,
      averageEngagement: Math.random() * 10 + 2,
      topContent: await this.getMockTopContent(userId),
      revenueMetrics: {
        totalEarnings: Math.floor(Math.random() * 1000) + 100,
        avgPerPost: Math.floor(Math.random() * 50) + 10,
        topEarningContent: `content_${userId}_1`
      }
    };

    return mockAnalytics;
  }

  private async calculateContentPerformance(contentId: string): Promise<ContentPerformance> {
    // Récupérer les métriques en temps réel
    const views = await this.getCounter(`content:${contentId}:view`) || Math.floor(Math.random() * 1000);
    const likes = await this.getCounter(`content:${contentId}:like`) || Math.floor(Math.random() * 100);
    const comments = await this.getCounter(`content:${contentId}:comment`) || Math.floor(Math.random() * 50);
    const shares = await this.getCounter(`content:${contentId}:share`) || Math.floor(Math.random() * 25);
    
    const engagementRate = views > 0 ? ((likes + comments + shares) / views) * 100 : 0;

    return {
      contentId,
      type: 'post',
      title: `Contenu ${contentId}`,
      publishDate: new Date(),
      metrics: {
        views,
        likes,
        comments,
        shares,
        saves: Math.floor(Math.random() * 30),
        clicks: Math.floor(Math.random() * 200),
        engagementRate,
        reach: Math.floor(views * 1.2)
      },
      demographics: {
        ageGroups: { '18-24': 40, '25-34': 35, '35-44': 20, '45+': 5 },
        genderSplit: { 'Femme': 55, 'Homme': 43, 'Autre': 2 },
        locations: { 'France': 60, 'Canada': 20, 'Belgique': 15, 'Autre': 5 }
      }
    };
  }

  private async calculateTrendingData(): Promise<TrendingData> {
    return {
      hashtags: [
        { tag: '#streetwear', count: 1250, growth: 15.3 },
        { tag: '#hiphop', count: 980, growth: 8.7 },
        { tag: '#vintage', count: 750, growth: 22.1 },
        { tag: '#paris', count: 650, growth: -2.1 },
        { tag: '#sustainable', count: 480, growth: 45.6 }
      ],
      songs: [
        { title: 'Blinding Lights', artist: 'The Weeknd', usage: 320 },
        { title: 'Levitating', artist: 'Dua Lipa', usage: 280 },
        { title: 'Good 4 U', artist: 'Olivia Rodrigo', usage: 245 }
      ],
      styles: [
        { name: 'Y2K Revival', popularity: 89, trend: 'up' },
        { name: 'Cottagecore', popularity: 76, trend: 'stable' },
        { name: 'Dark Academia', popularity: 65, trend: 'down' }
      ]
    };
  }

  private async getMockTopContent(userId: string): Promise<ContentPerformance[]> {
    const content: ContentPerformance[] = [];
    for (let i = 0; i < 5; i++) {
      content.push(await this.calculateContentPerformance(`${userId}_${i}`));
    }
    return content.sort((a, b) => b.metrics.engagementRate - a.metrics.engagementRate);
  }

  private async getMetricsForPeriod(userId: string, period: Date): Promise<any> {
    // Simulation des métriques pour une période
    return {
      views: Math.floor(Math.random() * 5000) + 1000,
      likes: Math.floor(Math.random() * 500) + 100,
      comments: Math.floor(Math.random() * 200) + 50,
      shares: Math.floor(Math.random() * 100) + 20
    };
  }

  private calculateBestPostingTimes(userId: string): string[] {
    // Analyser les heures d'engagement optimal
    return ['18:00', '20:00', '12:00', '15:00'];
  }

  private getRecommendedContentTypes(analytics: CreatorAnalytics): string[] {
    if (analytics.averageEngagement > 5) {
      return ['playlist', 'video', 'story'];
    } else {
      return ['look', 'post', 'playlist'];
    }
  }

  private generateInsights(analytics: CreatorAnalytics, trends: TrendingData): string[] {
    const insights: string[] = [];
    
    if (analytics.followerGrowth > 10) {
      insights.push('Excellente croissance ! Continuez sur cette voie.');
    } else if (analytics.followerGrowth < -5) {
      insights.push('Baisse d\'abonnés. Essayez de diversifier votre contenu.');
    }

    if (analytics.averageEngagement > 8) {
      insights.push('Taux d\'engagement élevé. Votre audience est très engagée !');
    }

    insights.push(`Tendance actuelle: ${trends.hashtags[0].tag} (+${trends.hashtags[0].growth}%)`);
    
    return insights;
  }

  private convertToCSV(analytics: CreatorAnalytics): string {
    let csv = 'Métrique,Valeur\n';
    csv += `Abonnés,${analytics.totalFollowers}\n`;
    csv += `Croissance,${analytics.followerGrowth}\n`;
    csv += `Contenu total,${analytics.totalContent}\n`;
    csv += `Engagement moyen,${analytics.averageEngagement}\n`;
    return csv;
  }

  private getDefaultTrends(): TrendingData {
    return {
      hashtags: [
        { tag: '#music', count: 500, growth: 5.0 },
        { tag: '#fashion', count: 400, growth: 3.2 }
      ],
      songs: [],
      styles: []
    };
  }

  private getDayKey(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  private async incrementCounter(key: string, amount: number): Promise<void> {
    try {
      const current = await redisCacheService.get<number>(key) || 0;
      await redisCacheService.set(key, current + amount, 7 * 24 * 60 * 60); // 7 jours
    } catch (error) {
      console.error('Erreur incrément compteur:', error);
    }
  }

  private async getCounter(key: string): Promise<number> {
    try {
      return await redisCacheService.get<number>(key) || 0;
    } catch (error) {
      console.error('Erreur récupération compteur:', error);
      return 0;
    }
  }
}

export const analyticsService = new AnalyticsService();
export default analyticsService;

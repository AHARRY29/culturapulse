// @ts-nocheck
import { openai } from '@ai-sdk/openai';
import { generateObject, generateText } from 'ai';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { cache } from '@/lib/cache/simple-cache';

// Types pour les recommandations avancées
export interface UserBehaviorData {
  userId: string;
  interactions: {
    likes: string[];
    comments: string[];
    shares: string[];
    views: string[];
    timeSpent: Record<string, number>;
  };
  preferences: {
    musicGenres: string[];
    fashionStyles: string[];
    favoriteArtists: string[];
    favoriteColors: string[];
    budget: string;
    season: string;
  };
  demographics: {
    age?: number;
    location?: string;
    language: string;
    timezone: string;
  };
  contextual: {
    timeOfDay: string;
    dayOfWeek: string;
    season: string;
    weather?: string;
    mood?: string;
  };
}

export interface RecommendationContext {
  type: 'music' | 'fashion' | 'events' | 'social';
  intent: 'discover' | 'similar' | 'trending' | 'personalized';
  culturalContext: {
    country: string;
    language: string;
    culturalEvents: string[];
    localTrends: string[];
  };
}

// Schémas de validation pour les recommandations IA
const MusicRecommendationSchema = z.object({
  tracks: z.array(z.object({
    title: z.string(),
    artist: z.string(),
    genre: z.string(),
    mood: z.string(),
    energy: z.number().min(0).max(1),
    danceability: z.number().min(0).max(1),
    reasoning: z.string(),
    culturalRelevance: z.string(),
    spotifyId: z.string().optional(),
    youtubeId: z.string().optional()
  })),
  playlist: z.object({
    name: z.string(),
    description: z.string(),
    mood: z.string(),
    tags: z.array(z.string())
  }),
  confidence: z.number().min(0).max(1),
  explanation: z.string()
});

const FashionRecommendationSchema = z.object({
  looks: z.array(z.object({
    title: z.string(),
    description: z.string(),
    style: z.string(),
    occasion: z.string(),
    season: z.string(),
    items: z.array(z.object({
      type: z.string(),
      brand: z.string().optional(),
      color: z.string(),
      material: z.string().optional(),
      priceRange: z.string(),
      reasoning: z.string()
    })),
    culturalAdaptation: z.string(),
    sustainabilityScore: z.number().min(0).max(10)
  })),
  confidence: z.number().min(0).max(1),
  explanation: z.string()
});

export class AdvancedRecommendationEngine {
  private static instance: AdvancedRecommendationEngine;
  private cachePrefix = 'recommendations:';
  private cacheTTL = 3600; // 1 heure

  public static getInstance(): AdvancedRecommendationEngine {
    if (!AdvancedRecommendationEngine.instance) {
      AdvancedRecommendationEngine.instance = new AdvancedRecommendationEngine();
    }
    return AdvancedRecommendationEngine.instance;
  }

  // Collecte des données comportementales utilisateur
  async collectUserBehaviorData(userId: string): Promise<UserBehaviorData> {
    const cacheKey = `${this.cachePrefix}behavior:${userId}`;
    const cached = await cache.get(cacheKey);
    
    if (cached) {
      return JSON.parse(cached);
    }

    // Récupérer les données utilisateur depuis la DB
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        preferences: true,
        likes: {
          include: { post: true },
          orderBy: { createdAt: 'desc' },
          take: 100
        },
        comments: {
          include: { post: true },
          orderBy: { createdAt: 'desc' },
          take: 50
        },
        feedPosts: {
          orderBy: { createdAt: 'desc' },
          take: 50
        }
      }
    });

    if (!user) {
      throw new Error('User not found');
    }

    const behaviorData: UserBehaviorData = {
      userId,
      interactions: {
        likes: user.likes.map(like => like.post.id),
        comments: user.comments.map(comment => comment.post.id),
        shares: [], // À implémenter
        views: [], // À implémenter avec tracking
        timeSpent: {} // À implémenter avec analytics
      },
      preferences: {
        musicGenres: user.preferences?.musicGenres ? JSON.parse(user.preferences.musicGenres) : [],
        fashionStyles: user.preferences?.clothingStyles ? JSON.parse(user.preferences.clothingStyles) : [],
        favoriteArtists: user.preferences?.artists ? JSON.parse(user.preferences.artists) : [],
        favoriteColors: user.preferences?.favoriteColors ? JSON.parse(user.preferences.favoriteColors) : [],
        budget: user.preferences?.budget || 'moyen',
        season: user.preferences?.season || 'automne'
      },
      demographics: {
        location: 'France', // À récupérer depuis le profil
        language: 'fr',
        timezone: 'Europe/Paris'
      },
      contextual: {
        timeOfDay: this.getTimeOfDay(),
        dayOfWeek: this.getDayOfWeek(),
        season: this.getCurrentSeason(),
        mood: 'neutral' // À déterminer par analyse de sentiment
      }
    };

    // Cache pour 30 minutes
    await cache.set(cacheKey, JSON.stringify(behaviorData), 1800);
    return behaviorData;
  }

  // Génération de recommandations musicales avancées
  async generateMusicRecommendations(
    userId: string,
    context: RecommendationContext,
    count: number = 10
  ) {
    const cacheKey = `${this.cachePrefix}music:${userId}:${context.intent}`;
    const cached = await cache.get(cacheKey);
    
    if (cached) {
      return JSON.parse(cached);
    }

    const behaviorData = await this.collectUserBehaviorData(userId);
    const prompt = this.buildMusicRecommendationPrompt(behaviorData, context, count);
    
    const shouldFallback = !process.env.OPENAI_API_KEY;
    if (shouldFallback) {
      const fallback = await this.getFallbackMusicRecommendations(behaviorData, context, count);
      await cache.set(cacheKey, JSON.stringify(fallback), this.cacheTTL);
      return fallback;
    }

    try {
      const result = await generateObject({
        model: openai('gpt-4-turbo'),
        schema: MusicRecommendationSchema,
        prompt
      });

      const enrichedRecommendations = await this.enrichMusicRecommendations(result.object);
      await cache.set(cacheKey, JSON.stringify(enrichedRecommendations), this.cacheTTL);
      return enrichedRecommendations;
    } catch (error) {
      console.error('Error generating music recommendations, using fallback:', error);
      const fallback = await this.getFallbackMusicRecommendations(behaviorData, context, count);
      await cache.set(cacheKey, JSON.stringify(fallback), this.cacheTTL);
      return fallback;
    }
  }

  // Génération de recommandations mode avancées
  async generateFashionRecommendations(
    userId: string,
    context: RecommendationContext,
    count: number = 5
  ) {
    const cacheKey = `${this.cachePrefix}fashion:${userId}:${context.intent}`;
    const cached = await cache.get(cacheKey);
    
    if (cached) {
      return JSON.parse(cached);
    }

    const behaviorData = await this.collectUserBehaviorData(userId);
    const prompt = this.buildFashionRecommendationPrompt(behaviorData, context, count);

    const shouldFallback = !process.env.OPENAI_API_KEY;
    if (shouldFallback) {
      const fallback = await this.getFallbackFashionRecommendations(behaviorData, context, count);
      await cache.set(cacheKey, JSON.stringify(fallback), this.cacheTTL);
      return fallback;
    }

    try {
      const result = await generateObject({
        model: openai('gpt-4-turbo'),
        schema: FashionRecommendationSchema,
        prompt
      });

      const enrichedRecommendations = await this.enrichFashionRecommendations(result.object);
      await cache.set(cacheKey, JSON.stringify(enrichedRecommendations), this.cacheTTL);
      return enrichedRecommendations;
    } catch (error) {
      console.error('Error generating fashion recommendations, using fallback:', error);
      const fallback = await this.getFallbackFashionRecommendations(behaviorData, context, count);
      await cache.set(cacheKey, JSON.stringify(fallback), this.cacheTTL);
      return fallback;
    }
  }

  // Construction du prompt pour recommandations musicales
  private buildMusicRecommendationPrompt(
    behaviorData: UserBehaviorData,
    context: RecommendationContext,
    count: number
  ): string {
    return `
Tu es un expert en recommandations musicales culturelles avec une connaissance approfondie de la musique mondiale.

CONTEXTE UTILISATEUR:
- Genres préférés: ${behaviorData.preferences.musicGenres.join(', ')}
- Artistes favoris: ${behaviorData.preferences.favoriteArtists.join(', ')}
- Localisation: ${behaviorData.demographics.location}
- Langue: ${behaviorData.demographics.language}
- Moment: ${behaviorData.contextual.timeOfDay}, ${behaviorData.contextual.dayOfWeek}
- Saison: ${behaviorData.contextual.season}

CONTEXTE CULTUREL:
- Pays: ${context.culturalContext.country}
- Langue: ${context.culturalContext.language}
- Événements culturels: ${context.culturalContext.culturalEvents.join(', ')}
- Tendances locales: ${context.culturalContext.localTrends.join(', ')}

OBJECTIF: ${context.intent}

Génère ${count} recommandations musicales ultra-personnalisées qui:
1. Respectent les goûts de l'utilisateur tout en introduisant de la nouveauté
2. Sont culturellement pertinentes pour sa région
3. Correspondent au contexte temporel (moment de la journée, saison)
4. Incluent des artistes émergents et établis
5. Favorisent la découverte cross-culturelle
6. Prennent en compte les tendances actuelles

Pour chaque recommandation, explique le raisonnement et la pertinence culturelle.
Crée également une playlist cohérente avec un nom et une description engageants.
`;
  }

  // Construction du prompt pour recommandations mode
  private buildFashionRecommendationPrompt(
    behaviorData: UserBehaviorData,
    context: RecommendationContext,
    count: number
  ): string {
    return `
Tu es un styliste expert en mode internationale avec une connaissance approfondie des tendances culturelles mondiales.

CONTEXTE UTILISATEUR:
- Styles préférés: ${behaviorData.preferences.fashionStyles.join(', ')}
- Couleurs favorites: ${behaviorData.preferences.favoriteColors.join(', ')}
- Budget: ${behaviorData.preferences.budget}
- Saison: ${behaviorData.preferences.season}
- Localisation: ${behaviorData.demographics.location}

CONTEXTE CULTUREL:
- Pays: ${context.culturalContext.country}
- Événements culturels: ${context.culturalContext.culturalEvents.join(', ')}
- Tendances locales: ${context.culturalContext.localTrends.join(', ')}

CONTEXTE TEMPOREL:
- Saison actuelle: ${behaviorData.contextual.season}
- Moment: ${behaviorData.contextual.timeOfDay}

Génère ${count} looks complets qui:
1. Respectent le style personnel et le budget
2. Sont adaptés à la saison et au climat
3. Reflètent les tendances culturelles locales
4. Incluent des options durables et éthiques
5. Proposent des alternatives accessibles
6. Considèrent différentes occasions (travail, loisir, soirée)

Pour chaque look, explique:
- Le raisonnement stylistique
- L'adaptation culturelle
- Le score de durabilité (0-10)
- Les occasions appropriées

Privilégie la créativité tout en restant pratique et accessible.
`;
  }

  // Enrichissement des recommandations musicales
  private async enrichMusicRecommendations(recommendations: any) {
    // TODO: Intégrer avec APIs externes (Spotify, YouTube Music, etc.)
    // Pour l'instant, retourne les recommandations telles quelles
    return recommendations;
  }

  // Enrichissement des recommandations mode
  private async enrichFashionRecommendations(recommendations: any) {
    // TODO: Intégrer avec APIs de mode éthique et durable
    // Ajouter des liens vers des boutiques partenaires
    return recommendations;
  }

  // Utilitaires pour le contexte temporel
  private getTimeOfDay(): string {
    const hour = new Date().getHours();
    if (hour < 6) return 'nuit';
    if (hour < 12) return 'matin';
    if (hour < 18) return 'après-midi';
    return 'soir';
  }

  private getDayOfWeek(): string {
    const days = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    return days[new Date().getDay()];
  }

  private getCurrentSeason(): string {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'printemps';
    if (month >= 5 && month <= 7) return 'été';
    if (month >= 8 && month <= 10) return 'automne';
    return 'hiver';
  }

  // Analyse de sentiment pour déterminer l'humeur
  async analyzeMoodFromRecentActivity(userId: string): Promise<string> {
    const recentPosts = await prisma.feedPost.findMany({
      where: { authorId: userId },
      orderBy: { createdAt: 'desc' },
      take: 10
    });

    if (recentPosts.length === 0) return 'neutral';

    const texts = recentPosts.map(post => post.content).join(' ');
    
    try {
      const result = await generateText({
        model: openai('gpt-3.5-turbo'),
        prompt: `Analyse le sentiment général de ces textes et retourne seulement un mot parmi: joyeux, triste, excité, calme, nostalgique, énergique, mélancolique, optimiste, stressé, détendu, créatif, romantique.

Textes: "${texts}"

Sentiment:`
      });

      return result.text.trim().toLowerCase();
    } catch (error) {
      console.error('Error analyzing mood:', error);
      return 'neutral';
    }
  }

  // Nettoyage du cache
  async clearUserCache(userId: string): Promise<void> {
    try {
      const intents: RecommendationContext['intent'][] = ['discover', 'similar', 'trending', 'personalized'];
      // Behavior data
      await cache.del(`${this.cachePrefix}behavior:${userId}`);
      // Music caches
      for (const intent of intents) {
        await cache.del(`${this.cachePrefix}music:${userId}:${intent}`);
      }
      // Fashion caches
      for (const intent of intents) {
        await cache.del(`${this.cachePrefix}fashion:${userId}:${intent}`);
      }
      console.log(`Cache cleared for user ${userId}`);
    } catch (e) {
      console.warn(`Failed to clear cache for user ${userId}:`, e);
    }
  }
}

// Export de l'instance singleton
export const recommendationEngine = AdvancedRecommendationEngine.getInstance();

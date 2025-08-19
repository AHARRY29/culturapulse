import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { getAuthOptions } from '@/lib/auth-helper';
import { recommendationEngine } from '@/lib/ai/advanced-recommendations';
import { globalAnalytics } from '@/lib/analytics/global-analytics';
import { withErrorHandler } from '@/lib/api-middleware';
import { z } from 'zod';

// Schéma de validation pour les requêtes de recommandations
const RecommendationRequestSchema = z.object({
  type: z.enum(['music', 'fashion', 'events', 'social']),
  intent: z.enum(['discover', 'similar', 'trending', 'personalized']).default('personalized'),
  count: z.number().min(1).max(50).default(10),
  culturalContext: z.object({
    country: z.string().optional(),
    language: z.string().optional(),
    culturalEvents: z.array(z.string()).default([]),
    localTrends: z.array(z.string()).default([])
  }).optional(),
  filters: z.object({
    genres: z.array(z.string()).optional(),
    styles: z.array(z.string()).optional(),
    priceRange: z.string().optional(),
    timeframe: z.string().optional()
  }).optional()
});

// GET - Récupérer des recommandations
async function handleGet(request: NextRequest) {
  const session = await getServerSession(getAuthOptions());
  
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Authentification requise' },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'music';
  const intent = searchParams.get('intent') || 'personalized';
  const count = parseInt(searchParams.get('count') || '10');

  try {
    // Validation des paramètres
    const validatedParams = RecommendationRequestSchema.parse({
      type,
      intent,
      count,
      culturalContext: {
        country: searchParams.get('country') || undefined,
        language: searchParams.get('language') || 'fr',
        culturalEvents: searchParams.get('culturalEvents')?.split(',') || [],
        localTrends: searchParams.get('localTrends')?.split(',') || []
      }
    });

    // Construire le contexte de recommandation
    const recommendationContext = {
      type: validatedParams.type,
      intent: validatedParams.intent,
      culturalContext: {
        country: validatedParams.culturalContext?.country || 'France',
        language: validatedParams.culturalContext?.language || 'fr',
        culturalEvents: validatedParams.culturalContext?.culturalEvents || [],
        localTrends: validatedParams.culturalContext?.localTrends || []
      }
    };

    let recommendations;

    // Générer les recommandations selon le type
    switch (validatedParams.type) {
      case 'music':
        recommendations = await recommendationEngine.generateMusicRecommendations(
          session.user.id,
          recommendationContext,
          validatedParams.count
        );
        break;
        
      case 'fashion':
        recommendations = await recommendationEngine.generateFashionRecommendations(
          session.user.id,
          recommendationContext,
          validatedParams.count
        );
        break;
        
      default:
        return NextResponse.json(
          { error: 'Type de recommandation non supporté' },
          { status: 400 }
        );
    }

    // Tracker l'événement de recommandation
    await globalAnalytics.trackUserEvent(
      session.user.id,
      'recommendations_generated',
      {
        type: validatedParams.type,
        intent: validatedParams.intent,
        count: validatedParams.count,
        confidence: recommendations.confidence
      },
      recommendationContext.culturalContext
    );

    return NextResponse.json({
      success: true,
      data: recommendations,
      metadata: {
        userId: session.user.id,
        type: validatedParams.type,
        intent: validatedParams.intent,
        count: validatedParams.count,
        generatedAt: new Date().toISOString(),
        culturalContext: recommendationContext.culturalContext
      }
    });

  } catch (error) {
    console.error('Error generating recommendations:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Paramètres invalides',
          details: error.errors
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Erreur lors de la génération des recommandations' },
      { status: 500 }
    );
  }
}

// POST - Générer de nouvelles recommandations avec paramètres avancés
async function handlePost(request: NextRequest) {
  const session = await getServerSession(getAuthOptions());
  
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Authentification requise' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const validatedData = RecommendationRequestSchema.parse(body);

    // Construire le contexte enrichi
    const recommendationContext = {
      type: validatedData.type,
      intent: validatedData.intent,
      culturalContext: {
        country: validatedData.culturalContext?.country || 'France',
        language: validatedData.culturalContext?.language || 'fr',
        culturalEvents: validatedData.culturalContext?.culturalEvents || [],
        localTrends: validatedData.culturalContext?.localTrends || []
      }
    };

    // Analyser l'humeur de l'utilisateur pour des recommandations contextuelles
    const userMood = await recommendationEngine.analyzeMoodFromRecentActivity(session.user.id);

    let recommendations;

    // Générer les recommandations avec contexte enrichi
    switch (validatedData.type) {
      case 'music':
        recommendations = await recommendationEngine.generateMusicRecommendations(
          session.user.id,
          recommendationContext,
          validatedData.count
        );
        break;
        
      case 'fashion':
        recommendations = await recommendationEngine.generateFashionRecommendations(
          session.user.id,
          recommendationContext,
          validatedData.count
        );
        break;
        
      default:
        return NextResponse.json(
          { error: 'Type de recommandation non supporté' },
          { status: 400 }
        );
    }

    // Enrichir avec des métadonnées contextuelles
    const enrichedRecommendations = {
      ...recommendations,
      contextualData: {
        userMood,
        timeOfDay: new Date().getHours(),
        season: getCurrentSeason(),
        culturalEvents: recommendationContext.culturalContext.culturalEvents,
        personalizedFactors: await getPersonalizationFactors(session.user.id)
      }
    };

    // Tracker l'événement avec plus de détails
    await globalAnalytics.trackUserEvent(
      session.user.id,
      'advanced_recommendations_generated',
      {
        type: validatedData.type,
        intent: validatedData.intent,
        count: validatedData.count,
        confidence: recommendations.confidence,
        userMood,
        hasFilters: !!validatedData.filters,
        culturalContextProvided: !!validatedData.culturalContext
      },
      recommendationContext.culturalContext
    );

    return NextResponse.json({
      success: true,
      data: enrichedRecommendations,
      metadata: {
        userId: session.user.id,
        type: validatedData.type,
        intent: validatedData.intent,
        count: validatedData.count,
        generatedAt: new Date().toISOString(),
        culturalContext: recommendationContext.culturalContext,
        personalizationLevel: 'advanced'
      }
    });

  } catch (error) {
    console.error('Error generating advanced recommendations:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Données invalides',
          details: error.errors
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Erreur lors de la génération des recommandations avancées' },
      { status: 500 }
    );
  }
}

// DELETE - Vider le cache des recommandations
async function handleDelete(request: NextRequest) {
  const session = await getServerSession(getAuthOptions());
  
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Authentification requise' },
      { status: 401 }
    );
  }

  try {
    await recommendationEngine.clearUserCache(session.user.id);
    
    await globalAnalytics.trackUserEvent(
      session.user.id,
      'recommendations_cache_cleared',
      { timestamp: new Date().toISOString() }
    );

    return NextResponse.json({
      success: true,
      message: 'Cache des recommandations vidé avec succès'
    });

  } catch (error) {
    console.error('Error clearing recommendations cache:', error);
    return NextResponse.json(
      { error: 'Erreur lors du vidage du cache' },
      { status: 500 }
    );
  }
}

// Fonctions utilitaires
function getCurrentSeason(): string {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return 'printemps';
  if (month >= 5 && month <= 7) return 'été';
  if (month >= 8 && month <= 10) return 'automne';
  return 'hiver';
}

async function getPersonalizationFactors(userId: string): Promise<Record<string, any>> {
  // TODO: Récupérer les facteurs de personnalisation depuis la base de données
  return {
    engagementLevel: 'high',
    diversityPreference: 'moderate',
    discoveryOpenness: 'high',
    culturalCuriosity: 'very_high'
  };
}

// Exports avec gestion d'erreurs
export const GET = withErrorHandler(handleGet, true);
export const POST = withErrorHandler(handlePost, true);
export const DELETE = withErrorHandler(handleDelete, true);

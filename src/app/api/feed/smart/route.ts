import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { smartFeedService } from '@/lib/services/smart-feed-service';
import { rateLimitService } from '@/lib/services/rate-limit-service';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentification requise' },
        { status: 401 }
      );
    }

    // Rate limiting pour les requêtes de feed
    const rateLimitCheck = await rateLimitService.checkLimit('general', session.user.id);
    if (!rateLimitCheck.success) {
      return NextResponse.json(
        { error: 'Limite de taux dépassée' },
        { status: 429 }
      );
    }

    // Paramètres de pagination
    const url = new URL(req.url);
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const offset = parseInt(url.searchParams.get('offset') || '0');

    // Générer le feed personnalisé
    const personalizedFeed = await smartFeedService.generatePersonalizedFeed(
      session.user.id,
      Math.min(limit, 50), // Maximum 50 éléments
      offset
    );

    return NextResponse.json({
      success: true,
      feed: personalizedFeed,
      pagination: {
        limit,
        offset,
        hasMore: personalizedFeed.length === limit
      }
    });

  } catch (error) {
    console.error('Erreur API smart feed:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentification requise' },
        { status: 401 }
      );
    }

    const { contentId, action } = await req.json();

    if (!contentId || !action || !['like', 'comment', 'share', 'view'].includes(action)) {
      return NextResponse.json(
        { error: 'Paramètres invalides' },
        { status: 400 }
      );
    }

    // Enregistrer l'interaction pour améliorer les recommandations
    await smartFeedService.updateUserInteractions(
      session.user.id,
      contentId,
      action
    );

    return NextResponse.json({
      success: true,
      message: 'Interaction enregistrée'
    });

  } catch (error) {
    console.error('Erreur API interaction feed:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

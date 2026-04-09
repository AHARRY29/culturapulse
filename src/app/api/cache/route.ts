import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redisCacheService } from '@/lib/services/redis-cache-service';
import { redisSessionService } from '@/lib/services/redis-session-service';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentification requise' },
        { status: 401 }
      );
    }

    const url = new URL(req.url);
    const action = url.searchParams.get('action');

    switch (action) {
      case 'stats':
        const cacheStats = redisCacheService.getStats();
        const sessionStats = await redisSessionService.getSessionStats();
        const cacheHealth = await redisCacheService.healthCheck();
        const sessionHealth = await redisSessionService.healthCheck();

        return NextResponse.json({
          cache: {
            ...cacheStats,
            health: cacheHealth
          },
          sessions: {
            ...sessionStats,
            health: sessionHealth
          }
        });

      case 'health':
        const health = await redisCacheService.healthCheck();
        return NextResponse.json(health);

      default:
        return NextResponse.json(
          { error: 'Action non supportée' },
          { status: 400 }
        );
    }

  } catch (error) {
    console.error('Erreur API cache:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentification requise' },
        { status: 401 }
      );
    }

    const { action, key, value, ttl } = await req.json();

    switch (action) {
      case 'set':
        if (!key || value === undefined) {
          return NextResponse.json(
            { error: 'Clé et valeur requises' },
            { status: 400 }
          );
        }
        
        const success = await redisCacheService.set(key, value, ttl || 3600);
        return NextResponse.json({ success });

      case 'invalidate':
        if (!key) {
          return NextResponse.json(
            { error: 'Clé requise' },
            { status: 400 }
          );
        }
        
        const deleted = await redisCacheService.delete(key);
        return NextResponse.json({ deleted });

      case 'invalidate-user':
        if (!session?.user?.id) {
          return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
        }
        await redisCacheService.invalidateUserCache(session.user.id);
        return NextResponse.json({ success: true });

      case 'cleanup':
        const cleaned = await redisCacheService.cleanup();
        return NextResponse.json({ cleaned });

      default:
        return NextResponse.json(
          { error: 'Action non supportée' },
          { status: 400 }
        );
    }

  } catch (error) {
    console.error('Erreur API cache POST:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

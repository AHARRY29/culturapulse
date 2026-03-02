import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import type { Session } from 'next-auth';
import { z } from 'zod';
import { aiService } from '@/lib/services/ai-service';
import { authOptions } from '@/lib/auth';

const querySchema = z.object({
  type: z.enum(['music', 'fashion', 'events', 'cultural']).default('music'),
  genres: z.string().optional(),
  styles: z.string().optional(),
  locale: z.string().default('fr'),
});

// ── GET /api/ai/recommendations ────────────────────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const session = await getServerSession(authOptions as any) as Session | null;

    const { searchParams } = new URL(request.url);
    const parsed = querySchema.safeParse(Object.fromEntries(searchParams));

    if (!parsed.success) {
      return NextResponse.json({ error: 'Paramètres invalides' }, { status: 400 });
    }

    const { type, genres, styles, locale } = parsed.data;

    const userPreferences = {
      musicGenres: genres ? genres.split(',').map((g: string) => g.trim()) : ['rap', 'jazz', 'afrobeat'],
      clothingStyles: styles ? styles.split(',').map((s: string) => s.trim()) : ['streetwear'],
      locale,
    };

    let result;
    switch (type) {
      case 'music':
        result = await aiService.generateMusicRecommendations(userPreferences);
        break;
      case 'fashion':
        result = await aiService.generateFashionRecommendations(userPreferences);
        break;
      case 'cultural':
        result = await aiService.generateCulturalDiscovery({ locale, interests: userPreferences.musicGenres });
        break;
      default:
        result = await aiService.generateMusicRecommendations(userPreferences);
    }

    return NextResponse.json(
      {
        type,
        ...result,
        locale,
        userId: session?.user?.id ?? null,
        success: true,
      },
      {
        status: 200,
        headers: {
          // Cache 1h côté CDN pour les recommandations génériques
          'Cache-Control': session ? 'private, max-age=300' : 'public, s-maxage=3600',
        },
      }
    );
  } catch (error) {
    console.error('[GET /api/ai/recommendations]', error);
    return NextResponse.json({ error: 'Erreur serveur IA', success: false }, { status: 500 });
  }
}

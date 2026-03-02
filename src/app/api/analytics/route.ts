// @ts-nocheck
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { analyticsService } from '@/lib/services/analytics-service';
import { securityMiddleware } from '@/lib/middleware/security-middleware';

export async function GET(req: NextRequest) {
  const middlewareResult = await securityMiddleware(req, { requireAuth: true });
  if (middlewareResult) return middlewareResult;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
    }
    
    const url = new URL(req.url);
    const action = url.searchParams.get('action');
    const period = url.searchParams.get('period') as 'day' | 'week' | 'month' | 'year' || 'month';

    switch (action) {
      case 'creator':
        const analytics = await analyticsService.getCreatorAnalytics(session.user.id, period);
        return NextResponse.json(analytics);

      case 'content':
        const contentId = url.searchParams.get('contentId');
        if (!contentId) {
          return NextResponse.json({ error: 'Content ID requis' }, { status: 400 });
        }
        
        const performance = await analyticsService.getContentPerformance(contentId);
        return NextResponse.json(performance);

      case 'trends':
        const trends = await analyticsService.getTrendingData();
        return NextResponse.json(trends);

      case 'recommendations':
        const recommendations = await analyticsService.getContentRecommendations(session.user.id);
        return NextResponse.json(recommendations);

      case 'comparison':
        const currentParam = url.searchParams.get('current');
        const previousParam = url.searchParams.get('previous');
        const currentDate = new Date(currentParam ? parseInt(currentParam) : Date.now());
        const previousDate = new Date(previousParam ? parseInt(previousParam) : Date.now() - 30 * 24 * 60 * 60 * 1000);
        
        const comparison = await analyticsService.getPerformanceComparison(
          session.user.id,
          currentDate,
          previousDate
        );
        return NextResponse.json(comparison);

      case 'export':
        const format = url.searchParams.get('format') as 'json' | 'csv' || 'json';
        const exportData = await analyticsService.exportAnalytics(session.user.id, period, format);
        
        return new NextResponse(exportData, {
          headers: {
            'Content-Type': format === 'csv' ? 'text/csv' : 'application/json',
            'Content-Disposition': `attachment; filename="analytics_${period}.${format}"`
          }
        });

      default:
        return NextResponse.json({ error: 'Action non supportée' }, { status: 400 });
    }

  } catch (error) {
    console.error('Erreur API analytics:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const middlewareResult = await securityMiddleware(req, { requireAuth: true });
  if (middlewareResult) return middlewareResult;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
    }
    
    const { action, contentId, engagementType, metadata } = await req.json();

    if (action === 'track') {
      if (!contentId || !engagementType) {
        return NextResponse.json(
          { error: 'contentId et engagementType requis' },
          { status: 400 }
        );
      }

      await analyticsService.trackEngagement(
        session.user.id,
        contentId,
        engagementType,
        metadata
      );

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Action non supportée' }, { status: 400 });

  } catch (error) {
    console.error('Erreur API analytics POST:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

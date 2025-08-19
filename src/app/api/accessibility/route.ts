import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { accessibilityService } from '@/lib/services/accessibility-service';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Authentification requise' }, { status: 401 });
    }

    const url = new URL(req.url);
    const action = url.searchParams.get('action');

    switch (action) {
      case 'audit':
        const report = await accessibilityService.auditPage();
        return NextResponse.json(report);

      case 'recommendations':
        const basicReport = await accessibilityService.auditPage();
        const recommendations = accessibilityService.getAccessibilityRecommendations(basicReport);
        return NextResponse.json({ recommendations });

      default:
        return NextResponse.json({ error: 'Action non supportée' }, { status: 400 });
    }
  } catch (error) {
    console.error('Erreur API accessibilité:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

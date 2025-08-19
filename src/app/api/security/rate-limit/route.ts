import { NextRequest, NextResponse } from 'next/server';
import { rateLimitService } from '@/lib/services/rate-limit-service';
import { securityMiddleware } from '@/lib/middleware/security-middleware';

export async function GET(req: NextRequest) {
  const securityCheck = await securityMiddleware(req, {
    requireAuth: true,
    rateLimitType: 'general'
  });
  
  if (securityCheck) return securityCheck;

  try {
    const stats = await rateLimitService.getStatistics();
    return NextResponse.json({ success: true, stats });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const securityCheck = await securityMiddleware(req, {
    requireAuth: true,
    rateLimitType: 'general'
  });
  
  if (securityCheck) return securityCheck;

  try {
    const { action, identifier, duration } = await req.json();

    if (action === 'blacklist') {
      await rateLimitService.blacklistIdentifier(identifier, duration);
      return NextResponse.json({ success: true, message: 'Identifiant blacklisté' });
    }

    return NextResponse.json(
      { error: 'Action non supportée' },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

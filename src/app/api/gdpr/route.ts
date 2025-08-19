import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { gdprService } from '@/lib/services/gdpr-service';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Authentification requise' }, { status: 401 });
    }

    const url = new URL(req.url);
    const action = url.searchParams.get('action');

    switch (action) {
      case 'export':
        const userData = await gdprService.exportUserData(session.user.id);
        return NextResponse.json(userData);

      case 'consent':
        const consent = await gdprService.checkConsent(session.user.id);
        return NextResponse.json(consent);

      default:
        return NextResponse.json({ error: 'Action non supportée' }, { status: 400 });
    }
  } catch (error) {
    console.error('Erreur API GDPR:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Authentification requise' }, { status: 401 });
    }

    const { action, reason } = await req.json();

    if (action === 'delete') {
      const success = await gdprService.deleteUserData(session.user.id, reason);
      return NextResponse.json({ success });
    }

    return NextResponse.json({ error: 'Action non supportée' }, { status: 400 });
  } catch (error) {
    console.error('Erreur API GDPR POST:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

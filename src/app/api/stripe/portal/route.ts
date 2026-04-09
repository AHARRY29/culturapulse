// @ts-nocheck
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { getAuthOptions } from '@/lib/auth-helper';
import { createCustomerPortal as createCustomerPortalSession } from '@/lib/services/stripe-service';

// Crée une session pour le portail client Stripe
export async function POST(request: Request) {
  const session = await getServerSession(getAuthOptions());

  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Non authentifié' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { returnUrl } = body;

    // Validation
    if (!returnUrl) {
      return NextResponse.json(
        { error: 'URL de retour manquante' },
        { status: 400 }
      );
    }

    // Créer une session pour le portail client
    const portalSession = await createCustomerPortalSession(
      session.user.id,
      returnUrl
    );

    return NextResponse.json({ success: true, data: portalSession });
  } catch (error: any) {
    console.error('Erreur lors de la création de la session du portail:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { getAuthOptions } from '@/lib/auth-helper';
import { createCheckoutSession } from '@/lib/services/stripe-service';

// Crée une nouvelle session de checkout Stripe pour un abonnement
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
    const { planId, successUrl, cancelUrl } = body;

    // Validation
    if (!planId || !successUrl || !cancelUrl) {
      return NextResponse.json(
        { error: 'Paramètres manquants: planId, successUrl ou cancelUrl' },
        { status: 400 }
      );
    }

    // Vérifier que le plan est valide
    if (planId !== 'pro' && planId !== 'vip') {
      return NextResponse.json(
        { error: 'Plan invalide. Doit être "pro" ou "vip"' },
        { status: 400 }
      );
    }

    // Créer une session de checkout
    const checkoutSession = await createCheckoutSession(
      session.user.id,
      planId as 'pro' | 'vip',
      successUrl,
      cancelUrl
    );

    return NextResponse.json({ success: true, data: checkoutSession });
  } catch (error: any) {
    console.error('Erreur lors de la création de la session de checkout:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}

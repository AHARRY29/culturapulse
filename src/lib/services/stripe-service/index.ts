import Stripe from 'stripe';
import prisma from '@/lib/prisma';

// Initialisation de l'instance Stripe avec la clé API
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2022-11-15',
});

// Plans d'abonnement
export const SUBSCRIPTION_PLANS = {
  BASIC: { 
    id: 'basic',
    name: 'Gratuit',
    price: 0,
    features: [
      'Recommandations IA basiques',
      'Accès au feed social',
      'Partage de playlists',
    ],
    stripeProductId: '',
    stripePriceId: '',
  },
  PRO: { 
    id: 'pro',
    name: 'Pro',
    price: 9.99,
    features: [
      'Recommandations IA avancées',
      'Création de playlists illimitées',
      'Accès complet au catalogue de looks',
      'Support prioritaire',
    ],
    stripeProductId: process.env.STRIPE_PRO_PRODUCT_ID || '',
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID || '',
  },
  VIP: { 
    id: 'vip',
    name: 'VIP',
    price: 19.99,
    features: [
      'Recommandations IA premium',
      'Playlists et looks personnalisés quotidiens',
      'Accès anticipé aux nouvelles fonctionnalités',
      'Recommandations de marques exclusives',
      'Support dédié 24/7',
    ],
    stripeProductId: process.env.STRIPE_VIP_PRODUCT_ID || '',
    stripePriceId: process.env.STRIPE_VIP_PRICE_ID || '',
  },
};

/**
 * Crée une session de paiement Stripe pour un abonnement
 */
export const createCheckoutSession = async (
  userId: string,
  planId: 'pro' | 'vip',
  successUrl: string,
  cancelUrl: string
) => {
  try {
    // Récupérer l'utilisateur
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user || !user.email) {
      throw new Error('Utilisateur non trouvé ou email manquant');
    }

    // Sélectionner le plan approprié
    const plan = planId === 'vip' 
      ? SUBSCRIPTION_PLANS.VIP 
      : SUBSCRIPTION_PLANS.PRO;

    // Créer ou récupérer un customer Stripe
    let customerId = user.stripeCustomerId;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name || undefined,
        metadata: { userId: user.id }
      });
      customerId = customer.id;

      // Mettre à jour l'ID du customer dans la base de données
      await prisma.user.update({
        where: { id: userId },
        data: { stripeCustomerId: customerId }
      });
    }

    // Créer une session de paiement
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price: plan.stripePriceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${successUrl}?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${cancelUrl}?canceled=true`,
      metadata: {
        userId,
        planId
      }
    });

    return { url: session.url, sessionId: session.id };
  } catch (error) {
    console.error('Erreur lors de la création de la session de paiement:', error);
    throw error;
  }
};

/**
 * Crée un portail client Stripe pour gérer l'abonnement
 */
export const createCustomerPortalSession = async (
  userId: string,
  returnUrl: string
) => {
  try {
    // Récupérer l'utilisateur avec son customerId Stripe
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user || !user.stripeCustomerId) {
      throw new Error('Utilisateur sans compte Stripe associé');
    }

    // Créer une session pour le portail client
    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: returnUrl,
    });

    return { url: session.url };
  } catch (error) {
    console.error('Erreur lors de la création de la session de portail client:', error);
    throw error;
  }
};

/**
 * Vérifie et met à jour le statut d'abonnement d'un utilisateur
 */
export const checkSubscriptionStatus = async (userId: string) => {
  try {
    // Récupérer l'utilisateur avec son abonnement
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user || !user.stripeCustomerId) {
      return { status: 'inactive', plan: 'basic' };
    }

    if (!user.subscriptionStatus || user.subscriptionStatus !== 'active') {
      return { status: 'inactive', plan: 'basic' };
    }

    // Vérifier la validité de l'abonnement en cours
    const isActive = user.subscriptionStatus === 'active' && 
      user.stripeCurrentPeriodEnd && user.stripeCurrentPeriodEnd > new Date();

    return {
      status: isActive ? 'active' : 'inactive',
      plan: isActive ? user.subscriptionTier?.toLowerCase() || 'basic' : 'basic',
      currentPeriodEnd: user.stripeCurrentPeriodEnd,
      cancelAtPeriodEnd: user.stripeCancelAtPeriodEnd || false
    };
  } catch (error) {
    console.error('Erreur lors de la vérification du statut d\'abonnement:', error);
    return { status: 'error', plan: 'basic' };
  }
};

/**
 * Met à jour l'abonnement dans la base de données à partir des données Stripe
 */
export const updateSubscriptionInDatabase = async (
  subscription: Stripe.Subscription,
  userId: string
) => {
  try {
    const planItem = subscription.items.data[0];
    const priceId = planItem.price.id;
    
    // Déterminer le tier d'abonnement en fonction du priceId
    let subscriptionTier: string = 'Free'; // Default to Free
    if (priceId === SUBSCRIPTION_PLANS.PRO.stripePriceId) {
      subscriptionTier = 'Pro';
    } else if (priceId === SUBSCRIPTION_PLANS.VIP.stripePriceId) {
      subscriptionTier = 'VIP';
    }

    // Si l'abonnement est annulé ou incomplet, le tier redevient Free
    // sauf si cancel_at_period_end est true, auquel cas l'abonnement reste actif jusqu'à la fin de la période.
    let effectiveStatus = subscription.status;
    if ((subscription.status === 'canceled' || subscription.status === 'incomplete_expired' || subscription.status === 'unpaid') && !subscription.cancel_at_period_end) {
      subscriptionTier = 'Free';
    } else if (subscription.status === 'active' && subscription.cancel_at_period_end) {
      // L'abonnement est actif mais sera annulé à la fin de la période.
      // On peut vouloir un statut spécifique pour cela, ou le laisser 'active'.
      // Pour l'instant, on le laisse 'active' et le tier correspondant.
    } else if (subscription.status !== 'active' && subscription.status !== 'trialing' && subscription.status !== 'past_due') {
        // Pour d'autres statuts non actifs (ex: 'canceled', 'incomplete_expired', 'unpaid')
        // et si cancel_at_period_end n'est pas vrai, on met le tier à Free.
        subscriptionTier = 'Free';
    }


    await prisma.user.update({
      where: { id: userId },
      data: {
        stripeSubscriptionId: subscription.id, // Stocker l'ID de l'abonnement Stripe sur l'utilisateur
        subscriptionStatus: effectiveStatus,
        subscriptionTier: subscriptionTier,
        stripeCurrentPeriodStart: new Date(subscription.current_period_start * 1000),
        stripeCurrentPeriodEnd: new Date(subscription.current_period_end * 1000),
        stripeCancelAtPeriodEnd: subscription.cancel_at_period_end,
        // Ajoutez d'autres champs pertinents que vous pourriez avoir dans le modèle User
        // pour stocker des informations sur l'abonnement Stripe.
      },
    });

    return { success: true };
  } catch (error) {
    console.error('Erreur lors de la mise à jour de l\'abonnement dans la DB User:', error);
    throw error;
  }
};

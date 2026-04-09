// @ts-nocheck
import Stripe from 'stripe';

// Configuration Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2022-11-15',
});

// Types pour les plans d'abonnement
export type SubscriptionPlan = 'pro' | 'vip';

// Configuration des prix (à adapter avec vos prix Stripe)
const PLAN_PRICES = {
  pro: process.env.STRIPE_PRO_PRICE_ID || 'price_pro_monthly',
  vip: process.env.STRIPE_VIP_PRICE_ID || 'price_vip_monthly'
};

// Configuration des plans
export const PLANS_CONFIG = {
  pro: {
    name: 'Worldwide Cultural Heritage Pro',
    price: 9.99,
    currency: 'eur',
    interval: 'month',
    features: [
      'Recommandations IA illimitées',
      'Accès prioritaire aux nouveautés',
      'Analytics personnalisées',
      'Support client prioritaire'
    ]
  },
  vip: {
    name: 'Worldwide Cultural Heritage VIP',
    price: 19.99,
    currency: 'eur', 
    interval: 'month',
    features: [
      'Tout du plan Pro',
      'Consultations personnalisées',
      'Accès exclusif aux événements',
      'Recommandations ultra-premium',
      'Support client dédié'
    ]
  }
};

/**
 * Créer une session de checkout Stripe
 */
export async function createCheckoutSession(
  userId: string,
  planId: SubscriptionPlan,
  successUrl: string,
  cancelUrl: string
) {
  try {
    const priceId = PLAN_PRICES[planId];
    
    if (!priceId) {
      throw new Error(`Prix non configuré pour le plan: ${planId}`);
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: successUrl,
      cancel_url: cancelUrl,
      client_reference_id: userId,
      metadata: {
        userId,
        planId
      },
      subscription_data: {
        metadata: {
          userId,
          planId
        }
      }
    });

    return {
      sessionId: session.id,
      url: session.url
    };
  } catch (error) {
    console.error('Erreur création session Stripe:', error);
    throw error;
  }
}

/**
 * Créer un portail de gestion client
 */
export async function createCustomerPortal(
  customerId: string,
  returnUrl: string
) {
  try {
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl,
    });

    return {
      url: portalSession.url
    };
  } catch (error) {
    console.error('Erreur création portail client:', error);
    throw error;
  }
}

/**
 * Récupérer les informations d'un client Stripe
 */
export async function getCustomerSubscriptions(customerId: string) {
  try {
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: 'active'
    });

    return subscriptions.data.map(subscription => ({
      id: subscription.id,
      status: subscription.status,
      currentPeriodEnd: subscription.current_period_end,
      planId: subscription.metadata.planId || 'unknown',
      priceId: subscription.items.data[0]?.price.id
    }));
  } catch (error) {
    console.error('Erreur récupération abonnements:', error);
    throw error;
  }
}

/**
 * Vérifier si un webhook Stripe est valide
 */
export function validateWebhook(payload: string, signature: string) {
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
  
  if (!endpointSecret) {
    throw new Error('STRIPE_WEBHOOK_SECRET non configuré');
  }

  try {
    return stripe.webhooks.constructEvent(payload, signature, endpointSecret);
  } catch (error) {
    console.error('Erreur validation webhook:', error);
    throw error;
  }
}

/**
 * Créer ou récupérer un client Stripe
 */
export async function createOrRetrieveCustomer(
  userId: string,
  email: string,
  name?: string
) {
  try {
    // Rechercher un client existant par metadata
    const existingCustomers = await stripe.customers.list({
      email,
      limit: 1
    });

    if (existingCustomers.data.length > 0) {
      return existingCustomers.data[0];
    }

    // Créer un nouveau client
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        userId
      }
    });

    return customer;
  } catch (error) {
    console.error('Erreur gestion client Stripe:', error);
    throw error;
  }
}

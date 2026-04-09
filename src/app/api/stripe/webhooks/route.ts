import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { headers } from 'next/headers';
import prisma from '@/lib/prisma';
import { updateSubscriptionInDatabase } from '@/lib/services/stripe-service/index';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

// Gestionnaire des webhooks Stripe
export async function POST(request: Request) {
  // En environnement non-production, ignorer si secrets manquants pour éviter des erreurs en CI/dev
  if (
    process.env.NODE_ENV !== 'production' && 
    (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET)
  ) {
    return NextResponse.json({ received: true, skipped: 'stripe webhook disabled (missing secrets)' });
  }

  const body = await request.text();
  const sig = headers().get('Stripe-Signature');

  if (!sig) {
    return NextResponse.json(
      { error: 'Signature manquante' },
      { status: 400 }
    );
  }

  let event;

  try {
    // Vérifier la signature du webhook
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || ''
    );
  } catch (err: any) {
    console.error(`Erreur de signature webhook: ${err.message}`);
    return NextResponse.json(
      { error: `Erreur de signature: ${err.message}` },
      { status: 400 }
    );
  }

  try {
    // Gérer les différents événements Stripe
    switch (event.type) {
      // Nouvel abonnement ou modification d'abonnement
      case 'checkout.session.completed': {
        const checkoutSession = event.data.object as Stripe.Checkout.Session;
        
        // Vérifier que c'est bien un mode abonnement
        if (checkoutSession.mode !== 'subscription') break;
        
        // Récupérer l'ID utilisateur depuis les métadonnées
        const userId = checkoutSession.metadata ? checkoutSession.metadata.userId : undefined;
        if (!userId) break;

        // Récupérer l'abonnement Stripe
        if (checkoutSession.subscription) {
          const subscription = await stripe.subscriptions.retrieve(
            checkoutSession.subscription as string
          );
          
          // Mettre à jour la base de données
          await updateSubscriptionInDatabase(subscription, userId);
        }
        break;
      }
      
      // Mise à jour d'un abonnement
      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        
        // Récupérer l'utilisateur associé à ce customer
        const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer;
        const userId = customer.metadata ? customer.metadata.userId : undefined;
        
        if (userId) {
          await updateSubscriptionInDatabase(subscription, userId);
        }
        break;
      }
      
      // Suppression d'un abonnement
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        
        // Récupérer l'utilisateur associé à ce customer
        const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer;
        if ('deleted' in customer && customer.deleted) {
          console.warn('Customer est supprimé, impossible de récupérer metadata:', customer.id);
          break;
        }
        const userId = customer.metadata ? customer.metadata.userId : undefined;
        
        if (!userId) break;
        
        // La fonction updateSubscriptionInDatabase gère la mise à jour du statut de l'abonnement
        // directement dans le modèle User avec les champs subscriptionStatus et subscriptionTier
        await updateSubscriptionInDatabase(subscription, userId);
        break;
      }
      
      // Échec de paiement
      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        const subscriptionId = (invoice as any)?.subscription as string | undefined;
        
        if (subscriptionId) {
          // Récupérer l'abonnement
          const subscription = await stripe.subscriptions.retrieve(subscriptionId);
          
          // Récupérer le customer
          const customer = await stripe.customers.retrieve(subscription.customer as string);
          
          // Vérifier que le customer n'est pas supprimé et a des metadata
          const userId = typeof customer !== 'string' && !('deleted' in customer) ? (customer as Stripe.Customer).metadata?.userId : undefined;
          
          if (userId) {
            // Mettre à jour le statut de l'abonnement via la fonction updateSubscriptionInDatabase
            // qui se chargera de mettre à jour directement les champs stripe dans le modèle User
            await updateSubscriptionInDatabase(subscription, userId);
          }
        }
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Erreur lors du traitement du webhook:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}

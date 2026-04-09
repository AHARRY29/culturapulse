/**
 * Middlewares de sécurité pour les APIs Worldwide Cultural Heritage
 */

import { NextRequest, NextResponse } from 'next/server';
import { rateLimitService, createRateLimitMiddleware } from '@/lib/services/rate-limit-service';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

/**
 * Middleware de sécurité général
 */
export async function securityMiddleware(
  req: NextRequest,
  options: {
    rateLimitType?: keyof typeof import('@/lib/services/rate-limit-service').rateLimiters;
    requireAuth?: boolean;
    allowedMethods?: string[];
    checkSuspiciousActivity?: boolean;
  } = {}
) {
  const {
    rateLimitType = 'general',
    requireAuth = false,
    allowedMethods = ['GET', 'POST', 'PUT', 'DELETE'],
    checkSuspiciousActivity = true
  } = options;

  // Vérification des méthodes HTTP autorisées
  if (!allowedMethods.includes(req.method)) {
    return NextResponse.json(
      { error: 'Méthode non autorisée' },
      { status: 405 }
    );
  }

  // Obtenir l'identifiant pour le rate limiting
  const ip = req.headers.get('x-forwarded-for') || 
             req.headers.get('x-real-ip') || 
             'anonymous';
  
  let userId: string | undefined;
  
  // Vérification d'authentification si requise
  if (requireAuth) {
    try {
      const session = await getServerSession(authOptions);
      if (!session?.user?.id) {
        return NextResponse.json(
          { error: 'Authentification requise' },
          { status: 401 }
        );
      }
      userId = session.user.id;
    } catch (error) {
      return NextResponse.json(
        { error: 'Erreur d\'authentification' },
        { status: 401 }
      );
    }
  }

  // Vérifier si l'IP ou l'utilisateur est blacklisté
  const identifier = userId || ip;
  if (await rateLimitService.isBlacklisted(identifier)) {
    return NextResponse.json(
      { error: 'Accès temporairement bloqué' },
      { status: 429 }
    );
  }

  // Rate limiting
  const rateLimitCheck = createRateLimitMiddleware(rateLimitType);
  const rateLimit = await rateLimitCheck(req, identifier);
  
  if (!rateLimit.success) {
    // Incrémenter le compteur de requêtes bloquées
    await rateLimitService.incrementCounter('stats:blocked_requests');
    
    return NextResponse.json(
      { 
        error: 'Limite de taux dépassée',
        limit: rateLimit.limit,
        remaining: rateLimit.remaining,
        reset: rateLimit.reset
      },
      { 
        status: 429,
        headers: {
          'X-RateLimit-Limit': rateLimit.limit.toString(),
          'X-RateLimit-Remaining': rateLimit.remaining.toString(),
          'X-RateLimit-Reset': rateLimit.reset.getTime().toString(),
        }
      }
    );
  }

  // Détecter l'activité suspecte
  if (checkSuspiciousActivity && userId) {
    const suspicious = await rateLimitService.detectSuspiciousActivity(
      userId, 
      `${req.method} ${req.url}`
    );
    
    if (suspicious) {
      return NextResponse.json(
        { error: 'Activité suspecte détectée. Compte temporairement suspendu.' },
        { status: 429 }
      );
    }
  }

  // Incrémenter le compteur de requêtes totales
  await rateLimitService.incrementCounter('stats:total_requests');

  return null; // Pas d'erreur, continuer
}

/**
 * Middleware spécialisé pour les APIs d'authentification
 */
export async function authSecurityMiddleware(req: NextRequest) {
  return securityMiddleware(req, {
    rateLimitType: 'auth',
    requireAuth: false,
    allowedMethods: ['POST'],
    checkSuspiciousActivity: true
  });
}

/**
 * Middleware pour les APIs de contenu
 */
export async function contentSecurityMiddleware(req: NextRequest) {
  return securityMiddleware(req, {
    rateLimitType: 'content',
    requireAuth: true,
    allowedMethods: ['POST', 'PUT', 'DELETE'],
    checkSuspiciousActivity: true
  });
}

/**
 * Middleware pour les APIs de recherche
 */
export async function searchSecurityMiddleware(req: NextRequest) {
  return securityMiddleware(req, {
    rateLimitType: 'search',
    requireAuth: false,
    allowedMethods: ['GET', 'POST'],
    checkSuspiciousActivity: false
  });
}

/**
 * Middleware pour les uploads
 */
export async function uploadSecurityMiddleware(req: NextRequest) {
  return securityMiddleware(req, {
    rateLimitType: 'upload',
    requireAuth: true,
    allowedMethods: ['POST'],
    checkSuspiciousActivity: true
  });
}

/**
 * Middleware pour les APIs IA
 */
export async function aiSecurityMiddleware(req: NextRequest) {
  return securityMiddleware(req, {
    rateLimitType: 'ai',
    requireAuth: true,
    allowedMethods: ['POST'],
    checkSuspiciousActivity: true
  });
}

/**
 * Middleware pour les interactions sociales
 */
export async function socialSecurityMiddleware(req: NextRequest) {
  return securityMiddleware(req, {
    rateLimitType: 'social',
    requireAuth: true,
    allowedMethods: ['POST', 'PUT', 'DELETE'],
    checkSuspiciousActivity: true
  });
}

/**
 * Helper pour valider les entrées JSON
 */
export function validateJsonInput(data: any, requiredFields: string[]): string | null {
  if (!data || typeof data !== 'object') {
    return 'Données JSON invalides';
  }

  for (const field of requiredFields) {
    if (!(field in data) || data[field] === null || data[field] === undefined) {
      return `Champ requis manquant: ${field}`;
    }
  }

  return null;
}

/**
 * Helper pour nettoyer les entrées utilisateur
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') return '';
  
  return input
    .trim()
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove scripts
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .slice(0, 5000); // Limit length
}

/**
 * Helper pour valider les IDs
 */
export function validateId(id: string): boolean {
  return /^[a-zA-Z0-9\-_]{1,50}$/.test(id);
}

/**
 * Helper pour valider les emails
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Wrapper pour appliquer la sécurité à une API route
 */
export function withSecurity(
  handler: (req: NextRequest, context?: any) => Promise<NextResponse>,
  securityOptions?: Parameters<typeof securityMiddleware>[1]
) {
  return async (req: NextRequest, context?: any): Promise<NextResponse> => {
    // Appliquer le middleware de sécurité
    const securityResult = await securityMiddleware(req, securityOptions);
    
    if (securityResult) {
      return securityResult; // Retourner l'erreur de sécurité
    }

    try {
      return await handler(req, context);
    } catch (error) {
      console.error('API Error:', error);
      return NextResponse.json(
        { error: 'Erreur serveur interne' },
        { status: 500 }
      );
    }
  };
}

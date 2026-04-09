/**
 * Service de rate limiting et sécurité API pour Worldwide Cultural Heritage
 * Protection contre les abus et attaques DDoS
 */

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Configuration Redis pour rate limiting (sécurisée)
const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
const hasUpstash = !!redisUrl && !!redisToken;

const redis = hasUpstash
  ? new Redis({
      url: redisUrl as string,
      token: redisToken as string,
    })
  : null as unknown as Redis;

// Différents limiters pour différents types d'opérations
const permissiveLimiter = {
  limit: async (_id: string) => ({
    success: true,
    limit: 0,
    remaining: 0,
    reset: new Date(),
    pending: undefined as unknown as Promise<unknown>,
  })
};

export const rateLimiters = {
  // Limite générale - 100 requêtes par minute
  general: hasUpstash ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(100, "1 m"),
    analytics: true,
  }) : permissiveLimiter,

  // Authentification - 10 tentatives par 15 minutes
  auth: hasUpstash ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, "15 m"),
    analytics: true,
  }) : permissiveLimiter,

  // Création de contenu - 20 posts par heure
  content: hasUpstash ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, "1 h"),
    analytics: true,
  }) : permissiveLimiter,

  // Recherche - 50 requêtes par minute
  search: hasUpstash ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(50, "1 m"),
    analytics: true,
  }) : permissiveLimiter,

  // Upload de fichiers - 5 uploads par 10 minutes
  upload: hasUpstash ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "10 m"),
    analytics: true,
  }) : permissiveLimiter,

  // API IA - 30 requêtes par heure
  ai: hasUpstash ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(30, "1 h"),
    analytics: true,
  }) : permissiveLimiter,

  // Likes/Comments - 200 actions par heure
  social: hasUpstash ? new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(200, "1 h"),
    analytics: true,
  }) : permissiveLimiter,
};

interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: Date;
  pending?: Promise<unknown>;
}

/**
 * Service principal de rate limiting
 */
class RateLimitService {
  /**
   * Vérifie la limite pour un type d'opération donné
   */
  async checkLimit(
    type: keyof typeof rateLimiters,
    identifier: string
  ): Promise<RateLimitResult> {
    try {
      const ratelimit = rateLimiters[type];
      const { success, limit, remaining, reset, pending } = await ratelimit.limit(identifier);

      return {
        success,
        limit,
        remaining,
        reset: new Date(reset),
        pending,
      };
    } catch (error) {
      console.error(`Rate limit check failed for ${type}:`, error);
      // En cas d'erreur Redis, permettre la requête mais logger
      return {
        success: true,
        limit: 0,
        remaining: 0,
        reset: new Date(),
      };
    }
  }

  /**
   * Vérifie multiple limites en parallèle
   */
  async checkMultipleLimits(
    checks: Array<{ type: keyof typeof rateLimiters; identifier: string }>
  ): Promise<{ [key: string]: RateLimitResult }> {
    const results = await Promise.all(
      checks.map(async ({ type, identifier }) => ({
        key: `${type}_${identifier}`,
        result: await this.checkLimit(type, identifier),
      }))
    );

    return results.reduce((acc, { key, result }) => {
      acc[key] = result;
      return acc;
    }, {} as { [key: string]: RateLimitResult });
  }

  /**
   * Incrémente un compteur personnalisé
   */
  async incrementCounter(key: string, windowSize: string = "1 h"): Promise<number> {
    try {
      const count = await redis.incr(key);
      if (count === 1) {
        // Premier increment, définir l'expiration
        const ttl = this.parseWindowSize(windowSize);
        await redis.expire(key, ttl);
      }
      return count;
    } catch (error) {
      console.error('Counter increment failed:', error);
      return 0;
    }
  }

  /**
   * Obtient la valeur d'un compteur
   */
  async getCounter(key: string): Promise<number> {
    try {
      const count = await redis.get(key);
      return count ? parseInt(count as string, 10) : 0;
    } catch (error) {
      console.error('Counter get failed:', error);
      return 0;
    }
  }

  /**
   * Blacklist temporaire d'une IP/utilisateur
   */
  async blacklistIdentifier(identifier: string, duration: string = "1 h"): Promise<void> {
    try {
      const key = `blacklist:${identifier}`;
      const ttl = this.parseWindowSize(duration);
      await redis.setex(key, ttl, "blocked");
    } catch (error) {
      console.error('Blacklist failed:', error);
    }
  }

  /**
   * Vérifie si un identifiant est blacklisté
   */
  async isBlacklisted(identifier: string): Promise<boolean> {
    try {
      const key = `blacklist:${identifier}`;
      const result = await redis.get(key);
      return result === "blocked";
    } catch (error) {
      console.error('Blacklist check failed:', error);
      return false;
    }
  }

  /**
   * Détecte les comportements suspects
   */
  async detectSuspiciousActivity(userId: string, action: string): Promise<boolean> {
    try {
      // Compteurs pour différents types d'actions suspectes
      const counters = {
        rapid_requests: await this.incrementCounter(`suspicious:${userId}:rapid`, "1 m"),
        failed_auth: await this.incrementCounter(`suspicious:${userId}:auth_fail`, "15 m"),
        content_spam: await this.incrementCounter(`suspicious:${userId}:content_spam`, "1 h"),
      };

      // Seuils de détection
      const thresholds = {
        rapid_requests: 30,  // 30 requêtes par minute
        failed_auth: 5,      // 5 échecs d'auth en 15 min
        content_spam: 15,    // 15 contenus en 1 heure
      };

      // Vérifier si un seuil est dépassé
      for (const [type, count] of Object.entries(counters)) {
        if (count > thresholds[type as keyof typeof thresholds]) {
          // Blacklister automatiquement
          await this.blacklistIdentifier(userId, "2 h");
          
          // Logger l'activité suspecte
          console.warn(`Suspicious activity detected for user ${userId}: ${type} = ${count}`);
          
          return true;
        }
      }

      return false;
    } catch (error) {
      console.error('Suspicious activity detection failed:', error);
      return false;
    }
  }

  /**
   * Parse une durée en secondes
   */
  private parseWindowSize(windowSize: string): number {
    const match = windowSize.match(/^(\d+)\s*(s|m|h|d)$/);
    if (!match) return 3600; // Default 1 hour

    const [, value, unit] = match;
    const multipliers = { s: 1, m: 60, h: 3600, d: 86400 };
    
    return parseInt(value, 10) * multipliers[unit as keyof typeof multipliers];
  }

  /**
   * Génère des statistiques de rate limiting
   */
  async getStatistics(): Promise<{
    totalRequests: number;
    blockedRequests: number;
    blacklistedUsers: number;
    topLimitedEndpoints: Array<{ endpoint: string; requests: number }>;
  }> {
    try {
      // Implémentation basique - en production, utiliser des métriques plus sophistiquées
      const stats = {
        totalRequests: await this.getCounter("stats:total_requests"),
        blockedRequests: await this.getCounter("stats:blocked_requests"),
        blacklistedUsers: 0, // Compter les entrées blacklist actives
        topLimitedEndpoints: [], // Top endpoints avec le plus de rate limits
      };

      return stats;
    } catch (error) {
      console.error('Statistics generation failed:', error);
      return {
        totalRequests: 0,
        blockedRequests: 0,
        blacklistedUsers: 0,
        topLimitedEndpoints: [],
      };
    }
  }
}

export const rateLimitService = new RateLimitService();

/**
 * Middleware helper pour Next.js API routes
 */
export function createRateLimitMiddleware(
  type: keyof typeof rateLimiters,
  getIdentifier: (req: Request) => string = (req) => 
    req.headers.get('x-forwarded-for') || 
    req.headers.get('x-real-ip') || 
    'anonymous'
) {
  return async (req: Request, identifier?: string): Promise<RateLimitResult> => {
    const id = identifier || getIdentifier(req);
    return await rateLimitService.checkLimit(type, id);
  };
}

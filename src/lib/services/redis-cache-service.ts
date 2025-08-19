/**
 * Service Redis pour le cache intelligent de CulturaPulse
 * Gère la mise en cache des données fréquemment utilisées
 */

import Redis from 'ioredis';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

interface CacheStats {
  hits: number;
  misses: number;
  sets: number;
  deletes: number;
  hitRate: number;
}

class RedisCacheService {
  private redis: Redis | null = null;
  private stats: CacheStats = {
    hits: 0,
    misses: 0,
    sets: 0,
    deletes: 0,
    hitRate: 0
  };

  constructor() {
    this.initializeRedis();
  }

  private async initializeRedis(): Promise<void> {
    try {
      // Configuration Redis avec fallback
      const redisUrl = process.env.REDIS_URL || process.env.UPSTASH_REDIS_REST_URL;
      
      if (redisUrl) {
        this.redis = new Redis(redisUrl, {
          retryDelayOnFailover: 100,
          enableReadyCheck: false,
          maxRetriesPerRequest: 3,
          lazyConnect: true
        });

        this.redis.on('connect', () => {
          console.log('✅ Redis connecté');
        });

        this.redis.on('error', (error) => {
          console.error('❌ Erreur Redis:', error);
          this.redis = null; // Désactiver Redis en cas d'erreur
        });
      } else {
        console.log('⚠️  Redis non configuré - cache en mémoire utilisé');
      }
    } catch (error) {
      console.error('❌ Impossible d\'initialiser Redis:', error);
    }
  }

  /**
   * Récupère une valeur du cache
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      if (!this.redis) {
        this.stats.misses++;
        return null;
      }

      const cached = await this.redis.get(this.getKey(key));
      
      if (!cached) {
        this.stats.misses++;
        return null;
      }

      const entry: CacheEntry<T> = JSON.parse(cached);
      
      // Vérifier l'expiration
      if (Date.now() > entry.timestamp + entry.ttl * 1000) {
        await this.delete(key);
        this.stats.misses++;
        return null;
      }

      this.stats.hits++;
      this.updateHitRate();
      return entry.data;

    } catch (error) {
      console.error('Erreur cache get:', error);
      this.stats.misses++;
      return null;
    }
  }

  /**
   * Stocke une valeur dans le cache
   */
  async set<T>(key: string, value: T, ttlSeconds: number = 3600): Promise<boolean> {
    try {
      if (!this.redis) {
        return false;
      }

      const entry: CacheEntry<T> = {
        data: value,
        timestamp: Date.now(),
        ttl: ttlSeconds
      };

      await this.redis.setex(
        this.getKey(key),
        ttlSeconds,
        JSON.stringify(entry)
      );

      this.stats.sets++;
      return true;

    } catch (error) {
      console.error('Erreur cache set:', error);
      return false;
    }
  }

  /**
   * Supprime une clé du cache
   */
  async delete(key: string): Promise<boolean> {
    try {
      if (!this.redis) {
        return false;
      }

      const result = await this.redis.del(this.getKey(key));
      
      if (result > 0) {
        this.stats.deletes++;
      }
      
      return result > 0;

    } catch (error) {
      console.error('Erreur cache delete:', error);
      return false;
    }
  }

  /**
   * Cache avec fonction de récupération automatique
   */
  async getOrSet<T>(
    key: string,
    fetchFunction: () => Promise<T>,
    ttlSeconds: number = 3600
  ): Promise<T | null> {
    try {
      // Essayer de récupérer depuis le cache
      const cached = await this.get<T>(key);
      if (cached !== null) {
        return cached;
      }

      // Récupérer les données fraîches
      const freshData = await fetchFunction();
      
      // Mettre en cache
      await this.set(key, freshData, ttlSeconds);
      
      return freshData;

    } catch (error) {
      console.error('Erreur getOrSet:', error);
      return null;
    }
  }

  /**
   * Cache spécialisé pour les playlists
   */
  async cachePlaylist(userId: string, promptHash: string, playlist: any): Promise<void> {
    const key = `playlist:${userId}:${promptHash}`;
    await this.set(key, playlist, 24 * 60 * 60); // 24h
  }

  /**
   * Cache spécialisé pour les looks
   */
  async cacheLook(userId: string, promptHash: string, look: any): Promise<void> {
    const key = `look:${userId}:${promptHash}`;
    await this.set(key, look, 24 * 60 * 60); // 24h
  }

  /**
   * Cache des recommandations utilisateur
   */
  async cacheUserRecommendations(userId: string, recommendations: any): Promise<void> {
    const key = `recommendations:${userId}`;
    await this.set(key, recommendations, 60 * 60); // 1h
  }

  /**
   * Cache du feed social
   */
  async cacheSocialFeed(userId: string, feedData: any): Promise<void> {
    const key = `social_feed:${userId}`;
    await this.set(key, feedData, 15 * 60); // 15min
  }

  /**
   * Cache des tendances globales
   */
  async cacheTrends(category: string, trends: any): Promise<void> {
    const key = `trends:${category}`;
    await this.set(key, trends, 30 * 60); // 30min
  }

  /**
   * Invalide tous les caches d'un utilisateur
   */
  async invalidateUserCache(userId: string): Promise<void> {
    try {
      if (!this.redis) return;

      const patterns = [
        `playlist:${userId}:*`,
        `look:${userId}:*`,
        `recommendations:${userId}`,
        `social_feed:${userId}`
      ];

      for (const pattern of patterns) {
        const keys = await this.redis.keys(this.getKey(pattern));
        if (keys.length > 0) {
          await this.redis.del(...keys);
        }
      }
    } catch (error) {
      console.error('Erreur invalidation cache:', error);
    }
  }

  /**
   * Statistiques du cache
   */
  getStats(): CacheStats {
    return { ...this.stats };
  }

  /**
   * Réinitialise les statistiques
   */
  resetStats(): void {
    this.stats = {
      hits: 0,
      misses: 0,
      sets: 0,
      deletes: 0,
      hitRate: 0
    };
  }

  /**
   * Vérifie la santé de Redis
   */
  async healthCheck(): Promise<{
    connected: boolean;
    latency?: number;
    memory?: string;
    stats: CacheStats;
  }> {
    try {
      if (!this.redis) {
        return {
          connected: false,
          stats: this.getStats()
        };
      }

      const start = Date.now();
      await this.redis.ping();
      const latency = Date.now() - start;

      const info = await this.redis.info('memory');
      const memoryMatch = info.match(/used_memory_human:(.+)/);
      const memory = memoryMatch ? memoryMatch[1].trim() : 'unknown';

      return {
        connected: true,
        latency,
        memory,
        stats: this.getStats()
      };

    } catch (error) {
      return {
        connected: false,
        stats: this.getStats()
      };
    }
  }

  /**
   * Nettoie les clés expirées (maintenance)
   */
  async cleanup(): Promise<number> {
    try {
      if (!this.redis) return 0;

      const pattern = this.getKey('*');
      const keys = await this.redis.keys(pattern);
      let cleaned = 0;

      for (const key of keys) {
        const ttl = await this.redis.ttl(key);
        if (ttl === -1) { // Pas d'expiration définie
          await this.redis.expire(key, 24 * 60 * 60); // Défaut 24h
        } else if (ttl === -2) { // Clé expirée
          await this.redis.del(key);
          cleaned++;
        }
      }

      console.log(`🧹 Nettoyage Redis: ${cleaned} clés supprimées`);
      return cleaned;

    } catch (error) {
      console.error('Erreur nettoyage Redis:', error);
      return 0;
    }
  }

  // Méthodes privées

  private getKey(key: string): string {
    return `culturapulse:${key}`;
  }

  private updateHitRate(): void {
    const total = this.stats.hits + this.stats.misses;
    this.stats.hitRate = total > 0 ? this.stats.hits / total : 0;
  }

  /**
   * Ferme la connexion Redis
   */
  async disconnect(): Promise<void> {
    if (this.redis) {
      await this.redis.quit();
      this.redis = null;
    }
  }
}

// Instance singleton
export const redisCacheService = new RedisCacheService();

// Nettoyage automatique toutes les heures
if (typeof window === 'undefined') { // Côté serveur seulement
  setInterval(() => {
    redisCacheService.cleanup();
  }, 60 * 60 * 1000);
}

export default redisCacheService;

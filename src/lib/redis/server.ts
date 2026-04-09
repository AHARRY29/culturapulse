// @ts-nocheck
// Redis côté serveur uniquement
let redis: any = null;
let redisCache: any = null;

// Cache mémoire de fallback
const memoryCache = new Map<string, { value: any; expires: number }>();

// Initialisation Redis côté serveur
const initRedis = () => {
  if (redis) return redis;
  
  try {
    const Redis = require('ioredis');
    
    const redisConfig = {
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      password: process.env.REDIS_PASSWORD,
      retryDelayOnFailover: 100,
      maxRetriesPerRequest: 3,
      lazyConnect: true,
      keyPrefix: 'culturapulse:'
    };

    redis = new Redis(redisConfig);
    redisCache = new Redis({
      ...redisConfig,
      keyPrefix: 'culturapulse:cache:'
    });

    console.log('✅ Redis connecté');
    return redis;
  } catch (error) {
    console.warn('⚠️ Redis non disponible, utilisation du cache mémoire');
    return null;
  }
};

// Cache manager avec fallback mémoire
export class CacheManager {
  private static instance: CacheManager;
  private redis: any = null;

  constructor() {
    if (typeof window === 'undefined') {
      this.redis = initRedis();
    }
  }

  static getInstance(): CacheManager {
    if (!CacheManager.instance) {
      CacheManager.instance = new CacheManager();
    }
    return CacheManager.instance;
  }

  async get(key: string): Promise<any> {
    try {
      if (this.redis) {
        const value = await this.redis.get(key);
        return value ? JSON.parse(value) : null;
      } else {
        // Fallback mémoire
        const cached = memoryCache.get(key);
        if (cached && cached.expires > Date.now()) {
          return cached.value;
        }
        memoryCache.delete(key);
        return null;
      }
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  async set(key: string, value: any, ttl: number = 3600): Promise<void> {
    try {
      if (this.redis) {
        await this.redis.setex(key, ttl, JSON.stringify(value));
      } else {
        // Fallback mémoire
        memoryCache.set(key, {
          value,
          expires: Date.now() + (ttl * 1000)
        });
      }
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  async del(key: string): Promise<void> {
    try {
      if (this.redis) {
        await this.redis.del(key);
      } else {
        memoryCache.delete(key);
      }
    } catch (error) {
      console.error('Cache del error:', error);
    }
  }

  async ping(): Promise<string> {
    try {
      if (this.redis) {
        return await this.redis.ping();
      }
      return 'PONG (memory)';
    } catch (error) {
      return 'ERROR';
    }
  }

  async flushAll(): Promise<void> {
    try {
      if (this.redis) {
        await this.redis.flushall();
      } else {
        memoryCache.clear();
      }
    } catch (error) {
      console.error('Cache flush error:', error);
    }
  }
}

// Instance globale
export const cache = CacheManager.getInstance();

// Export pour compatibilité
export const redis = cache;

export default cache;

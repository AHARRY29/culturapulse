// Cache simple en mémoire pour éviter les problèmes Redis côté client
const memoryCache = new Map<string, { value: any; expires: number }>();

export class SimpleCache {
  async get(key: string): Promise<any> {
    const cached = memoryCache.get(key);
    if (cached && cached.expires > Date.now()) {
      return cached.value;
    }
    memoryCache.delete(key);
    return null;
  }

  async set(key: string, value: any, ttl: number = 3600): Promise<void> {
    memoryCache.set(key, {
      value,
      expires: Date.now() + (ttl * 1000)
    });
  }

  async del(key: string): Promise<void> {
    memoryCache.delete(key);
  }

  async delete(key: string): Promise<void> {
    memoryCache.delete(key);
  }

  async ping(): Promise<string> {
    return 'PONG';
  }

  async flushAll(): Promise<void> {
    memoryCache.clear();
  }

  // Méthodes compatibles Redis
  async hset(key: string, data: any): Promise<void> {
    await this.set(key, data);
  }

  async hget(key: string): Promise<any> {
    return await this.get(key);
  }

  async hincrby(key: string, field: string, increment: number = 1): Promise<void> {
    const data = await this.get(key) || {};
    data[field] = (data[field] || 0) + increment;
    await this.set(key, data);
  }

  async expire(key: string, ttl: number): Promise<void> {
    const cached = memoryCache.get(key);
    if (cached) {
      cached.expires = Date.now() + (ttl * 1000);
    }
  }

  async zadd(key: string, score: number, member: string): Promise<void> {
    const data = await this.get(key) || [];
    data.push({ score, member, timestamp: Date.now() });
    data.sort((a: any, b: any) => b.score - a.score);
    await this.set(key, data);
  }

  async zrange(key: string, start: number, stop: number): Promise<any[]> {
    const data = await this.get(key) || [];
    return data.slice(start, stop + 1);
  }
}

// Instance globale
export const cache = new SimpleCache();
export const redis = cache; // Alias pour compatibilité

export default cache;

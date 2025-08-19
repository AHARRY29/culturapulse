// Remplacement simple de Redis pour éviter les erreurs de build
import { cache } from '@/lib/cache/simple-cache';

// Interface compatible Redis
interface SimpleRedis {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  setex(key: string, seconds: number, value: string): Promise<void>;
  del(...keys: string[]): Promise<number>;
  keys(pattern: string): Promise<string[]>;
  hget(key: string, field: string): Promise<string | null>;
  hset(key: string, field: string, value: string): Promise<number>;
  hincrby(key: string, field: string, increment: number): Promise<number>;
  expire(key: string, seconds: number): Promise<boolean>;
  lpush(key: string, value: string): Promise<number>;
  lrange(key: string, start: number, stop: number): Promise<string[]>;
  hgetall(key: string): Promise<Record<string, string>>;
}

class SimpleRedisClient implements SimpleRedis {
  async get(key: string): Promise<string | null> {
    return await cache.get(key);
  }

  async set(key: string, value: string): Promise<void> {
    await cache.set(key, value);
  }

  async setex(key: string, seconds: number, value: string): Promise<void> {
    await cache.set(key, value, seconds);
  }

  async del(...keys: string[]): Promise<number> {
    let deleted = 0;
    for (const key of keys) {
      const existed = await cache.get(key);
      if (existed) {
        await cache.delete(key);
        deleted++;
      }
    }
    return deleted;
  }

  async keys(pattern: string): Promise<string[]> {
    // Pour le cache simple, on retourne un tableau vide
    // car on ne peut pas facilement implémenter la recherche par pattern
    return [];
  }

  async hget(key: string, field: string): Promise<string | null> {
    const data = await cache.get(key);
    if (data) {
      try {
        const parsed = JSON.parse(data);
        return parsed[field] || null;
      } catch {
        return null;
      }
    }
    return null;
  }

  async hset(key: string, field: string, value: string): Promise<number> {
    const existing = await cache.get(key);
    let data: any = {};
    
    if (existing) {
      try {
        data = JSON.parse(existing);
      } catch {
        data = {};
      }
    }
    
    const isNew = !data.hasOwnProperty(field);
    data[field] = value;
    await cache.set(key, JSON.stringify(data));
    
    return isNew ? 1 : 0;
  }

  async hincrby(key: string, field: string, increment: number): Promise<number> {
    const existing = await cache.get(key);
    let data: any = {};
    
    if (existing) {
      try {
        data = JSON.parse(existing);
      } catch {
        data = {};
      }
    }
    
    const currentValue = parseInt(data[field] || '0', 10);
    const newValue = currentValue + increment;
    data[field] = newValue.toString();
    
    await cache.set(key, JSON.stringify(data));
    return newValue;
  }

  async expire(key: string, seconds: number): Promise<boolean> {
    const value = await cache.get(key);
    if (value) {
      await cache.set(key, value, seconds);
      return true;
    }
    return false;
  }

  async lpush(key: string, value: string): Promise<number> {
    const existing = await cache.get(key);
    let arr: string[] = [];
    if (existing) {
      if (typeof existing === 'string') {
        try {
          const parsed = JSON.parse(existing);
          if (Array.isArray(parsed)) arr = parsed as string[];
        } catch {
          arr = [];
        }
      } else if (Array.isArray(existing)) {
        arr = existing as string[];
      }
    }
    arr.unshift(value);
    await cache.set(key, JSON.stringify(arr));
    return arr.length;
  }

  async lrange(key: string, start: number, stop: number): Promise<string[]> {
    const existing = await cache.get(key);
    let arr: string[] = [];
    if (existing) {
      if (typeof existing === 'string') {
        try {
          const parsed = JSON.parse(existing);
          if (Array.isArray(parsed)) arr = parsed as string[];
        } catch {
          arr = [];
        }
      } else if (Array.isArray(existing)) {
        arr = existing as string[];
      }
    }
    const end = stop < 0 ? arr.length - 1 : stop;
    return arr.slice(start, end + 1);
  }

  async hgetall(key: string): Promise<Record<string, string>> {
    const existing = await cache.get(key);
    let data: any = {};
    if (existing) {
      if (typeof existing === 'string') {
        try {
          data = JSON.parse(existing);
        } catch {
          data = {};
        }
      } else if (typeof existing === 'object' && existing !== null) {
        data = existing;
      }
    }
    const result: Record<string, string> = {};
    for (const [k, v] of Object.entries(data)) {
      result[k] = typeof v === 'string' ? v : String(v);
    }
    return result;
  }
}

export const redis = new SimpleRedisClient();

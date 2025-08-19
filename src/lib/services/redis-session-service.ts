/**
 * Service Redis pour la gestion des sessions CulturaPulse
 * Intégration avec NextAuth pour sessions distribuées
 */

import Redis from 'ioredis';
import { redisCacheService } from './redis-cache-service';

interface SessionData {
  userId: string;
  email: string;
  name?: string;
  image?: string;
  lastActivity: Date;
  metadata: {
    userAgent?: string;
    ip?: string;
    device?: string;
    location?: string;
  };
}

interface ActiveSession {
  sessionToken: string;
  userId: string;
  expires: Date;
  lastActivity: Date;
  device?: string;
}

class RedisSessionService {
  private redis: Redis | null = null;
  private readonly SESSION_PREFIX = 'session:';
  private readonly USER_SESSIONS_PREFIX = 'user_sessions:';
  private readonly ACTIVE_USERS_PREFIX = 'active_users';
  
  constructor() {
    this.initializeRedis();
  }

  private async initializeRedis(): Promise<void> {
    try {
      const redisUrl = process.env.REDIS_URL || process.env.UPSTASH_REDIS_REST_URL;
      
      if (redisUrl) {
        this.redis = new Redis(redisUrl, {
          retryDelayOnFailover: 100,
          enableReadyCheck: false,
          maxRetriesPerRequest: 3,
          lazyConnect: true
        });

        this.redis.on('connect', () => {
          console.log('✅ Redis Sessions connecté');
        });

        this.redis.on('error', (error) => {
          console.error('❌ Erreur Redis Sessions:', error);
        });
      }
    } catch (error) {
      console.error('❌ Impossible d\'initialiser Redis Sessions:', error);
    }
  }

  /**
   * Crée une nouvelle session
   */
  async createSession(
    sessionToken: string, 
    userId: string, 
    expires: Date,
    metadata?: any
  ): Promise<boolean> {
    try {
      if (!this.redis) return false;

      const sessionData: SessionData = {
        userId,
        email: metadata?.email || '',
        name: metadata?.name,
        image: metadata?.image,
        lastActivity: new Date(),
        metadata: {
          userAgent: metadata?.userAgent,
          ip: metadata?.ip,
          device: metadata?.device,
          location: metadata?.location
        }
      };

      const sessionKey = this.getSessionKey(sessionToken);
      const userSessionsKey = this.getUserSessionsKey(userId);
      
      // Stocker la session avec expiration
      const ttl = Math.floor((expires.getTime() - Date.now()) / 1000);
      await this.redis.setex(sessionKey, ttl, JSON.stringify(sessionData));
      
      // Ajouter à la liste des sessions utilisateur
      await this.redis.sadd(userSessionsKey, sessionToken);
      await this.redis.expire(userSessionsKey, ttl);
      
      // Marquer utilisateur comme actif
      await this.redis.sadd(this.ACTIVE_USERS_PREFIX, userId);
      
      console.log(`✅ Session créée: ${userId}`);
      return true;

    } catch (error) {
      console.error('Erreur création session:', error);
      return false;
    }
  }

  /**
   * Récupère une session
   */
  async getSession(sessionToken: string): Promise<SessionData | null> {
    try {
      if (!this.redis) return null;

      const sessionKey = this.getSessionKey(sessionToken);
      const sessionString = await this.redis.get(sessionKey);
      
      if (!sessionString) return null;

      const sessionData: SessionData = JSON.parse(sessionString);
      
      // Mettre à jour la dernière activité
      sessionData.lastActivity = new Date();
      await this.redis.setex(sessionKey, 24 * 60 * 60, JSON.stringify(sessionData)); // 24h
      
      return sessionData;

    } catch (error) {
      console.error('Erreur récupération session:', error);
      return null;
    }
  }

  /**
   * Met à jour une session
   */
  async updateSession(
    sessionToken: string, 
    updates: Partial<SessionData>
  ): Promise<boolean> {
    try {
      if (!this.redis) return false;

      const currentSession = await this.getSession(sessionToken);
      if (!currentSession) return false;

      const updatedSession = {
        ...currentSession,
        ...updates,
        lastActivity: new Date()
      };

      const sessionKey = this.getSessionKey(sessionToken);
      await this.redis.setex(sessionKey, 24 * 60 * 60, JSON.stringify(updatedSession));
      
      return true;

    } catch (error) {
      console.error('Erreur mise à jour session:', error);
      return false;
    }
  }

  /**
   * Supprime une session
   */
  async deleteSession(sessionToken: string): Promise<boolean> {
    try {
      if (!this.redis) return false;

      const sessionData = await this.getSession(sessionToken);
      if (!sessionData) return false;

      const sessionKey = this.getSessionKey(sessionToken);
      const userSessionsKey = this.getUserSessionsKey(sessionData.userId);
      
      // Supprimer la session
      await this.redis.del(sessionKey);
      
      // Retirer de la liste des sessions utilisateur
      await this.redis.srem(userSessionsKey, sessionToken);
      
      // Vérifier s'il reste des sessions pour cet utilisateur
      const remainingSessions = await this.redis.scard(userSessionsKey);
      if (remainingSessions === 0) {
        await this.redis.srem(this.ACTIVE_USERS_PREFIX, sessionData.userId);
      }

      console.log(`✅ Session supprimée: ${sessionData.userId}`);
      return true;

    } catch (error) {
      console.error('Erreur suppression session:', error);
      return false;
    }
  }

  /**
   * Récupère toutes les sessions d'un utilisateur
   */
  async getUserSessions(userId: string): Promise<ActiveSession[]> {
    try {
      if (!this.redis) return [];

      const userSessionsKey = this.getUserSessionsKey(userId);
      const sessionTokens = await this.redis.smembers(userSessionsKey);
      
      const sessions: ActiveSession[] = [];
      
      for (const token of sessionTokens) {
        const sessionData = await this.getSession(token);
        if (sessionData) {
          sessions.push({
            sessionToken: token,
            userId: sessionData.userId,
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // Estimation
            lastActivity: sessionData.lastActivity,
            device: sessionData.metadata.device
          });
        }
      }

      return sessions.sort((a, b) => 
        b.lastActivity.getTime() - a.lastActivity.getTime()
      );

    } catch (error) {
      console.error('Erreur récupération sessions utilisateur:', error);
      return [];
    }
  }

  /**
   * Supprime toutes les sessions d'un utilisateur (déconnexion complète)
   */
  async deleteAllUserSessions(userId: string): Promise<number> {
    try {
      if (!this.redis) return 0;

      const userSessionsKey = this.getUserSessionsKey(userId);
      const sessionTokens = await this.redis.smembers(userSessionsKey);
      
      let deleted = 0;
      for (const token of sessionTokens) {
        if (await this.deleteSession(token)) {
          deleted++;
        }
      }

      // Nettoyer la liste des sessions utilisateur
      await this.redis.del(userSessionsKey);
      await this.redis.srem(this.ACTIVE_USERS_PREFIX, userId);

      console.log(`✅ ${deleted} sessions supprimées pour l'utilisateur ${userId}`);
      return deleted;

    } catch (error) {
      console.error('Erreur suppression sessions utilisateur:', error);
      return 0;
    }
  }

  /**
   * Récupère les utilisateurs actifs
   */
  async getActiveUsers(): Promise<string[]> {
    try {
      if (!this.redis) return [];
      return await this.redis.smembers(this.ACTIVE_USERS_PREFIX);
    } catch (error) {
      console.error('Erreur récupération utilisateurs actifs:', error);
      return [];
    }
  }

  /**
   * Compte les utilisateurs actifs
   */
  async getActiveUsersCount(): Promise<number> {
    try {
      if (!this.redis) return 0;
      return await this.redis.scard(this.ACTIVE_USERS_PREFIX);
    } catch (error) {
      console.error('Erreur comptage utilisateurs actifs:', error);
      return 0;
    }
  }

  /**
   * Nettoie les sessions expirées
   */
  async cleanupExpiredSessions(): Promise<number> {
    try {
      if (!this.redis) return 0;

      const pattern = this.getSessionKey('*');
      const keys = await this.redis.keys(pattern);
      let cleaned = 0;

      for (const key of keys) {
        const ttl = await this.redis.ttl(key);
        if (ttl === -2) { // Clé expirée
          const sessionToken = key.replace(this.SESSION_PREFIX, '');
          await this.deleteSession(sessionToken);
          cleaned++;
        }
      }

      console.log(`🧹 Nettoyage sessions: ${cleaned} sessions expirées supprimées`);
      return cleaned;

    } catch (error) {
      console.error('Erreur nettoyage sessions:', error);
      return 0;
    }
  }

  /**
   * Statistiques des sessions
   */
  async getSessionStats(): Promise<{
    totalSessions: number;
    activeUsers: number;
    avgSessionsPerUser: number;
    topDevices: Array<{ device: string; count: number }>;
  }> {
    try {
      if (!this.redis) return {
        totalSessions: 0,
        activeUsers: 0,
        avgSessionsPerUser: 0,
        topDevices: []
      };

      const activeUsers = await this.getActiveUsersCount();
      const sessionKeys = await this.redis.keys(this.getSessionKey('*'));
      const totalSessions = sessionKeys.length;
      
      const devices: { [key: string]: number } = {};
      
      // Analyser les appareils (échantillon)
      const sampleSize = Math.min(sessionKeys.length, 100);
      for (let i = 0; i < sampleSize; i++) {
        const sessionString = await this.redis.get(sessionKeys[i]);
        if (sessionString) {
          const session: SessionData = JSON.parse(sessionString);
          const device = session.metadata.device || 'unknown';
          devices[device] = (devices[device] || 0) + 1;
        }
      }

      const topDevices = Object.entries(devices)
        .map(([device, count]) => ({ device, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      return {
        totalSessions,
        activeUsers,
        avgSessionsPerUser: activeUsers > 0 ? totalSessions / activeUsers : 0,
        topDevices
      };

    } catch (error) {
      console.error('Erreur statistiques sessions:', error);
      return {
        totalSessions: 0,
        activeUsers: 0,
        avgSessionsPerUser: 0,
        topDevices: []
      };
    }
  }

  /**
   * Vérifie la santé du service de sessions
   */
  async healthCheck(): Promise<{
    connected: boolean;
    activeUsers: number;
    totalSessions: number;
  }> {
    try {
      if (!this.redis) {
        return { connected: false, activeUsers: 0, totalSessions: 0 };
      }

      await this.redis.ping();
      const stats = await this.getSessionStats();

      return {
        connected: true,
        activeUsers: stats.activeUsers,
        totalSessions: stats.totalSessions
      };

    } catch (error) {
      return { connected: false, activeUsers: 0, totalSessions: 0 };
    }
  }

  // Méthodes privées

  private getSessionKey(sessionToken: string): string {
    return `${this.SESSION_PREFIX}${sessionToken}`;
  }

  private getUserSessionsKey(userId: string): string {
    return `${this.USER_SESSIONS_PREFIX}${userId}`;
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
export const redisSessionService = new RedisSessionService();

// Nettoyage automatique toutes les 30 minutes
if (typeof window === 'undefined') {
  setInterval(() => {
    redisSessionService.cleanupExpiredSessions();
  }, 30 * 60 * 1000);
}

export default redisSessionService;

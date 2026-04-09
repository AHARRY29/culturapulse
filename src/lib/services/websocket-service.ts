/**
 * Service WebSocket pour notifications temps réel Worldwide Cultural Heritage
 * Gère les connexions et diffuse les événements en temps réel
 */

interface NotificationEvent {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'trend' | 'system';
  userId: string;
  targetUserId?: string;
  data: {
    title: string;
    message: string;
    avatar?: string;
    link?: string;
    timestamp: Date;
    priority: 'low' | 'medium' | 'high';
  };
}

interface ConnectedUser {
  userId: string;
  socketId: string;
  lastActivity: Date;
  preferences: {
    enableNotifications: boolean;
    soundEnabled: boolean;
    types: string[];
  };
}

class WebSocketService {
  private connections: Map<string, ConnectedUser> = new Map();
  private userSockets: Map<string, Set<string>> = new Map(); // userId -> Set of socketIds

  /**
   * Enregistre une nouvelle connexion utilisateur
   */
  addConnection(socketId: string, userId: string, preferences?: any): void {
    const user: ConnectedUser = {
      userId,
      socketId,
      lastActivity: new Date(),
      preferences: {
        enableNotifications: preferences?.enableNotifications ?? true,
        soundEnabled: preferences?.soundEnabled ?? true,
        types: preferences?.types ?? ['like', 'comment', 'follow', 'mention']
      }
    };

    this.connections.set(socketId, user);

    // Ajouter à la map user -> sockets
    if (!this.userSockets.has(userId)) {
      this.userSockets.set(userId, new Set());
    }
    this.userSockets.get(userId)!.add(socketId);

    console.log(`✅ Connexion WebSocket: ${userId} (${socketId})`);
  }

  /**
   * Supprime une connexion utilisateur
   */
  removeConnection(socketId: string): void {
    const user = this.connections.get(socketId);
    if (user) {
      const userSocketSet = this.userSockets.get(user.userId);
      if (userSocketSet) {
        userSocketSet.delete(socketId);
        if (userSocketSet.size === 0) {
          this.userSockets.delete(user.userId);
        }
      }
      this.connections.delete(socketId);
      console.log(`❌ Déconnexion WebSocket: ${user.userId} (${socketId})`);
    }
  }

  /**
   * Envoie une notification à un utilisateur spécifique
   */
  sendToUser(userId: string, event: NotificationEvent): boolean {
    const socketIds = this.userSockets.get(userId);
    if (!socketIds || socketIds.size === 0) {
      return false; // Utilisateur pas connecté
    }

    let sent = false;
    for (const socketId of socketIds) {
      const user = this.connections.get(socketId);
      if (user && this.shouldSendNotification(user, event)) {
        // Envoyer via WebSocket (implémentation dépendante du serveur)
        this.emitToSocket(socketId, 'notification', event);
        sent = true;
      }
    }

    return sent;
  }

  /**
   * Diffuse une notification à tous les utilisateurs connectés
   */
  broadcast(event: NotificationEvent, excludeUserId?: string): number {
    let sentCount = 0;
    
    for (const [socketId, user] of this.connections) {
      if (excludeUserId && user.userId === excludeUserId) {
        continue;
      }
      
      if (this.shouldSendNotification(user, event)) {
        this.emitToSocket(socketId, 'notification', event);
        sentCount++;
      }
    }

    return sentCount;
  }

  /**
   * Envoie une notification de tendance globale
   */
  sendTrendNotification(trend: {
    type: 'music' | 'fashion' | 'topic';
    name: string;
    description: string;
    link?: string;
  }): void {
    const event: NotificationEvent = {
      id: `trend_${Date.now()}`,
      type: 'trend',
      userId: 'system',
      data: {
        title: `🔥 Tendance: ${trend.name}`,
        message: trend.description,
        link: trend.link,
        timestamp: new Date(),
        priority: 'medium'
      }
    };

    this.broadcast(event);
  }

  /**
   * Envoie une notification système
   */
  sendSystemNotification(title: string, message: string, targetUserId?: string): void {
    const event: NotificationEvent = {
      id: `system_${Date.now()}`,
      type: 'system',
      userId: 'system',
      targetUserId,
      data: {
        title,
        message,
        timestamp: new Date(),
        priority: 'high'
      }
    };

    if (targetUserId) {
      this.sendToUser(targetUserId, event);
    } else {
      this.broadcast(event);
    }
  }

  /**
   * Crée une notification de like
   */
  async sendLikeNotification(fromUserId: string, toUserId: string, contentType: string, contentId: string): Promise<void> {
    // TODO: Récupérer infos utilisateur depuis base de données
    const fromUser = await this.getUserInfo(fromUserId);
    
    const event: NotificationEvent = {
      id: `like_${contentId}_${Date.now()}`,
      type: 'like',
      userId: fromUserId,
      targetUserId: toUserId,
      data: {
        title: '❤️ Nouveau like',
        message: `${fromUser?.name || 'Quelqu\'un'} a aimé votre ${contentType}`,
        avatar: fromUser?.avatar,
        link: `/content/${contentId}`,
        timestamp: new Date(),
        priority: 'low'
      }
    };

    this.sendToUser(toUserId, event);
  }

  /**
   * Crée une notification de commentaire
   */
  async sendCommentNotification(fromUserId: string, toUserId: string, contentId: string, comment: string): Promise<void> {
    const fromUser = await this.getUserInfo(fromUserId);
    
    const event: NotificationEvent = {
      id: `comment_${contentId}_${Date.now()}`,
      type: 'comment',
      userId: fromUserId,
      targetUserId: toUserId,
      data: {
        title: '💬 Nouveau commentaire',
        message: `${fromUser?.name || 'Quelqu\'un'} a commenté: "${comment.substring(0, 50)}${comment.length > 50 ? '...' : ''}"`,
        avatar: fromUser?.avatar,
        link: `/content/${contentId}#comments`,
        timestamp: new Date(),
        priority: 'medium'
      }
    };

    this.sendToUser(toUserId, event);
  }

  /**
   * Crée une notification de follow
   */
  async sendFollowNotification(fromUserId: string, toUserId: string): Promise<void> {
    const fromUser = await this.getUserInfo(fromUserId);
    
    const event: NotificationEvent = {
      id: `follow_${fromUserId}_${Date.now()}`,
      type: 'follow',
      userId: fromUserId,
      targetUserId: toUserId,
      data: {
        title: '👤 Nouveau follower',
        message: `${fromUser?.name || 'Quelqu\'un'} vous suit maintenant`,
        avatar: fromUser?.avatar,
        link: `/profile/${fromUserId}`,
        timestamp: new Date(),
        priority: 'medium'
      }
    };

    this.sendToUser(toUserId, event);
  }

  /**
   * Met à jour les préférences de notification d'un utilisateur
   */
  updateUserPreferences(userId: string, preferences: Partial<ConnectedUser['preferences']>): void {
    const socketIds = this.userSockets.get(userId);
    if (socketIds) {
      for (const socketId of socketIds) {
        const user = this.connections.get(socketId);
        if (user) {
          user.preferences = { ...user.preferences, ...preferences };
        }
      }
    }
  }

  /**
   * Obtient les statistiques de connexion
   */
  getConnectionStats(): {
    totalConnections: number;
    uniqueUsers: number;
    activeUsers: number;
  } {
    const now = new Date();
    const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
    
    let activeUsers = 0;
    for (const user of this.connections.values()) {
      if (user.lastActivity > fiveMinutesAgo) {
        activeUsers++;
      }
    }

    return {
      totalConnections: this.connections.size,
      uniqueUsers: this.userSockets.size,
      activeUsers
    };
  }

  /**
   * Nettoie les connexions inactives
   */
  cleanupInactiveConnections(): void {
    const now = new Date();
    const thirtyMinutesAgo = new Date(now.getTime() - 30 * 60 * 1000);
    
    const toRemove: string[] = [];
    for (const [socketId, user] of this.connections) {
      if (user.lastActivity < thirtyMinutesAgo) {
        toRemove.push(socketId);
      }
    }

    for (const socketId of toRemove) {
      this.removeConnection(socketId);
    }

    if (toRemove.length > 0) {
      console.log(`🧹 Nettoyage: ${toRemove.length} connexions inactives supprimées`);
    }
  }

  /**
   * Met à jour l'activité d'un utilisateur
   */
  updateActivity(socketId: string): void {
    const user = this.connections.get(socketId);
    if (user) {
      user.lastActivity = new Date();
    }
  }

  // Méthodes privées

  /**
   * Vérifie si une notification doit être envoyée à un utilisateur
   */
  private shouldSendNotification(user: ConnectedUser, event: NotificationEvent): boolean {
    if (!user.preferences.enableNotifications) {
      return false;
    }

    if (!user.preferences.types.includes(event.type)) {
      return false;
    }

    // Ne pas envoyer de notification à soi-même (sauf système)
    if (event.userId === user.userId && event.type !== 'system') {
      return false;
    }

    return true;
  }

  /**
   * Envoie un événement à un socket spécifique
   * À implémenter selon le serveur WebSocket utilisé
   */
  private emitToSocket(socketId: string, eventName: string, data: any): void {
    // Placeholder - implémentation dépendante du serveur
    console.log(`📡 Envoi à ${socketId}: ${eventName}`, data);
    
    // Exemple avec Socket.IO:
    // this.io.to(socketId).emit(eventName, data);
  }

  /**
   * Récupère les informations d'un utilisateur
   */
  private async getUserInfo(userId: string): Promise<{ name: string; avatar?: string } | null> {
    try {
      // TODO: Implémenter avec vraie base de données
      return {
        name: `User${userId.substring(0, 6)}`,
        avatar: `/avatars/${userId}.jpg`
      };
    } catch (error) {
      console.error('Erreur récupération user info:', error);
      return null;
    }
  }
}

// Instance singleton
export const webSocketService = new WebSocketService();

// Nettoyage automatique toutes les 10 minutes
if (typeof window === 'undefined') { // Côté serveur seulement
  setInterval(() => {
    webSocketService.cleanupInactiveConnections();
  }, 10 * 60 * 1000);
}

export type { NotificationEvent, ConnectedUser };

'use client';

import React from 'react';
import { useSession } from 'next-auth/react';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'trend' | 'system';
  title: string;
  message: string;
  avatar?: string;
  link?: string;
  timestamp: Date;
  priority: 'low' | 'medium' | 'high';
  read: boolean;
}

interface NotificationPreferences {
  enabled: boolean;
  sound: boolean;
  types: string[];
}

export function useNotifications() {
  const { data: session } = useSession();
  const [notifications, setNotifications] = React.useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = React.useState(0);
  const [preferences, setPreferences] = React.useState<NotificationPreferences>({
    enabled: true,
    sound: true,
    types: ['like', 'comment', 'follow', 'mention']
  });
  const [isConnected, setIsConnected] = React.useState(false);
  const wsRef = React.useRef<WebSocket | null>(null);

  // Connexion WebSocket
  React.useEffect(() => {
    if (!session?.user?.id) return;

    const connectWebSocket = () => {
      try {
        // Utiliser WebSocket natif pour la simplicité
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${protocol}//${window.location.host}/api/websocket`;
        
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          setIsConnected(true);
          console.log('✅ WebSocket connecté');
          
          // Envoyer les préférences d'authentification
          ws.send(JSON.stringify({
            type: 'auth',
            userId: session.user.id,
            preferences
          }));
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            
            if (data.type === 'notification') {
              const notification: Notification = {
                ...data.data,
                timestamp: new Date(data.data.timestamp),
                read: false
              };
              
              addNotification(notification);
              
              // Son de notification si activé
              if (preferences.sound && preferences.enabled) {
                playNotificationSound();
              }
            }
          } catch (error) {
            console.error('Erreur parsing message WebSocket:', error);
          }
        };

        ws.onclose = () => {
          setIsConnected(false);
          console.log('❌ WebSocket déconnecté');
          
          // Tentative de reconnexion après 3 secondes
          setTimeout(connectWebSocket, 3000);
        };

        ws.onerror = (error) => {
          console.error('Erreur WebSocket:', error);
        };

      } catch (error) {
        console.error('Erreur connexion WebSocket:', error);
        setTimeout(connectWebSocket, 5000);
      }
    };

    connectWebSocket();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [session?.user?.id, preferences]);

  // Charger les notifications existantes
  React.useEffect(() => {
    if (session?.user?.id) {
      loadNotifications();
    }
  }, [session?.user?.id]);

  const loadNotifications = async () => {
    try {
      const response = await fetch('/api/notifications');
      if (response.ok) {
        const data = await response.json();
        setNotifications(data.notifications || []);
        setUnreadCount(data.unreadCount || 0);
      }
    } catch (error) {
      console.error('Erreur chargement notifications:', error);
    }
  };

  const addNotification = (notification: Notification) => {
    setNotifications(prev => [notification, ...prev.slice(0, 49)]); // Garder max 50
    setUnreadCount(prev => prev + 1);

    // Notification navigateur si permission accordée
    if (preferences.enabled && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: notification.avatar || '/icons/icon-192x192.png',
        badge: '/icons/icon-192x192.png'
      });
    }
  };

  const markAsRead = async (notificationId: string) => {
    try {
      await fetch(`/api/notifications/${notificationId}/read`, { method: 'POST' });
      
      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
      );
      
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Erreur marquage lecture:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await fetch('/api/notifications/read-all', { method: 'POST' });
      
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Erreur marquage tout lu:', error);
    }
  };

  const deleteNotification = async (notificationId: string) => {
    try {
      await fetch(`/api/notifications/${notificationId}`, { method: 'DELETE' });
      
      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      
      const notification = notifications.find(n => n.id === notificationId);
      if (notification && !notification.read) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error('Erreur suppression notification:', error);
    }
  };

  const updatePreferences = async (newPreferences: Partial<NotificationPreferences>) => {
    try {
      const updatedPrefs = { ...preferences, ...newPreferences };
      
      await fetch('/api/notifications/preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPrefs)
      });
      
      setPreferences(updatedPrefs);
      
      // Mettre à jour la connexion WebSocket
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({
          type: 'updatePreferences',
          preferences: updatedPrefs
        }));
      }
    } catch (error) {
      console.error('Erreur mise à jour préférences:', error);
    }
  };

  const requestPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }
    return Notification.permission === 'granted';
  };

  const playNotificationSound = () => {
    try {
      // Créer un son de notification simple
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
      console.log('Son de notification non supporté');
    }
  };

  return {
    notifications,
    unreadCount,
    preferences,
    isConnected,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    updatePreferences,
    requestPermission,
    loadNotifications
  };
}

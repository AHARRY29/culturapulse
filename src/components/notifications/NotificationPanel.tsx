'use client';

import React from 'react';
import { Bell, X, Check, Settings, Volume2, VolumeX } from 'lucide-react';
import { useNotifications } from '@/hooks/useNotifications';
import { formatDistance } from 'date-fns';
import { fr } from 'date-fns/locale';

const NotificationPanel: React.FC = () => {
  const {
    notifications,
    unreadCount,
    preferences,
    isConnected,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    updatePreferences,
    requestPermission
  } = useNotifications();

  const [isOpen, setIsOpen] = React.useState(false);
  const [showSettings, setShowSettings] = React.useState(false);

  const togglePanel = () => setIsOpen(!isOpen);

  const handleNotificationClick = async (notification: any) => {
    if (!notification.read) {
      await markAsRead(notification.id);
    }
    
    if (notification.link) {
      window.location.href = notification.link;
    }
    
    setIsOpen(false);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like': return '❤️';
      case 'comment': return '💬';
      case 'follow': return '👤';
      case 'mention': return '@';
      case 'trend': return '🔥';
      case 'system': return '🔔';
      default: return '📢';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-blue-500';
      default: return 'border-l-gray-500';
    }
  };

  return (
    <div className="relative">
      {/* Bouton Notification */}
      <button
        onClick={togglePanel}
        className="relative p-2 text-gray-300 hover:text-white transition-colors"
        aria-label="Notifications"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full min-w-5 h-5 flex items-center justify-center">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
        
        {/* Indicateur de connexion */}
        <div className={`absolute bottom-0 right-0 w-2 h-2 rounded-full ${
          isConnected ? 'bg-green-500' : 'bg-red-500'
        }`} />
      </button>

      {/* Panel de notifications */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-96 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl z-50 max-h-96 overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-gray-700 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <h3 className="text-white font-semibold">Notifications</h3>
              {unreadCount > 0 && (
                <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs text-purple-400 hover:text-purple-300"
                >
                  Tout lire
                </button>
              )}
              
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-1 text-gray-400 hover:text-white"
              >
                <Settings className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Paramètres */}
          {showSettings && (
            <div className="p-4 bg-gray-700 border-b border-gray-600">
              <h4 className="text-white text-sm font-medium mb-3">Préférences</h4>
              
              <div className="space-y-2">
                <label className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm">Notifications</span>
                  <button
                    onClick={() => updatePreferences({ enabled: !preferences.enabled })}
                    className={`w-10 h-5 rounded-full transition-colors ${
                      preferences.enabled ? 'bg-purple-500' : 'bg-gray-600'
                    }`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      preferences.enabled ? 'translate-x-5' : 'translate-x-1'
                    }`} />
                  </button>
                </label>
                
                <label className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm flex items-center">
                    {preferences.sound ? <Volume2 className="w-4 h-4 mr-1" /> : <VolumeX className="w-4 h-4 mr-1" />}
                    Son
                  </span>
                  <button
                    onClick={() => updatePreferences({ sound: !preferences.sound })}
                    className={`w-10 h-5 rounded-full transition-colors ${
                      preferences.sound ? 'bg-purple-500' : 'bg-gray-600'
                    }`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      preferences.sound ? 'translate-x-5' : 'translate-x-1'
                    }`} />
                  </button>
                </label>
                
                <button
                  onClick={requestPermission}
                  className="w-full text-sm text-purple-400 hover:text-purple-300 text-left"
                >
                  Autoriser notifications navigateur
                </button>
              </div>
            </div>
          )}

          {/* Liste des notifications */}
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Aucune notification</p>
                <p className="text-sm mt-1">Vous êtes à jour ! 🎉</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-700">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-gray-700 cursor-pointer transition-colors border-l-4 ${
                      getPriorityColor(notification.priority)
                    } ${!notification.read ? 'bg-gray-750' : ''}`}
                    onClick={() => handleNotificationClick(notification)}
                  >
                    <div className="flex items-start space-x-3">
                      {/* Avatar ou icône */}
                      {notification.avatar ? (
                        <img
                          src={notification.avatar}
                          alt=""
                          className="w-8 h-8 rounded-full"
                        />
                      ) : (
                        <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-sm">
                          {getNotificationIcon(notification.type)}
                        </div>
                      )}
                      
                      {/* Contenu */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className={`text-sm font-medium ${
                              notification.read ? 'text-gray-300' : 'text-white'
                            }`}>
                              {notification.title}
                            </p>
                            <p className={`text-sm mt-1 ${
                              notification.read ? 'text-gray-400' : 'text-gray-200'
                            }`}>
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-500 mt-2">
                              {formatDistance(new Date(notification.timestamp), new Date(), {
                                addSuffix: true,
                                locale: fr
                              })}
                            </p>
                          </div>
                          
                          {/* Actions */}
                          <div className="flex items-center space-x-1 ml-2">
                            {!notification.read && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  markAsRead(notification.id);
                                }}
                                className="p-1 text-gray-400 hover:text-green-400"
                                title="Marquer comme lu"
                              >
                                <Check className="w-3 h-3" />
                              </button>
                            )}
                            
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteNotification(notification.id);
                              }}
                              className="p-1 text-gray-400 hover:text-red-400"
                              title="Supprimer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Statut de connexion */}
          <div className="p-2 bg-gray-750 text-center border-t border-gray-700">
            <p className={`text-xs ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
              {isConnected ? '🟢 Temps réel actif' : '🔴 Reconnexion...'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;

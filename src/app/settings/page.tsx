'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Settings, User, Bell, Shield, Palette, Globe, Database, Key, Save, ArrowLeft, Toggle, Moon, Sun, Volume2, Lock, Eye, Trash2, Download, Upload, RefreshCw } from 'lucide-react';

interface SettingsSection {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  description: string;
}

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile');
  const [settings, setSettings] = useState({
    // Profile settings
    name: 'Marie Dubois',
    email: 'marie@culturapulse.com',
    bio: 'Passionnée de musique électronique et de streetwear',
    location: 'Paris, France',
    website: 'marie-dubois.com',
    
    // Privacy settings
    profileVisibility: 'public',
    showEmail: false,
    showLocation: true,
    allowMessages: true,
    allowFollows: true,
    
    // Notification settings
    emailNotifications: true,
    pushNotifications: true,
    socialNotifications: true,
    musicNotifications: true,
    eventNotifications: true,
    
    // Appearance settings
    theme: 'dark',
    language: 'fr',
    autoPlay: true,
    highQualityAudio: true,
    
    // AI settings
    aiRecommendations: true,
    personalizedContent: true,
    shareUsageData: false,
    
    // Account settings
    twoFactorAuth: false,
    loginAlerts: true
  });

  const sections: SettingsSection[] = [
    { id: 'profile', title: 'Profil', icon: User, description: 'Informations personnelles et profil public' },
    { id: 'privacy', title: 'Confidentialité', icon: Shield, description: 'Contrôlez qui peut voir vos informations' },
    { id: 'notifications', title: 'Notifications', icon: Bell, description: 'Gérez vos alertes et notifications' },
    { id: 'appearance', title: 'Apparence', icon: Palette, description: 'Thème, langue et préférences visuelles' },
    { id: 'ai', title: 'IA & Données', icon: Database, description: 'Paramètres d\'intelligence artificielle' },
    { id: 'security', title: 'Sécurité', icon: Lock, description: 'Sécurité du compte et authentification' },
    { id: 'export', title: 'Données', icon: Download, description: 'Exporter ou supprimer vos données' }
  ];

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const saveSettings = () => {
    // Here you would save to backend
    console.log('Saving settings:', settings);
  };

  const renderToggle = (key: string, enabled: boolean) => (
    <button
      onClick={() => handleSettingChange(key, !enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-pink-500' : 'bg-gray-600'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-4">Informations du profil</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Nom d'utilisateur</label>
            <input
              type="text"
              value={settings.name}
              onChange={(e) => handleSettingChange('name', e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => handleSettingChange('email', e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea
              rows={3}
              value={settings.bio}
              onChange={(e) => handleSettingChange('bio', e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Localisation</label>
              <input
                type="text"
                value={settings.location}
                onChange={(e) => handleSettingChange('location', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Site web</label>
              <input
                type="url"
                value={settings.website}
                onChange={(e) => handleSettingChange('website', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-4">Visibilité du profil</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Profil public</div>
              <div className="text-sm text-gray-400">Tout le monde peut voir votre profil</div>
            </div>
            {renderToggle('profileVisibility', settings.profileVisibility === 'public')}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Afficher l'email</div>
              <div className="text-sm text-gray-400">Permettre aux autres de voir votre email</div>
            </div>
            {renderToggle('showEmail', settings.showEmail)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Afficher la localisation</div>
              <div className="text-sm text-gray-400">Montrer votre ville/pays</div>
            </div>
            {renderToggle('showLocation', settings.showLocation)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Autoriser les messages</div>
              <div className="text-sm text-gray-400">Recevoir des messages privés</div>
            </div>
            {renderToggle('allowMessages', settings.allowMessages)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Autoriser les abonnements</div>
              <div className="text-sm text-gray-400">Permettre aux autres de vous suivre</div>
            </div>
            {renderToggle('allowFollows', settings.allowFollows)}
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-4">Types de notifications</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Notifications email</div>
              <div className="text-sm text-gray-400">Recevoir des emails de CulturaPulse</div>
            </div>
            {renderToggle('emailNotifications', settings.emailNotifications)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Notifications push</div>
              <div className="text-sm text-gray-400">Alertes sur votre appareil</div>
            </div>
            {renderToggle('pushNotifications', settings.pushNotifications)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Activité sociale</div>
              <div className="text-sm text-gray-400">Likes, commentaires, nouveaux abonnés</div>
            </div>
            {renderToggle('socialNotifications', settings.socialNotifications)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Nouvelles musiques</div>
              <div className="text-sm text-gray-400">Recommandations et sorties d'artistes</div>
            </div>
            {renderToggle('musicNotifications', settings.musicNotifications)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Événements</div>
              <div className="text-sm text-gray-400">Nouveaux événements dans votre région</div>
            </div>
            {renderToggle('eventNotifications', settings.eventNotifications)}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-4">Thème et langue</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Thème</label>
            <div className="grid grid-cols-3 gap-3">
              {['light', 'dark', 'auto'].map((theme) => (
                <button
                  key={theme}
                  onClick={() => handleSettingChange('theme', theme)}
                  className={`p-4 rounded-xl border transition-all ${
                    settings.theme === theme
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 border-transparent text-white'
                      : 'bg-white/5 border-white/20 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-center mb-2">
                    {theme === 'light' && <Sun className="w-6 h-6" />}
                    {theme === 'dark' && <Moon className="w-6 h-6" />}
                    {theme === 'auto' && <RefreshCw className="w-6 h-6" />}
                  </div>
                  <div className="text-sm capitalize">{theme === 'auto' ? 'Automatique' : theme === 'light' ? 'Clair' : 'Sombre'}</div>
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Langue</label>
            <select
              value={settings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Lecture automatique</div>
              <div className="text-sm text-gray-400">Démarrer la musique automatiquement</div>
            </div>
            {renderToggle('autoPlay', settings.autoPlay)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Audio haute qualité</div>
              <div className="text-sm text-gray-400">Streaming en qualité maximale</div>
            </div>
            {renderToggle('highQualityAudio', settings.highQualityAudio)}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAISettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-4">Intelligence Artificielle</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Recommandations IA</div>
              <div className="text-sm text-gray-400">Suggestions personnalisées de musique et mode</div>
            </div>
            {renderToggle('aiRecommendations', settings.aiRecommendations)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Contenu personnalisé</div>
              <div className="text-sm text-gray-400">Adapter le contenu selon vos préférences</div>
            </div>
            {renderToggle('personalizedContent', settings.personalizedContent)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Partage des données d'usage</div>
              <div className="text-sm text-gray-400">Aider à améliorer nos algorithmes</div>
            </div>
            {renderToggle('shareUsageData', settings.shareUsageData)}
          </div>
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-6 border border-blue-500/20">
        <div className="flex items-start space-x-3">
          <Database className="w-6 h-6 text-blue-400 mt-1" />
          <div>
            <h4 className="font-bold mb-2">Données utilisées par l'IA</h4>
            <p className="text-sm text-gray-400 mb-4">L'IA utilise vos écoutes, likes, et interactions pour améliorer les recommandations.</p>
            <div className="flex space-x-3">
              <button className="text-sm bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full hover:bg-blue-500/30 transition-colors">
                Voir les données
              </button>
              <button className="text-sm bg-white/10 text-gray-300 px-3 py-1 rounded-full hover:bg-white/20 transition-colors">
                Réinitialiser l'IA
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-4">Sécurité du compte</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Authentification à deux facteurs</div>
              <div className="text-sm text-gray-400">Sécurité renforcée pour votre compte</div>
            </div>
            {renderToggle('twoFactorAuth', settings.twoFactorAuth)}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <div className="font-medium">Alertes de connexion</div>
              <div className="text-sm text-gray-400">Recevoir un email lors de nouvelles connexions</div>
            </div>
            {renderToggle('loginAlerts', settings.loginAlerts)}
          </div>
          
          <div className="space-y-3">
            <button className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 hover:from-yellow-500/30 hover:to-orange-500/30 rounded-xl transition-all">
              <Key className="w-5 h-5 text-yellow-400" />
              <span>Changer le mot de passe</span>
            </button>
            
            <button className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30 rounded-xl transition-all">
              <Eye className="w-5 h-5 text-green-400" />
              <span>Voir les sessions actives</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDataSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-4">Gestion des données</h3>
        <div className="space-y-4">
          <button className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 hover:from-blue-500/30 hover:to-indigo-500/30 rounded-xl transition-all">
            <Download className="w-5 h-5 text-blue-400" />
            <div className="text-left">
              <div className="font-medium">Télécharger mes données</div>
              <div className="text-sm text-gray-400">Exporter toutes vos données personnelles</div>
            </div>
          </button>
          
          <button className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30 rounded-xl transition-all">
            <Upload className="w-5 h-5 text-green-400" />
            <div className="text-left">
              <div className="font-medium">Importer des données</div>
              <div className="text-sm text-gray-400">Transférer depuis d'autres plateformes</div>
            </div>
          </button>
          
          <button className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-red-500/20 to-pink-500/20 hover:from-red-500/30 hover:to-pink-500/30 rounded-xl transition-all">
            <Trash2 className="w-5 h-5 text-red-400" />
            <div className="text-left">
              <div className="font-medium">Supprimer le compte</div>
              <div className="text-sm text-gray-400">Suppression définitive de toutes vos données</div>
            </div>
          </button>
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-red-500/10 to-pink-500/10 rounded-xl p-6 border border-red-500/20">
        <div className="flex items-start space-x-3">
          <Shield className="w-6 h-6 text-red-400 mt-1" />
          <div>
            <h4 className="font-bold mb-2">Zone de danger</h4>
            <p className="text-sm text-gray-400 mb-4">Ces actions sont irréversibles. Assurez-vous de comprendre les conséquences.</p>
            <button className="text-sm bg-red-500/20 text-red-400 px-3 py-1 rounded-full hover:bg-red-500/30 transition-colors">
              Accéder aux options dangereuses
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'profile': return renderProfileSettings();
      case 'privacy': return renderPrivacySettings();
      case 'notifications': return renderNotificationSettings();
      case 'appearance': return renderAppearanceSettings();
      case 'ai': return renderAISettings();
      case 'security': return renderSecuritySettings();
      case 'export': return renderDataSettings();
      default: return renderProfileSettings();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                🎭 CulturaPulse
              </Link>
              <div className="hidden md:block text-gray-400">→</div>
              <h1 className="text-xl font-semibold">⚙️ Paramètres</h1>
            </div>
            
            <button 
              onClick={saveSettings}
              className="flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-4 py-2 rounded-full transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Sauvegarder</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Settings Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <h2 className="text-lg font-bold mb-6">Catégories</h2>
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center space-x-3 p-3 rounded-xl text-left transition-all ${
                        activeSection === section.id
                          ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                          : 'hover:bg-white/10 text-gray-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <div>
                        <div className="font-medium">{section.title}</div>
                        <div className="text-xs opacity-70">{section.description}</div>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-3">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// @ts-nocheck
'use client';

import React from 'react';
import { Download, X, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { usePWA } from '@/hooks/usePWA';
import { useAudioFeedback } from '@/components/ui/AudioFeedback';

export default function PWAInstallPrompt() {
  const { 
    isInstallable, 
    isOffline, 
    installPWA, 
    showUpdateAvailable, 
    updatePWA 
  } = usePWA();
  const { playSound } = useAudioFeedback();
  const [showPrompt, setShowPrompt] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    if (isInstallable && !dismissed) {
      // Délai avant d'afficher le prompt pour ne pas être intrusif
      const timer = setTimeout(() => setShowPrompt(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [isInstallable, dismissed]);

  const handleInstall = async () => {
    playSound('success');
    await installPWA();
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    playSound('click');
    setShowPrompt(false);
    setDismissed(true);
    // Se souvenir du dismiss pour cette session
    sessionStorage.setItem('pwa-prompt-dismissed', 'true');
  };

  const handleUpdate = () => {
    playSound('refresh');
    updatePWA();
  };

  // Status de connectivité
  const ConnectivityStatus = () => (
    <div className={`fixed top-4 right-4 z-40 px-3 py-2 rounded-full text-sm font-medium transition-all ${
      isOffline 
        ? 'bg-red-500/90 text-white' 
        : 'bg-green-500/90 text-white'
    }`}>
      {isOffline ? (
        <div className="flex items-center space-x-2">
          <WifiOff className="w-4 h-4" />
          <span>Mode hors ligne</span>
        </div>
      ) : (
        <div className="flex items-center space-x-2">
          <Wifi className="w-4 h-4" />
          <span>En ligne</span>
        </div>
      )}
    </div>
  );

  // Prompt de mise à jour
  const UpdatePrompt = () => (
    showUpdateAvailable && (
      <div className="fixed bottom-20 left-4 right-4 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-4 shadow-2xl animate-slide-up">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-white font-semibold">Mise à jour disponible</h3>
            <p className="text-indigo-100 text-sm">Une nouvelle version de Worldwide Cultural Heritage est prête</p>
          </div>
          <button
            onClick={handleUpdate}
            className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>
    )
  );

  // Prompt d'installation
  const InstallPrompt = () => (
    showPrompt && (
      <div className="fixed bottom-4 left-4 right-4 z-50 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 shadow-2xl animate-slide-up">
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 text-white/80 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="pr-8">
          <div className="flex items-start space-x-4">
            <div className="bg-white/20 p-3 rounded-xl">
              <Download className="w-6 h-6 text-white" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-white font-bold text-lg mb-1">
                Installer Worldwide Cultural Heritage
              </h3>
              <p className="text-purple-100 text-sm mb-4">
                Accès rapide, notifications push et utilisation hors ligne
              </p>
              
              <div className="flex space-x-3">
                <button
                  onClick={handleInstall}
                  className="bg-white text-purple-600 font-semibold px-4 py-2 rounded-lg hover:bg-purple-50 transition-colors"
                >
                  Installer
                </button>
                <button
                  onClick={handleDismiss}
                  className="bg-white/20 text-white font-medium px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
                >
                  Plus tard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );

  return (
    <>
      <ConnectivityStatus />
      <UpdatePrompt />
      <InstallPrompt />
    </>
  );
}

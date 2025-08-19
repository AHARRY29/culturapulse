'use client';

import React from 'react';
import Link from 'next/link';
import { RefreshCw, Calendar, TrendingUp, Music, Palette, Heart, Zap, MessageCircle, Sparkles, Headphones, Shirt } from 'lucide-react';
import PlaylistCard from '@/components/PlaylistCard';
import LookCard from '@/components/LookCard';
import { PlaylistLoader, LookLoader, SparkleLoader } from '@/components/ui/LoadingAnimations';
import OptimizedSocialFeedClient from '@/components/social/OptimizedSocialFeedClient';
import AudioFeedback, { useAudioFeedback } from '@/components/ui/AudioFeedback';
import type { Playlist, Look, ClothingItem } from '@/types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

// Clé pour le cache local
const CACHE_KEY = 'urban-pulse-recommendations';
// Durée de vie du cache : 24h
const CACHE_TTL = 1000 * 60 * 60 * 24;

export default function DashboardClient() {
  // État pour stocker les données des recommandations
  const [playlist, setPlaylist] = React.useState<Playlist | null>(null);
  const [look, setLook] = React.useState<Look | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [currentDate] = React.useState(new Date());
  const { playSound } = useAudioFeedback();

  // Effet pour charger les données au chargement du composant
  React.useEffect(() => {
    fetchRecommendations();
  }, []);

  // Fonction pour récupérer les données depuis l'API ou le cache
  const fetchRecommendations = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Vérifier d'abord si nous avons des données en cache
      const cachedData = localStorage.getItem(CACHE_KEY);
      if (cachedData) {
        const parsedCache = JSON.parse(cachedData);
        // Vérifier si le cache est encore valide
        if (Date.now() - parsedCache.timestamp < CACHE_TTL) {
          setPlaylist(parsedCache.playlist);
          setLook(parsedCache.look);
          setIsLoading(false);
          return;
        }
      }

      // Si pas de cache ou expiré, récupérer depuis l'API
      const [playlistResponse, lookResponse] = await Promise.all([
        fetch('/api/recommendations/playlist'),
        fetch('/api/recommendations/look')
      ]);

      // Vérifier les erreurs HTTP
      if (!playlistResponse.ok) {
        throw new Error(`Erreur récupération playlist: ${playlistResponse.status}`);
      }
      if (!lookResponse.ok) {
        throw new Error(`Erreur récupération look: ${lookResponse.status}`);
      }

      // Extraire les données JSON
      const playlistData = await playlistResponse.json();
      const lookData = await lookResponse.json();

      // Vérifier les erreurs de réponse de l'API
      if (!playlistData.success) {
        throw new Error(playlistData.message || 'Erreur de recommandation playlist');
      }
      if (!lookData.success) {
        throw new Error(lookData.message || 'Erreur de recommandation look');
      }

      // Mettre à jour l'état avec les données récupérées
      const newPlaylist = playlistData.data;
      const newLook = lookData.data;

      setPlaylist(newPlaylist);
      setLook(newLook);

      // Mettre en cache
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        playlist: newPlaylist,
        look: newLook,
        timestamp: Date.now()
      }));

    } catch (err: any) {
      console.error('Erreur de chargement des recommandations:', err);
      setError(err.message || 'Une erreur est survenue lors du chargement des recommandations');
    } finally {
      setIsLoading(false);
    }
  };

  // Fonction pour régénérer les recommandations et mettre à jour le cache
  const regenerateRecommendations = async () => {
    playSound('refresh');
    setIsLoading(true);
    setError(null);
    
    try {
      // Appel avec le paramètre refresh pour forcer la mise à jour du cache
      const [playlistResponse, lookResponse] = await Promise.all([
        fetch('/api/recommendations/playlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh: true })
        }),
        fetch('/api/recommendations/look', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh: true })
        })
      ]);
      
      if (!playlistResponse.ok || !lookResponse.ok) {
        throw new Error('Erreur lors de la régénération des recommandations');
      }

      const playlistData = await playlistResponse.json();
      const lookData = await lookResponse.json();
      
      const newPlaylist = playlistData.data;
      const newLook = lookData.data;

      setPlaylist(newPlaylist);
      setLook(newLook);

      // Mettre à jour le cache avec les nouvelles données régénérées
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        playlist: newPlaylist,
        look: newLook,
        timestamp: Date.now()
      }));

    } catch (err: any) {
      console.error('Erreur lors de la régénération des recommandations:', err);
      setError(err.message || 'Une erreur est survenue lors de la régénération des recommandations');
    } finally {
      setIsLoading(false);
    }
  };

  // Fonction pour naviguer vers la page des préférences
  const goToPreferences = () => {
    window.location.href = '/preferences';
  };

  // Fonction pour afficher la date actuelle formatée
  const formatCurrentDate = () => {
    const options = { weekday: 'long', day: 'numeric', month: 'long' } as const;
    return currentDate.toLocaleDateString('fr-FR', options);
  };

  // Rendu du composant
  return (
    <div className="bg-charbon min-h-screen pb-12">
      <header className="bg-gradient-to-r from-purple-900 to-indigo-800 py-6 px-6 shadow-lg">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-white">Votre Pulse du Jour</h1>
            <div className="flex items-center mt-4 md:mt-0">
              <Link href="/(authenticated)/social">
                <button 
                  className="bg-purple-700 hover:bg-purple-600 text-white text-sm font-medium py-2 px-4 rounded-md flex items-center mr-4 transition-colors">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Social
                </button>
              </Link>
              <button 
                onClick={goToPreferences}
                className="bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium py-2 px-4 rounded-md flex items-center mr-4 transition-colors">
                <Sparkles className="w-4 h-4 mr-2" />
                Préférences
              </button>
              <div className="flex items-center text-white">
                <Calendar className="text-white mr-2" />
                <span>{formatCurrentDate()}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 mt-10">
        {/* Affichage des erreurs */}
        {error && (
          <div className="bg-red-500/80 text-white p-4 rounded-md mb-6 shadow-lg flex flex-col">
            <p className="font-semibold">{error}</p>
            <button 
              onClick={fetchRecommendations} 
              className="self-end bg-white/20 hover:bg-white/30 text-white text-xs font-medium py-1 px-3 rounded mt-2 transition-colors">
              Réessayer
            </button>
          </div>
        )}
        
        {/* Intégration du feed social virtualisé */}
        <div className="bg-charbon-clair/10 backdrop-blur-sm border border-violet-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Heart className="w-6 h-6 text-pink-400" />
              <h2 className="text-2xl font-semibold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                Feed Social Optimisé
              </h2>
              <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded-full text-xs flex items-center space-x-1">
                <Zap className="w-3 h-3" />
                <span>Virtualisé</span>
              </div>
              <h2 className="text-2xl font-bold text-white flex-grow">Feed Social CulturaPulse</h2>
              <Link href="/social" className="text-purple-400 hover:text-purple-300 text-sm transition-colors">
                Voir tout →
              </Link>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <OptimizedSocialFeedClient />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Playlist du jour */}
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 rounded-2xl shadow-2xl border border-gray-800 hover:shadow-purple-500/10 hover:border-purple-900/30 transition-all duration-300 relative group overflow-hidden">
            {/* Effet de brillance en survol */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
              <div className="absolute -inset-1/2 rotate-45 translate-x-0 w-20 h-32 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent transform -translate-y-8 animate-[shine_1.5s_ease_infinite] group-hover:animate-[shine_1s_ease_infinite]"></div>
            </div>
            
            <div className="flex items-center mb-6 relative">
              <div className="mr-3 bg-purple-500/10 p-2 rounded-lg">
                <Headphones className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold text-white flex-grow">Playlist du Jour</h2>
              {playlist && (
                <span className="text-xs text-gray-400 flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  {format(new Date(playlist.generatedDate), 'd MMM', { locale: fr })}
                </span>
              )}
            </div>
            
            {isLoading ? (
              <PlaylistLoader />
            ) : (
              <PlaylistCard playlist={playlist} />
            )}
          </div>
          
          {/* Look du jour */}
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 rounded-2xl shadow-2xl border border-gray-800 hover:shadow-teal-500/10 hover:border-teal-900/30 transition-all duration-300 relative group overflow-hidden">
            {/* Effet de brillance en survol */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
              <div className="absolute -inset-1/2 rotate-45 translate-x-0 w-20 h-32 bg-gradient-to-r from-transparent via-teal-500/10 to-transparent transform -translate-y-8 animate-[shine_2s_ease_infinite] group-hover:animate-[shine_1.2s_ease_infinite]"></div>
            </div>
            
            <div className="flex items-center mb-6 relative">
              <div className="mr-3 bg-teal-500/10 p-2 rounded-lg">
                <Shirt className="w-5 h-5 text-teal-400" />
              </div>
              <h2 className="text-2xl font-bold text-white flex-grow">Look du Jour</h2>
              {look && (
                <span className="text-xs text-gray-400 flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  {format(new Date(look.generatedDate), 'd MMM', { locale: fr })}
                </span>
              )}
            </div>
            
            {isLoading ? (
              <LookLoader />
            ) : (
              <LookCard look={look} />
            )}
            
            {/* Mini article */}
            {!isLoading && look && (
              <div className="mt-6 bg-gray-800/50 rounded-xl p-4">
                <h3 className="font-bold text-white mb-2">L'analyse de style</h3>
                <p className="text-sm text-gray-300">
                  Ce look {look.style?.toLowerCase()} s'inscrit dans les tendances actuelles. 
                  Parfait pour une occasion {look.occasion?.toLowerCase()}, c'est un ensemble qui 
                  allie style et confort. La sélection est idéale pour la saison {look.season?.toLowerCase()} 
                  et s'accorde à merveille avec votre style personnel.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
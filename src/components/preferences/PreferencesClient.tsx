'use client';

import React from 'react';
const { useState, useEffect } = React;
import { useSession } from 'next-auth/react';
import { ArrowLeft, Save, Trash2, Plus, X, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';

// Types pour les préférences utilisateur
interface UserPreferences {
  id?: string;
  userId?: string;
  musicGenres: string[];
  favoriteArtists: string[];
  fashionStyles: string[];
  favoriteColors: string[];
  budget: string;
  season: string;
  updatedAt?: string;
}

// Constantes pour les options disponibles
const MUSIC_GENRES = [
  'Rap', 'Hip Hop', 'Trap', 'R&B', 'Afrobeat', 'Pop', 'Rock', 'Techno',
  'House', 'Jazz', 'Soul', 'Funk', 'Reggaeton', 'Dancehall', 'Drill', 'Lo-Fi'
];

const FASHION_STYLES = [
  'Streetwear', 'High Fashion', 'Minimaliste', 'Vintage', 'Sportswear', 'Casual',
  'Gothic', 'Formal', 'Bohémien', 'Preppy', 'Y2K', 'Techwear', 'Avantgarde'
];

const COLORS = [
  'Noir', 'Blanc', 'Gris', 'Bleu', 'Rouge', 'Vert', 'Jaune', 'Orange',
  'Violet', 'Rose', 'Marron', 'Beige', 'Kaki', 'Bleu marine', 'Bordeaux'
];

const BUDGETS = [
  'Économique', 'Moyen', 'Premium', 'Luxe'
];

const SEASONS = [
  'Printemps', 'Été', 'Automne', 'Hiver', 'Toutes saisons'
];

export default function PreferencesClient() {
  const { data: session, status } = useSession();
  const [preferences, setPreferences] = useState<UserPreferences>({
    musicGenres: [],
    favoriteArtists: [],
    fashionStyles: [],
    favoriteColors: [],
    budget: 'Moyen',
    season: 'Toutes saisons'
  });
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [newArtist, setNewArtist] = useState('');
  
  // Charger les préférences au chargement de la page
  useEffect(() => {
    if (status === 'authenticated') {
      fetchPreferences();
    }
  }, [status]);

  const fetchPreferences = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/user/preferences');
      
      if (response.ok) {
        const data = await response.json();
        if (data.data) {
          setPreferences(data.data);
        }
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des préférences', error);
      setMessage({
        type: 'error',
        text: 'Impossible de charger vos préférences'
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const savePreferences = async () => {
    setIsSaving(true);
    setMessage(null);
    
    try {
      const response = await fetch('/api/user/preferences', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences),
      });
      
      if (response.ok) {
        setMessage({
          type: 'success',
          text: 'Vos préférences ont été enregistrées avec succès !'
        });
        
        // Mettre à jour les préférences avec les données du serveur
        const data = await response.json();
        if (data.data) {
          setPreferences(data.data);
        }
      } else {
        setMessage({
          type: 'error',
          text: 'Une erreur est survenue lors de l\'enregistrement de vos préférences'
        });
      }
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement des préférences', error);
      setMessage({
        type: 'error',
        text: 'Une erreur est survenue lors de l\'enregistrement de vos préférences'
      });
    } finally {
      setIsSaving(false);
    }
  };
  
  const resetPreferences = async () => {
    if (!confirm('Êtes-vous sûr de vouloir réinitialiser toutes vos préférences ?')) {
      return;
    }
    
    setIsLoading(true);
    setMessage(null);
    
    try {
      const response = await fetch('/api/user/preferences', {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setPreferences({
          musicGenres: [],
          favoriteArtists: [],
          fashionStyles: [],
          favoriteColors: [],
          budget: 'Moyen',
          season: 'Toutes saisons'
        });
        
        setMessage({
          type: 'success',
          text: 'Vos préférences ont été réinitialisées avec succès !'
        });
      } else {
        setMessage({
          type: 'error',
          text: 'Une erreur est survenue lors de la réinitialisation de vos préférences'
        });
      }
    } catch (error) {
      console.error('Erreur lors de la réinitialisation des préférences', error);
      setMessage({
        type: 'error',
        text: 'Une erreur est survenue lors de la réinitialisation de vos préférences'
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  // Gestion des toggles pour les sélections multiples
  const toggleSelection = (array: string[], item: string) => {
    if (array.includes(item)) {
      return array.filter(i => i !== item);
    } else {
      return [...array, item];
    }
  };

  const handleGenreToggle = (genre: string) => {
    setPreferences((prev: UserPreferences) => ({
      ...prev,
      musicGenres: toggleSelection(prev.musicGenres, genre)
    }));
  };

  const handleStyleToggle = (style: string) => {
    setPreferences((prev: UserPreferences) => ({
      ...prev,
      fashionStyles: toggleSelection(prev.fashionStyles, style)
    }));
  };

  const handleColorToggle = (color: string) => {
    setPreferences((prev: UserPreferences) => ({
      ...prev,
      favoriteColors: toggleSelection(prev.favoriteColors, color)
    }));
  };

  // Gestion des artistes
  const addArtist = () => {
    if (newArtist.trim() && !preferences.favoriteArtists.includes(newArtist.trim())) {
      setPreferences((prev: UserPreferences) => ({
        ...prev,
        favoriteArtists: [...prev.favoriteArtists, newArtist.trim()]
      }));
      setNewArtist('');
    }
  };

  const removeArtist = (artist: string) => {
    setPreferences((prev: UserPreferences) => ({
      ...prev,
      favoriteArtists: prev.favoriteArtists.filter((a: string) => a !== artist)
    }));
  };
  
  // Fonction pour gérer la visibilité du message
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
    return undefined; // Retour explicite lorsque message est falsy
  }, [message]);

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen bg-charbon flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-charbon flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-bold text-white mb-6">Accès non autorisé</h1>
        <p className="text-gray-300 mb-6">Vous devez être connecté pour accéder à cette page.</p>
        <Link href="/(auth)/login" className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-md transition-colors">
          Se connecter
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-charbon pb-12">
      <header className="bg-gradient-to-r from-purple-900 to-indigo-800 py-6 px-6 shadow-lg">
        <div className="container mx-auto">
          <div className="flex items-center">
            <Link href="/(authenticated)/dashboard" className="text-white mr-4 hover:text-purple-200 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Vos Préférences</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {message && (
          <div className={`p-4 mb-6 rounded-md ${message.type === 'success' ? 'bg-green-600' : 'bg-red-600'} text-white flex items-center`}>
            {message.type === 'success' ? <CheckCircle className="w-5 h-5 mr-2" /> : <AlertCircle className="w-5 h-5 mr-2" />}
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Préférences musicales */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-white mb-6">Préférences Musicales</h2>
            
            <div className="mb-6">
              <h3 className="text-lg font-medium text-white mb-3">Genres Musicaux</h3>
              <div className="flex flex-wrap gap-2">
                {MUSIC_GENRES.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => handleGenreToggle(genre)}
                    className={`py-2 px-4 rounded-full text-sm font-medium transition-colors ${
                      preferences.musicGenres.includes(genre)
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-medium text-white mb-3">Artistes Favoris</h3>
              <div className="flex items-center mb-3">
                <input
                  type="text"
                  value={newArtist}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewArtist(e.target.value)}
                  placeholder="Ajouter un artiste..."
                  className="bg-gray-800 border border-gray-700 text-white py-2 px-4 rounded-md flex-grow"
                  onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && addArtist()}
                />
                <button
                  onClick={addArtist}
                  className="ml-2 bg-purple-600 hover:bg-purple-700 text-white py-2 px-3 rounded-md"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {preferences.favoriteArtists.map((artist: string) => (
                  <div
                    key={artist}
                    className="bg-gray-800 text-white py-1 px-3 rounded-full flex items-center"
                  >
                    <span className="mr-2">{artist}</span>
                    <button
                      onClick={() => removeArtist(artist)}
                      className="text-gray-400 hover:text-red-400"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {preferences.favoriteArtists.length === 0 && (
                  <p className="text-gray-400 text-sm">Aucun artiste sélectionné</p>
                )}
              </div>
            </div>
          </div>

          {/* Préférences vestimentaires */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-white mb-6">Préférences Vestimentaires</h2>
            
            <div className="mb-6">
              <h3 className="text-lg font-medium text-white mb-3">Styles Vestimentaires</h3>
              <div className="flex flex-wrap gap-2">
                {FASHION_STYLES.map((style) => (
                  <button
                    key={style}
                    onClick={() => handleStyleToggle(style)}
                    className={`py-2 px-4 rounded-full text-sm font-medium transition-colors ${
                      preferences.fashionStyles.includes(style)
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-medium text-white mb-3">Couleurs Favorites</h3>
              <div className="flex flex-wrap gap-2">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleColorToggle(color)}
                    className={`py-2 px-4 rounded-full text-sm font-medium transition-colors ${
                      preferences.favoriteColors.includes(color)
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-lg font-medium text-white mb-3">Budget</h3>
                <select
                  value={preferences.budget}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPreferences((prev: UserPreferences) => ({ ...prev, budget: e.target.value }))}
                  className="bg-gray-800 border border-gray-700 text-white py-2 px-4 rounded-md w-full"
                >
                  {BUDGETS.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-white mb-3">Saison</h3>
                <select
                  value={preferences.season}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPreferences((prev: UserPreferences) => ({ ...prev, season: e.target.value }))}
                  className="bg-gray-800 border border-gray-700 text-white py-2 px-4 rounded-md w-full"
                >
                  {SEASONS.map((season) => (
                    <option key={season} value={season}>
                      {season}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 flex justify-between">
          <button
            onClick={resetPreferences}
            disabled={isSaving}
            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md flex items-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Trash2 className="w-5 h-5 mr-2" />
            Réinitialiser
          </button>
          
          <button
            onClick={savePreferences}
            disabled={isSaving}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-2 px-6 rounded-md flex items-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-5 h-5 mr-2" />
            {isSaving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  );
}

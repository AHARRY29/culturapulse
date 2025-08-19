import React from 'react';
const { useState } = React;
import Image from 'next/image';
import { Settings, Music, Shirt, PaintBucket, Save, Plus, X } from 'lucide-react';

// Types pour les préférences utilisateur
type MusicGenre = {
  id: string;
  name: string;
  selected: boolean;
};

type FashionStyle = {
  id: string;
  name: string;
  selected: boolean;
};

type ArtStyle = {
  id: string;
  name: string;
  selected: boolean;
};

export default function ProfilePage() {
  // Genres musicaux disponibles (dummy data)
  const [musicGenres, setMusicGenres] = useState<MusicGenre[]>([
    { id: '1', name: 'Rap Français', selected: true },
    { id: '2', name: 'Hip-Hop US', selected: false },
    { id: '3', name: 'R&B', selected: true },
    { id: '4', name: 'Trap', selected: false },
    { id: '5', name: 'Soul', selected: false },
    { id: '6', name: 'Afrobeats', selected: true },
    { id: '7', name: 'Drill', selected: false },
    { id: '8', name: 'Cloud Rap', selected: false },
    { id: '9', name: 'Lo-Fi', selected: false },
  ]);

  // Styles vestimentaires disponibles (dummy data)
  const [fashionStyles, setFashionStyles] = useState<FashionStyle[]>([
    { id: '1', name: 'Streetwear', selected: true },
    { id: '2', name: 'Techwear', selected: false },
    { id: '3', name: 'Minimaliste', selected: true },
    { id: '4', name: 'Vintage', selected: false },
    { id: '5', name: 'Athleisure', selected: true },
    { id: '6', name: 'Haute Couture', selected: false },
    { id: '7', name: 'Y2K', selected: false },
    { id: '8', name: 'Workwear', selected: false },
  ]);

  // Styles artistiques disponibles (dummy data)
  const [artStyles, setArtStyles] = useState<ArtStyle[]>([
    { id: '1', name: 'Graffiti', selected: true },
    { id: '2', name: 'Digital Art', selected: false },
    { id: '3', name: 'Cyberpunk', selected: false },
    { id: '4', name: 'Neo Pop', selected: false },
    { id: '5', name: 'Minimalisme', selected: true },
    { id: '6', name: 'Surréalisme', selected: false },
  ]);

  // Historique des générations récentes (dummy data)
  const recentGenerations = [
    {
      id: '1',
      date: '08 juin 2025',
      title: 'Néo Rap Français',
      type: 'Playlist',
      thumbnail: '/assets/images/playlist-thumb.jpg'
    },
    {
      id: '2',
      date: '07 juin 2025',
      title: 'Urban Minimalist',
      type: 'Look',
      thumbnail: '/assets/images/look-thumb.jpg'
    },
    {
      id: '3',
      date: '05 juin 2025',
      title: 'Summer Vibe',
      type: 'Playlist',
      thumbnail: '/assets/images/playlist-thumb2.jpg'
    }
  ];

  // Fonctions de gestion des préférences
  const toggleMusicGenre = (id: string) => {
    setMusicGenres((genres: MusicGenre[]) =>
      genres.map((genre: MusicGenre) =>
        genre.id === id ? { ...genre, selected: !genre.selected } : genre
      )
    );
  };

  const toggleFashionStyle = (id: string) => {
    setFashionStyles((styles: FashionStyle[]) =>
      styles.map((style: FashionStyle) =>
        style.id === id ? { ...style, selected: !style.selected } : style
      )
    );
  };

  const toggleArtStyle = (id: string) => {
    setArtStyles((styles: ArtStyle[]) =>
      styles.map((style: ArtStyle) =>
        style.id === id ? { ...style, selected: !style.selected } : style
      )
    );
  };

  return (
    <div className="bg-charbon min-h-screen pb-12">
      {/* Header du profil */}
      <div className="bg-secondaire py-8 mb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-neon">
                <Image 
                  src="/assets/images/avatar-placeholder.jpg"
                  alt="Avatar"
                  fill
                  className="object-cover"
                />
              </div>
              <button className="absolute bottom-0 right-0 bg-neon text-charbon p-1.5 rounded-full">
                <Settings size={16} />
              </button>
            </div>

            {/* Info utilisateur */}
            <div className="text-center md:text-left">
              <h1 className="text-2xl font-bold text-pur">Thomas</h1>
              <p className="text-pur/70">thomas@exemple.com</p>
              <div className="flex items-center justify-center md:justify-start gap-3 mt-2">
                <span className="bg-neon/20 text-neon text-xs px-2 py-0.5 rounded-full">VIP</span>
                <span className="bg-secondaire/50 text-pur/70 text-xs px-2 py-0.5 rounded-full">Membre depuis juin 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Section des préférences */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-secondaire rounded-xl p-6">
              <h2 className="text-xl font-bold mb-6 text-pur flex items-center">
                <Music size={20} className="mr-2 text-neon" />
                Préférences Musicales
              </h2>
              
              <p className="text-sm text-pur/70 mb-4">
                Sélectionne jusqu'à 5 genres musicaux pour personnaliser tes playlists.
              </p>
              
              <div className="flex flex-wrap gap-2">
                {musicGenres.map((genre: MusicGenre) => (
                  <button
                    key={genre.id}
                    onClick={() => toggleMusicGenre(genre.id)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      genre.selected 
                        ? 'bg-neon text-charbon font-medium'
                        : 'bg-secondaire/50 text-pur/70 border border-secondaire/30 hover:border-neon/30'
                    }`}
                  >
                    {genre.name}
                    {genre.selected && <X size={14} className="ml-1 inline-block" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-secondaire rounded-xl p-6">
              <h2 className="text-xl font-bold mb-6 text-pur flex items-center">
                <Shirt size={20} className="mr-2 text-neon" />
                Préférences Vestimentaires
              </h2>
              
              <p className="text-sm text-pur/70 mb-4">
                Sélectionne jusqu'à 3 styles vestimentaires pour personnaliser tes recommandations.
              </p>
              
              <div className="flex flex-wrap gap-2">
                {fashionStyles.map((style: FashionStyle) => (
                  <button
                    key={style.id}
                    onClick={() => toggleFashionStyle(style.id)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      style.selected 
                        ? 'bg-neon text-charbon font-medium'
                        : 'bg-secondaire/50 text-pur/70 border border-secondaire/30 hover:border-neon/30'
                    }`}
                  >
                    {style.name}
                    {style.selected && <X size={14} className="ml-1 inline-block" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-secondaire rounded-xl p-6">
              <h2 className="text-xl font-bold mb-6 text-pur flex items-center">
                <PaintBucket size={20} className="mr-2 text-neon" />
                Art & Culture
              </h2>
              
              <p className="text-sm text-pur/70 mb-4">
                Sélectionne jusqu'à 3 styles artistiques qui t'intéressent.
              </p>
              
              <div className="flex flex-wrap gap-2">
                {artStyles.map((style: ArtStyle) => (
                  <button
                    key={style.id}
                    onClick={() => toggleArtStyle(style.id)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      style.selected 
                        ? 'bg-neon text-charbon font-medium'
                        : 'bg-secondaire/50 text-pur/70 border border-secondaire/30 hover:border-neon/30'
                    }`}
                  >
                    {style.name}
                    {style.selected && <X size={14} className="ml-1 inline-block" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <button className="bg-neon text-charbon px-5 py-2.5 rounded-lg font-medium flex items-center hover:bg-neon/90 transition-all">
                <Save size={18} className="mr-2" />
                Enregistrer les préférences
              </button>
            </div>
          </div>
          
          {/* Panneau latéral */}
          <div className="lg:col-span-1 space-y-6">
            {/* Abonnement */}
            <div className="bg-secondaire rounded-xl p-6">
              <h3 className="font-bold text-lg mb-4 text-pur">Ton abonnement</h3>
              <div className="bg-neon/10 border border-neon/30 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-neon">VIP</span>
                  <span className="text-pur/70">5€/mois</span>
                </div>
                <div className="text-sm text-pur/80">
                  <p>Prochain paiement: 08/07/2025</p>
                  <p className="mt-1">Accès à toutes les fonctionnalités premium.</p>
                </div>
                <div className="mt-4">
                  <button className="w-full bg-charbon text-pur border border-secondaire/30 px-3 py-2 rounded-lg text-sm hover:border-neon/30 transition-all">
                    Gérer l'abonnement
                  </button>
                </div>
              </div>
            </div>
            
            {/* Historique */}
            <div className="bg-secondaire rounded-xl p-6">
              <h3 className="font-bold text-lg mb-4 text-pur">Historique récent</h3>
              <div className="space-y-4">
                {recentGenerations.map(gen => (
                  <div key={gen.id} className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0">
                      <Image 
                        src={gen.thumbnail} 
                        alt={gen.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-pur">{gen.title}</h4>
                      <div className="flex items-center text-xs text-pur/70">
                        <span className={`w-2 h-2 rounded-full ${gen.type === 'Playlist' ? 'bg-purple-500' : 'bg-blue-500'} mr-1.5`}></span>
                        <span>{gen.type}</span>
                        <span className="mx-1.5">•</span>
                        <span>{gen.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button className="text-neon text-sm flex items-center mt-4 hover:underline">
                  <Plus size={16} className="mr-1" />
                  Voir tout l'historique
                </button>
              </div>
            </div>
            
            {/* Confidentialité */}
            <div className="bg-secondaire/50 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-2 text-pur">Confidentialité</h3>
              <p className="text-sm text-pur/70 mb-4">
                Gère tes données personnelles et les paramètres de confidentialité.
              </p>
              <button className="w-full bg-secondaire border border-secondaire/30 px-3 py-2 rounded-lg text-sm text-pur/80 hover:border-neon/30 transition-all">
                Paramètres de confidentialité
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

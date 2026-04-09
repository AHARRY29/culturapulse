'use client';

import React from 'react';
const { useState, useEffect } = React;
import Image from 'next/image';
import Link from 'next/link';
import { Heart, MessageCircle, Share2, Bookmark, Sparkles, Music, Loader, Filter, User as UserRound, Tag, TrendingUp } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

// Types
interface User {
  id: string;
  name: string;
  image: string;
}

interface Playlist {
  id: string;
  title: string;
  coverImage: string;
  tracksCount: number;
}

interface Look {
  id: string;
  title: string;
  image: string;
  items: number;
}

interface DiscoveryItem {
  id: string;
  type: 'post' | 'playlist' | 'look' | 'artist';
  user: User;
  content?: string;
  likes: number;
  comments: number;
  createdAt: string;
  playlist?: Playlist;
  look?: Look;
  tags: string[];
  aiScore: number; // Score de recommandation IA (0-100)
}

// Données mockées pour le développement
const MOCK_DISCOVERY: DiscoveryItem[] = [
  {
    id: '1',
    type: 'post',
    user: {
      id: '101',
      name: 'Marie Laurent',
      image: '/images/avatars/marie.jpg'
    },
    content: 'Je viens de découvrir cette nouvelle marque de streetwear éthique qui utilise uniquement des matériaux recyclés. Leur dernière collection est incroyable ! #sustainable #fashion',
    likes: 42,
    comments: 7,
    createdAt: '2025-06-10T15:30:00',
    tags: ['sustainable', 'fashion', 'streetwear'],
    aiScore: 95
  },
  {
    id: '2',
    type: 'playlist',
    user: {
      id: '102',
      name: 'Thomas Dubois',
      image: '/images/avatars/thomas.jpg'
    },
    content: 'Ma playlist pour le skatepark cet été. Vibes hip-hop et électro qui vont vous faire bouger !',
    likes: 78,
    comments: 12,
    createdAt: '2025-06-11T10:15:00',
    playlist: {
      id: 'pl-123',
      title: 'Skate Vibes 2025',
      coverImage: '/images/playlists/skate-vibes.jpg',
      tracksCount: 18
    },
    tags: ['hiphop', 'electronic', 'summer', 'skate'],
    aiScore: 88
  },
  {
    id: '3',
    type: 'look',
    user: {
      id: '103',
      name: 'Léa Moreau',
      image: '/images/avatars/lea.jpg'
    },
    content: 'Mon outfit pour le festival ce weekend. Mix entre style rétro et influences modernes.',
    likes: 156,
    comments: 23,
    createdAt: '2025-06-12T18:45:00',
    look: {
      id: 'look-456',
      title: 'Festival Rétro-Future',
      image: '/images/looks/festival-outfit.jpg',
      items: 6
    },
    tags: ['festival', 'outfit', 'retro', 'style'],
    aiScore: 92
  },
  {
    id: '4',
    type: 'post',
    user: {
      id: '104',
      name: 'Vincent Petit',
      image: '/images/avatars/vincent.jpg'
    },
    content: 'Ce nouveau album de Lofi Collective est parfait pour travailler ou étudier. Ambiance apaisante mais qui inspire la créativité. Qui d\'autre est fan de lofi ici ?',
    likes: 37,
    comments: 15,
    createdAt: '2025-06-13T09:20:00',
    tags: ['lofi', 'music', 'chill', 'productivity'],
    aiScore: 82
  },
  {
    id: '5',
    type: 'playlist',
    user: {
      id: '105',
      name: 'Sophie Martin',
      image: '/images/avatars/sophie.jpg'
    },
    content: 'Playlist spéciale artistes émergents de la scène française. Des pépites à découvrir absolument !',
    likes: 63,
    comments: 9,
    createdAt: '2025-06-09T14:10:00',
    playlist: {
      id: 'pl-789',
      title: 'Nouveaux Talents FR',
      coverImage: '/images/playlists/talents-fr.jpg',
      tracksCount: 12
    },
    tags: ['french', 'emerging', 'indie', 'talents'],
    aiScore: 90
  }
];

export default function DiscoverClient() {
  const { data: session } = useSession();
  const [discoveryItems, setDiscoveryItems] = useState<DiscoveryItem[]>(MOCK_DISCOVERY);
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [likedItems, setLikedItems] = useState<string[]>([]);
  const [savedItems, setSavedItems] = useState<string[]>([]);

  // Simulation d'un chargement de données
  useEffect(() => {
    if (filter !== 'all') {
      setIsLoading(true);
      setTimeout(() => {
        const filtered = MOCK_DISCOVERY.filter(
          item => filter === 'posts' ? item.type === 'post' : 
                  filter === 'playlists' ? item.type === 'playlist' : 
                  filter === 'looks' ? item.type === 'look' : true
        );
        setDiscoveryItems(filtered);
        setIsLoading(false);
      }, 500);
    } else {
      setDiscoveryItems(MOCK_DISCOVERY);
    }
  }, [filter]);

  // Gestion des likes
  const handleLike = (itemId: string) => {
    setLikedItems((prev: string[]) => 
      prev.includes(itemId) 
        ? prev.filter((id: string) => id !== itemId) 
        : [...prev, itemId]
    );

    setDiscoveryItems((prev: DiscoveryItem[]) => 
      prev.map((item: DiscoveryItem) => 
        item.id === itemId 
          ? { 
              ...item, 
              likes: likedItems.includes(itemId) ? item.likes - 1 : item.likes + 1 
            } 
          : item
      )
    );
  };

  // Gestion des sauvegardes
  const handleSave = (itemId: string) => {
    setSavedItems((prev: string[]) => 
      prev.includes(itemId) 
        ? prev.filter((id: string) => id !== itemId) 
        : [...prev, itemId]
    );
  };

  // Format de la date relative
  const formatDate = (date: string) => {
    return formatDistanceToNow(new Date(date), {
      addSuffix: true,
      locale: fr
    });
  };

  // Rendu d'un item de découverte
  const DiscoveryCard = ({ item }: { item: DiscoveryItem }) => {
    const isLiked = likedItems.includes(item.id);
    const isSaved = savedItems.includes(item.id);
    
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-800 hover:border-neon/20 transition-all duration-300 hover:shadow-neon/5 mb-6">
        {/* En-tête avec l'utilisateur et le score IA */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-neon to-purple-500 opacity-40 blur-sm"></div>
              <Image
                src={item.user.image}
                alt={item.user.name}
                width={40}
                height={40}
                className="rounded-full border-2 border-neon/50 relative z-10"
              />
            </div>
            <div className="ml-3">
              <p className="font-medium text-white text-sm">{item.user.name}</p>
              <p className="text-gray-400 text-xs">{formatDate(item.createdAt)}</p>
            </div>
          </div>
          
          <div className="flex items-center bg-gradient-to-r from-neon/20 to-purple-500/20 rounded-lg px-2 py-1">
            <Sparkles className="h-3 w-3 text-neon mr-1" />
            <span className="text-xs text-white">{item.aiScore}% match</span>
          </div>
        </div>
        
        {/* Contenu du post */}
        {item.content && (
          <div className="px-4 pb-2">
            <p className="text-gray-200 text-sm">{item.content}</p>
          </div>
        )}
        
        {/* Contenu attaché (playlist ou look) */}
        {(item.playlist || item.look) && (
          <div className="mx-4 my-3 bg-gray-800/50 rounded-lg p-3 flex items-center border border-gray-700/50">
            <div className="w-16 h-16 relative rounded-md overflow-hidden flex-shrink-0">
              <Image
                src={item.playlist?.coverImage || item.look?.image || ''}
                alt={item.playlist?.title || item.look?.title || ''}
                fill
                className="object-cover"
              />
            </div>
            <div className="ml-3 flex-1">
              <div className="flex items-center">
                {item.playlist && <Music className="w-4 h-4 text-blue-500 mr-1" />}
                {item.look && <Tag className="w-4 h-4 text-purple-500 mr-1" />}
                <h4 className="text-white font-medium text-sm">
                  {item.playlist?.title || item.look?.title}
                </h4>
              </div>
              <p className="text-gray-400 text-xs mt-1">
                {item.playlist && `${item.playlist.tracksCount} morceaux`}
                {item.look && `${item.look.items} éléments`}
              </p>
            </div>
            <button className="ml-auto bg-gray-700 hover:bg-gray-600 text-white text-xs px-3 py-1 rounded-md transition-colors">
              Voir
            </button>
          </div>
        )}
        
        {/* Tags */}
        <div className="px-4 pb-2 flex flex-wrap gap-1">
          {item.tags.map(tag => (
            <span key={tag} className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full hover:bg-gray-700 hover:text-gray-300 transition-colors cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>
        
        {/* Actions (like, commenter, partager, sauvegarder) */}
        <div className="border-t border-gray-800 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => handleLike(item.id)} 
              className={`flex items-center group ${isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`}
            >
              <Heart 
                className={`w-5 h-5 mr-1.5 transition-all duration-300 ${isLiked ? 'fill-red-500 scale-110' : 'scale-100 group-hover:scale-110'}`} 
              />
              <span className={`text-xs ${isLiked ? 'text-red-500' : 'text-gray-400 group-hover:text-red-400'}`}>
                {item.likes}
              </span>
            </button>
            
            <button className="flex items-center text-gray-400 hover:text-neon group">
              <MessageCircle className="w-5 h-5 mr-1.5 group-hover:scale-110 transition-all duration-300" />
              <span className="text-xs">{item.comments}</span>
            </button>
            
            <button className="flex items-center text-gray-400 hover:text-blue-400 group">
              <Share2 className="w-5 h-5 mr-1.5 group-hover:scale-110 transition-all duration-300" />
            </button>
          </div>
          
          <button 
            onClick={() => handleSave(item.id)}
            className={`${isSaved ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-400'}`}
          >
            <Bookmark 
              className={`w-5 h-5 transition-all duration-300 ${isSaved ? 'fill-yellow-500' : ''}`} 
            />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* En-tête de la page */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon to-purple-500 mb-4 md:mb-0">
          Découvertes
        </h1>
        
        <div className="flex items-center bg-gray-800 rounded-xl px-3 border border-gray-700">
          <Filter className="h-4 w-4 text-gray-400 mr-2" />
          <select
            className="bg-transparent text-white py-2 focus:outline-none appearance-none w-full"
            value={filter}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFilter(e.target.value)}
          >
            <option value="all">Toutes les découvertes</option>
            <option value="posts">Posts</option>
            <option value="playlists">Playlists</option>
            <option value="looks">Looks</option>
          </select>
        </div>
      </div>
      
      {/* Explications de l'IA */}
      <div className="mb-6 bg-gradient-to-r from-neon/10 to-purple-500/10 rounded-xl p-4 border border-neon/20">
        <div className="flex items-center">
          <Sparkles className="h-5 w-5 text-neon mr-2" />
          <h2 className="text-lg font-semibold text-white">Recommandations personnalisées</h2>
        </div>
        <p className="text-gray-300 text-sm mt-2">
          Notre algorithme d'IA analyse vos préférences musicales et de style pour vous recommander du contenu qui devrait vous plaire. Plus vous interagissez avec l'application, plus nos recommandations s'affinent.
        </p>
      </div>
      
      {/* Section principale avec les items de découverte */}
      {isLoading ? (
        <div className="min-h-[400px] flex items-center justify-center">
          <div className="flex flex-col items-center">
            <Loader className="h-8 w-8 animate-spin text-neon mb-2" />
            <p className="text-gray-400">Chargement de vos découvertes...</p>
          </div>
        </div>
      ) : discoveryItems.length === 0 ? (
        <div className="min-h-[400px] flex flex-col items-center justify-center text-center p-8 bg-gray-900/50 rounded-xl border border-gray-800">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-white mb-2">Aucune découverte disponible</h3>
          <p className="text-gray-400 max-w-md">
            Nous n'avons pas trouvé de contenu correspondant à ce filtre. Essayez un autre filtre ou revenez plus tard.
          </p>
        </div>
      ) : (
        <div>
          {discoveryItems.map((item: DiscoveryItem) => (
            <div key={item.id}>
              <DiscoveryCard item={item} />
            </div>
          ))}
          
          {/* Bouton pour charger plus de contenu */}
          <div className="flex justify-center mt-8">
            <button className="bg-gradient-to-r from-neon/20 to-purple-500/20 hover:from-neon/30 hover:to-purple-500/30 text-white font-medium px-6 py-3 rounded-xl transition-all duration-300 border border-neon/20 focus:outline-none focus:ring-2 focus:ring-neon/50 focus:ring-offset-2 focus:ring-offset-gray-900">
              <TrendingUp className="w-5 h-5 inline-block mr-2" /> 
              Découvrir plus de contenu
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

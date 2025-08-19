'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Shirt, Heart, Share2, ShoppingBag, Filter, Search, Plus, TrendingUp, Star, Eye, Palette, Sparkles, Tag, Users, Grid, List } from 'lucide-react';

interface Look {
  id: number;
  name: string;
  description: string;
  style: string;
  price: number;
  imageUrl?: string;
  category: 'streetwear' | 'luxury' | 'vintage' | 'avant-garde';
  tags: string[];
  designer: {
    name: string;
    verified: boolean;
  };
  likes: number;
  views: number;
  isLiked: boolean;
  isFavorited: boolean;
  aiMatch: number;
}

interface Trend {
  id: number;
  name: string;
  description: string;
  popularity: number;
  growth: number;
  color: string;
}

export default function FashionPage() {
  const [looks, setLooks] = useState<Look[]>([]);
  const [trends, setTrends] = useState<Trend[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'streetwear' | 'luxury' | 'vintage' | 'avant-garde'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'trending' | 'likes' | 'price'>('trending');
  const [activeTab, setActiveTab] = useState<'discover' | 'trends' | 'wardrobe' | 'ai-stylist'>('discover');

  useEffect(() => {
    loadFashionData();
  }, []);

  const loadFashionData = async () => {
    try {
      // Simulate API call for looks
      const mockLooks: Look[] = [
        {
          id: 1,
          name: 'Urban Cyberpunk',
          description: 'Look futuriste avec touches néon et matières techniques',
          style: 'Streetwear moderne',
          price: 450,
          category: 'streetwear',
          tags: ['#cyberpunk', '#neon', '#tech', '#futur'],
          designer: { name: 'CyberStyle', verified: true },
          likes: 1247,
          views: 15670,
          isLiked: false,
          isFavorited: false,
          aiMatch: 95
        },
        {
          id: 2,
          name: 'Élégance Parisienne',
          description: 'Sophistication française avec une touche moderne',
          style: 'Luxury chic',
          price: 1200,
          category: 'luxury',
          tags: ['#paris', '#élégance', '#luxe', '#chic'],
          designer: { name: 'Maison Élégante', verified: true },
          likes: 892,
          views: 12340,
          isLiked: true,
          isFavorited: false,
          aiMatch: 88
        },
        {
          id: 3,
          name: 'Vintage Revival',
          description: 'Revival des années 80 avec une touche contemporaine',
          style: 'Retro futurism',
          price: 280,
          category: 'vintage',
          tags: ['#80s', '#vintage', '#revival', '#retro'],
          designer: { name: 'RetroWave', verified: false },
          likes: 634,
          views: 8920,
          isLiked: false,
          isFavorited: true,
          aiMatch: 76
        }
      ];

      const mockTrends: Trend[] = [
        { id: 1, name: 'Cyberpunk Aesthetic', description: 'Influences futuristes', popularity: 95, growth: 12, color: 'from-purple-500 to-pink-500' },
        { id: 2, name: 'Sustainable Fashion', description: 'Mode éco-responsable', popularity: 88, growth: 25, color: 'from-green-500 to-emerald-500' },
        { id: 3, name: 'Neo-Minimalism', description: 'Simplicité moderne', popularity: 82, growth: 8, color: 'from-blue-500 to-indigo-500' },
        { id: 4, name: 'Digital Patterns', description: 'Motifs numériques', popularity: 76, growth: 18, color: 'from-orange-500 to-red-500' }
      ];

      setLooks(mockLooks);
      setTrends(mockTrends);
    } catch (error) {
      console.error('Failed to load fashion data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = (lookId: number) => {
    setLooks(looks.map(look => 
      look.id === lookId 
        ? { ...look, isLiked: !look.isLiked, likes: look.isLiked ? look.likes - 1 : look.likes + 1 }
        : look
    ));
  };

  const toggleFavorite = (lookId: number) => {
    setLooks(looks.map(look => 
      look.id === lookId 
        ? { ...look, isFavorited: !look.isFavorited }
        : look
    ));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'streetwear': return <Shirt className="w-5 h-5 text-blue-400" />;
      case 'luxury': return <Sparkles className="w-5 h-5 text-yellow-400" />;
      case 'vintage': return <Star className="w-5 h-5 text-purple-400" />;
      case 'avant-garde': return <Palette className="w-5 h-5 text-green-400" />;
      default: return <Shirt className="w-5 h-5 text-pink-400" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'streetwear': return 'from-blue-500/20 to-indigo-500/20 border-blue-500/30';
      case 'luxury': return 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30';
      case 'vintage': return 'from-purple-500/20 to-pink-500/20 border-purple-500/30';
      case 'avant-garde': return 'from-green-500/20 to-emerald-500/20 border-green-500/30';
      default: return 'from-pink-500/20 to-rose-500/20 border-pink-500/30';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500 mb-4"></div>
          <p className="text-white text-xl">Chargement de la mode...</p>
        </div>
      </div>
    );
  }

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
              <h1 className="text-xl font-semibold">👗 Fashion</h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher styles, designers..." 
                  className="bg-white/10 border border-white/20 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 w-64"
                />
              </div>
              <button className="flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-4 py-2 rounded-full transition-all">
                <Plus className="w-4 h-4" />
                <span className="hidden md:block text-sm">Créer Look</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 mb-8 bg-white/10 rounded-full p-1">
          {[
            { key: 'discover', label: 'Découvrir', icon: TrendingUp },
            { key: 'trends', label: 'Tendances', icon: Sparkles },
            { key: 'wardrobe', label: 'Ma Garde-robe', icon: ShoppingBag },
            { key: 'ai-stylist', label: 'IA Styliste', icon: Star }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all ${
                activeTab === key 
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium' 
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 mb-8">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <div className="flex items-center space-x-1 bg-white/10 rounded-full p-1">
              {[
                { key: 'all', label: 'Tous', icon: Shirt },
                { key: 'streetwear', label: 'Streetwear', icon: Shirt },
                { key: 'luxury', label: 'Luxe', icon: Sparkles },
                { key: 'vintage', label: 'Vintage', icon: Star }
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key as any)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                    selectedCategory === key 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white' 
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="trending">Tendance</option>
              <option value="likes">Plus aimés</option>
              <option value="price">Prix</option>
            </select>
            
            <div className="flex items-center space-x-1 bg-white/10 rounded-full p-1">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-full transition-colors ${viewMode === 'grid' ? 'bg-pink-500' : 'hover:bg-white/10'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-full transition-colors ${viewMode === 'list' ? 'bg-pink-500' : 'hover:bg-white/10'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Trending Now Section */}
        {activeTab === 'trends' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">🔥 Tendances du moment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trends.map((trend) => (
                <div key={trend.id} className={`bg-gradient-to-br ${trend.color}/20 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:scale-105 transition-all cursor-pointer`}>
                  <div className="flex items-center justify-between mb-4">
                    <TrendingUp className="w-8 h-8 text-white" />
                    <span className="text-2xl font-bold">{trend.popularity}%</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{trend.name}</h3>
                  <p className="text-sm text-gray-300 mb-4">{trend.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-400">+{trend.growth}% cette semaine</span>
                    <span className="text-gray-400">Populaire</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Stylist Recommendations */}
        {activeTab === 'ai-stylist' && (
          <div className="mb-12">
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30 mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">IA Styliste Personnel</h3>
                  <p className="text-gray-300">Recommandations basées sur vos goûts et la météo</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/10 rounded-xl p-4">
                  <h4 className="font-bold mb-2">🌡️ Look du jour</h4>
                  <p className="text-sm text-gray-300">Basé sur la météo de Paris</p>
                  <div className="mt-3 flex items-center space-x-2">
                    <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs">15°C</span>
                    <span className="bg-gray-500/20 text-gray-300 px-3 py-1 rounded-full text-xs">Nuageux</span>
                  </div>
                </div>
                
                <div className="bg-white/10 rounded-xl p-4">
                  <h4 className="font-bold mb-2">🎯 Match parfait</h4>
                  <p className="text-sm text-gray-300">95% de compatibilité avec vos goûts</p>
                  <div className="mt-3">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"></div>
                  </div>
                </div>
                
                <div className="bg-white/10 rounded-xl p-4">
                  <h4 className="font-bold mb-2">🔮 Prédiction tendance</h4>
                  <p className="text-sm text-gray-300">Ce style sera populaire dans 2 semaines</p>
                  <div className="mt-3">
                    <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-xs">+32% popularité</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Looks Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              {activeTab === 'discover' ? 'Découvrir' : 
               activeTab === 'wardrobe' ? 'Ma Garde-robe' : 'Looks recommandés'}
            </h2>
            <span className="text-gray-400">{looks.length} look(s)</span>
          </div>

          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {looks.map((look) => (
              <div key={look.id} className={`bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden hover:scale-105 transition-all cursor-pointer ${viewMode === 'list' ? 'flex items-center p-6' : 'p-6'}`}>
                {viewMode === 'grid' ? (
                  <>
                    <div className="w-full h-64 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl mb-4 flex items-center justify-center relative">
                      {getCategoryIcon(look.category)}
                      <div className="absolute top-3 right-3">
                        <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded-full text-xs font-bold">
                          {look.aiMatch}% match
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg mb-1">{look.name}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <span>{look.designer.name}</span>
                          {look.designer.verified && <span className="text-blue-400">✓</span>}
                        </div>
                      </div>
                      <span className="text-green-400 font-bold">€{look.price}</span>
                    </div>

                    <p className="text-sm text-gray-300 mb-4 line-clamp-2">{look.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {look.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{look.likes}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span>{look.views}</span>
                        </span>
                      </div>
                      <span className="capitalize text-xs">{look.category}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => toggleLike(look.id)}
                          className={`p-2 rounded-full transition-colors ${
                            look.isLiked ? 'text-pink-400' : 'text-gray-400 hover:text-pink-400'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${look.isLiked ? 'fill-current' : ''}`} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-blue-400 rounded-full transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => toggleFavorite(look.id)}
                          className={`p-2 rounded-full transition-colors ${
                            look.isFavorited ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-400'
                          }`}
                        >
                          <Star className={`w-4 h-4 ${look.isFavorited ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                      
                      <button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-4 py-2 rounded-full text-sm font-medium transition-all">
                        Essayer
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-6">
                      {getCategoryIcon(look.category)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg">{look.name}</h3>
                          <div className="flex items-center space-x-2 text-sm text-gray-400">
                            <span>{look.designer.name}</span>
                            {look.designer.verified && <span className="text-blue-400">✓</span>}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-green-400 font-bold">€{look.price}</div>
                          <div className="text-xs text-green-400">{look.aiMatch}% match</div>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-300 mb-3 line-clamp-1">{look.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className="flex items-center space-x-1">
                            <Heart className="w-3 h-3" />
                            <span>{look.likes}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Eye className="w-3 h-3" />
                            <span>{look.views}</span>
                          </span>
                          <span className="capitalize">{look.category}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => toggleLike(look.id)}
                            className={`p-2 rounded-full transition-colors ${
                              look.isLiked ? 'text-pink-400' : 'text-gray-400 hover:text-pink-400'
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${look.isLiked ? 'fill-current' : ''}`} />
                          </button>
                          
                          <button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-4 py-2 rounded-full text-sm font-medium transition-all">
                            Essayer
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Style Categories */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
          <div className="flex items-center space-x-3 mb-6">
            <Palette className="w-6 h-6 text-pink-400" />
            <h3 className="text-xl font-bold">Styles populaires</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { category: 'streetwear', label: 'Streetwear', count: 247, color: 'from-blue-500 to-indigo-500' },
              { category: 'luxury', label: 'Luxe', count: 156, color: 'from-yellow-500 to-orange-500' },
              { category: 'vintage', label: 'Vintage', count: 189, color: 'from-purple-500 to-pink-500' },
              { category: 'avant-garde', label: 'Avant-garde', count: 98, color: 'from-green-500 to-emerald-500' }
            ].map(({ category, label, count, color }) => (
              <div key={category} className={`bg-gradient-to-br ${color}/20 rounded-xl p-6 border border-white/20 hover:scale-105 transition-all cursor-pointer`}>
                <div className="flex items-center justify-between mb-4">
                  {getCategoryIcon(category)}
                  <span className="text-2xl font-bold">{count}</span>
                </div>
                <h4 className="font-bold text-lg mb-2">{label}</h4>
                <p className="text-sm text-gray-400">looks disponibles</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

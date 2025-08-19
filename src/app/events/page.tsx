'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, MapPin, Clock, Users, Star, Heart, Share2, Filter, Search, Plus, Ticket, Music, Shirt, TrendingUp, Grid, List, ChevronRight } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl?: string;
  category: 'music' | 'fashion' | 'culture';
  attendees: number;
  price: number;
  isFeatured: boolean;
  isLiked: boolean;
  isAttending: boolean;
  tags: string[];
  organizer: {
    name: string;
    verified: boolean;
  };
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'music' | 'fashion' | 'culture'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'popularity' | 'price'>('date');

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [events, selectedCategory, searchQuery, sortBy]);

  const loadEvents = async () => {
    try {
      const response = await fetch('http://localhost:3003/api/events');
      if (response.ok) {
        const data = await response.json();
        const eventsWithExtras = data.events.map((event: any) => ({
          ...event,
          isLiked: false,
          isAttending: false,
          tags: ['#culturapulse', '#music', '#fashion'],
          organizer: {
            name: 'CulturaPulse Events',
            verified: true
          }
        }));
        setEvents(eventsWithExtras);
      }
    } catch (error) {
      console.error('Failed to load events:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    let filtered = events;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(event => event.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort events
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'popularity':
          return b.attendees - a.attendees;
        case 'price':
          return a.price - b.price;
        default:
          return 0;
      }
    });

    setFilteredEvents(filtered);
  };

  const toggleLike = (eventId: number) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, isLiked: !event.isLiked }
        : event
    ));
  };

  const toggleAttending = (eventId: number) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { 
            ...event, 
            isAttending: !event.isAttending,
            attendees: event.isAttending ? event.attendees - 1 : event.attendees + 1
          }
        : event
    ));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'music': return <Music className="w-5 h-5 text-purple-400" />;
      case 'fashion': return <Shirt className="w-5 h-5 text-blue-400" />;
      case 'culture': return <Star className="w-5 h-5 text-green-400" />;
      default: return <Calendar className="w-5 h-5 text-pink-400" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'music': return 'from-purple-500/20 to-pink-500/20 border-purple-500/30';
      case 'fashion': return 'from-blue-500/20 to-indigo-500/20 border-blue-500/30';
      case 'culture': return 'from-green-500/20 to-emerald-500/20 border-green-500/30';
      default: return 'from-pink-500/20 to-rose-500/20 border-pink-500/30';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500 mb-4"></div>
          <p className="text-white text-xl">Chargement des événements...</p>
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
              <h1 className="text-xl font-semibold">🌟 Événements</h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher des événements..." 
                  className="bg-white/10 border border-white/20 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 w-64"
                />
              </div>
              <button className="flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-4 py-2 rounded-full transition-all">
                <Plus className="w-4 h-4" />
                <span className="hidden md:block text-sm">Créer Événement</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filters and Controls */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 mb-8">
          {/* Category Filters */}
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <div className="flex items-center space-x-1 bg-white/10 rounded-full p-1">
              {[
                { key: 'all', label: 'Tous', icon: Calendar },
                { key: 'music', label: 'Musique', icon: Music },
                { key: 'fashion', label: 'Mode', icon: Shirt },
                { key: 'culture', label: 'Culture', icon: Star }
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

          {/* View and Sort Controls */}
          <div className="flex items-center space-x-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="date">Trier par date</option>
              <option value="popularity">Trier par popularité</option>
              <option value="price">Trier par prix</option>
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

        {/* Featured Events Banner */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">⭐ Événements à la une</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredEvents.filter(event => event.isFeatured).slice(0, 2).map((event) => (
              <div key={event.id} className={`bg-gradient-to-br ${getCategoryColor(event.category)} backdrop-blur-xl rounded-2xl p-6 border hover:scale-105 transition-all cursor-pointer`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getCategoryIcon(event.category)}
                    <div>
                      <h3 className="text-xl font-bold">{event.title}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span>{event.organizer.name}</span>
                        {event.organizer.verified && <span className="text-blue-400">✓</span>}
                      </div>
                    </div>
                  </div>
                  <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-bold">Featured</span>
                </div>

                <p className="text-gray-300 mb-4 line-clamp-2">{event.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>{event.attendees} participants</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Ticket className="w-4 h-4 text-gray-400" />
                    <span>{event.price > 0 ? `€${event.price}` : 'Gratuit'}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => toggleLike(event.id)}
                      className={`p-2 rounded-full transition-colors ${
                        event.isLiked ? 'text-pink-400' : 'text-gray-400 hover:text-pink-400'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${event.isLiked ? 'fill-current' : ''}`} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-blue-400 rounded-full transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => toggleAttending(event.id)}
                    className={`px-6 py-2 rounded-full font-medium transition-all ${
                      event.isAttending 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                        : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600'
                    }`}
                  >
                    {event.isAttending ? 'Inscrit' : 'Participer'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Events Grid/List */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Tous les événements</h2>
            <span className="text-gray-400">{filteredEvents.length} événement(s) trouvé(s)</span>
          </div>

          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredEvents.map((event) => (
              <div key={event.id} className={`bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden hover:scale-105 transition-all cursor-pointer ${viewMode === 'list' ? 'flex items-center p-4' : 'p-6'}`}>
                {viewMode === 'grid' ? (
                  <>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        {getCategoryIcon(event.category)}
                        <span className="text-xs text-gray-400 capitalize">{event.category}</span>
                      </div>
                      {event.isFeatured && <Star className="w-4 h-4 text-yellow-400 fill-current" />}
                    </div>

                    <h3 className="font-bold text-lg mb-2 line-clamp-2">{event.title}</h3>
                    <p className="text-sm text-gray-400 mb-4 line-clamp-3">{event.description}</p>

                    <div className="space-y-2 text-sm text-gray-400 mb-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span className="line-clamp-1">{event.location}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span>{event.attendees}</span>
                        </div>
                        <span className={`font-bold ${event.price > 0 ? 'text-green-400' : 'text-blue-400'}`}>
                          {event.price > 0 ? `€${event.price}` : 'Gratuit'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => toggleLike(event.id)}
                          className={`p-2 rounded-full transition-colors ${
                            event.isLiked ? 'text-pink-400' : 'text-gray-400 hover:text-pink-400'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${event.isLiked ? 'fill-current' : ''}`} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-blue-400 rounded-full transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => toggleAttending(event.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          event.isAttending 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600'
                        }`}
                      >
                        {event.isAttending ? 'Inscrit' : 'Participer'}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center space-x-4 flex-1">
                      <div className={`w-16 h-16 bg-gradient-to-br ${getCategoryColor(event.category).split(' ')[0]} ${getCategoryColor(event.category).split(' ')[1]} rounded-xl flex items-center justify-center`}>
                        {getCategoryIcon(event.category)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-bold text-lg">{event.title}</h3>
                          {event.isFeatured && <Star className="w-4 h-4 text-yellow-400 fill-current" />}
                        </div>
                        <p className="text-sm text-gray-400 mb-2 line-clamp-1">{event.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-400">
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{new Date(event.date).toLocaleDateString()}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{event.location}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{event.attendees}</span>
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className={`font-bold ${event.price > 0 ? 'text-green-400' : 'text-blue-400'}`}>
                            {event.price > 0 ? `€${event.price}` : 'Gratuit'}
                          </div>
                          <div className="text-xs text-gray-400">{event.category}</div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => toggleLike(event.id)}
                            className={`p-2 rounded-full transition-colors ${
                              event.isLiked ? 'text-pink-400' : 'text-gray-400 hover:text-pink-400'
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${event.isLiked ? 'fill-current' : ''}`} />
                          </button>
                          
                          <button 
                            onClick={() => toggleAttending(event.id)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                              event.isAttending 
                                ? 'bg-green-500/20 text-green-400' 
                                : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600'
                            }`}
                          >
                            {event.isAttending ? 'Inscrit' : 'Participer'}
                          </button>
                          
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Categories Overview */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-green-400" />
            <h3 className="text-xl font-bold">Tendances par catégorie</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { category: 'music', label: 'Musique', count: events.filter(e => e.category === 'music').length, color: 'from-purple-500 to-pink-500' },
              { category: 'fashion', label: 'Mode', count: events.filter(e => e.category === 'fashion').length, color: 'from-blue-500 to-indigo-500' },
              { category: 'culture', label: 'Culture', count: events.filter(e => e.category === 'culture').length, color: 'from-green-500 to-emerald-500' }
            ].map(({ category, label, count, color }) => (
              <div key={category} className={`bg-gradient-to-br ${color}/20 rounded-xl p-6 border border-white/20 hover:scale-105 transition-all cursor-pointer`}>
                <div className="flex items-center justify-between mb-4">
                  {getCategoryIcon(category)}
                  <span className="text-2xl font-bold">{count}</span>
                </div>
                <h4 className="font-bold text-lg mb-2">{label}</h4>
                <p className="text-sm text-gray-400">événements cette semaine</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

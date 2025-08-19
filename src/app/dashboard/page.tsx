'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Music, Shirt, Users, TrendingUp, Heart, MessageCircle, Calendar, Settings, User, Bell, Search, Play, Pause, SkipForward, Volume2, Star, MapPin, Clock, Trophy, Zap } from 'lucide-react';

interface Stats {
  users: number;
  events: number;
  posts: number;
  recommendations: number;
}

interface Track {
  title: string;
  artist: string;
  genre: string;
  match: number;
}

interface Post {
  id: number;
  author: { name: string };
  content: string;
  type: string;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
}

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  attendees: number;
  price: number;
  isFeatured: boolean;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({ users: 0, events: 0, posts: 0, recommendations: 0 });
  const [tracks, setTracks] = useState<Track[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load from our working backend
      const [statsRes, tracksRes, postsRes, eventsRes] = await Promise.all([
        fetch('http://localhost:3003/api/stats'),
        fetch('http://localhost:3003/api/recommendations'),
        fetch('http://localhost:3003/api/social/feed'),
        fetch('http://localhost:3003/api/events')
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (tracksRes.ok) {
        const data = await tracksRes.json();
        setTracks(data.tracks || []);
        if (data.tracks?.length > 0) setCurrentTrack(data.tracks[0]);
      }
      if (postsRes.ok) {
        const data = await postsRes.json();
        setPosts(data.posts || []);
      }
      if (eventsRes.ok) {
        const data = await eventsRes.json();
        setEvents(data.events || []);
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500 mb-4"></div>
          <p className="text-white text-xl">Chargement du dashboard...</p>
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
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                🎭 CulturaPulse
              </Link>
              <div className="hidden md:flex items-center space-x-2 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
                <Zap className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-sm font-medium">IA Active</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Rechercher..." 
                  className="bg-white/10 border border-white/20 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <button className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-pink-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">3</span>
              </button>
              <Link href="/profile" className="flex items-center space-x-2 hover:bg-white/10 rounded-full px-3 py-2 transition-colors">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full"></div>
                <span className="hidden md:block text-sm font-medium">Mon Profil</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Utilisateurs</p>
                <p className="text-3xl font-bold text-blue-400">{stats.users}</p>
              </div>
              <Users className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Événements</p>
                <p className="text-3xl font-bold text-green-400">{stats.events}</p>
              </div>
              <Calendar className="w-8 h-8 text-green-400" />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Posts</p>
                <p className="text-3xl font-bold text-purple-400">{stats.posts}</p>
              </div>
              <MessageCircle className="w-8 h-8 text-purple-400" />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Tracks IA</p>
                <p className="text-3xl font-bold text-pink-400">{stats.recommendations}</p>
              </div>
              <Music className="w-8 h-8 text-pink-400" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Music Player & Recommendations */}
          <div className="lg:col-span-2 space-y-6">
            {/* Now Playing */}
            {currentTrack && (
              <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-xl rounded-2xl p-6 border border-pink-500/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-pink-400">🎵 En Cours</h3>
                  <div className="flex items-center space-x-2">
                    <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full">{currentTrack.match}% match</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-xl flex items-center justify-center">
                      <Music className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{currentTrack.title}</h4>
                      <p className="text-gray-400">{currentTrack.artist} • {currentTrack.genre}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                      <SkipForward className="w-5 h-5 transform rotate-180" />
                    </button>
                    <button 
                      onClick={togglePlay}
                      className="p-3 bg-pink-500 hover:bg-pink-600 rounded-full transition-colors"
                    >
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                    </button>
                    <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                      <SkipForward className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Recommendations */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">🎵 Recommandations IA</h3>
                <Link href="/music" className="text-pink-400 hover:text-pink-300 text-sm font-medium">
                  Voir tout →
                </Link>
              </div>
              
              <div className="space-y-3">
                {tracks.slice(0, 4).map((track, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                    onClick={() => setCurrentTrack(track)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
                        <Music className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">{track.title}</p>
                        <p className="text-sm text-gray-400">{track.artist} • {track.genre}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-green-400 text-sm">{track.match}%</span>
                      <button className="p-1 hover:bg-white/10 rounded">
                        <Play className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Feed */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">👥 Feed Social</h3>
                <Link href="/social" className="text-pink-400 hover:text-pink-300 text-sm font-medium">
                  Voir tout →
                </Link>
              </div>
              
              <div className="space-y-4">
                {posts.slice(0, 3).map((post) => (
                  <div key={post.id} className="p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                      <div>
                        <p className="font-medium">{post.author.name}</p>
                        <p className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <p className="text-sm mb-3">{post.content}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <span className="flex items-center space-x-1">
                        <Heart className="w-4 h-4" />
                        <span>{post.likesCount}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.commentsCount}</span>
                      </span>
                      <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">{post.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-4">⚡ Actions Rapides</h3>
              <div className="space-y-3">
                <Link href="/music" className="flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl hover:from-purple-500/30 hover:to-pink-500/30 transition-all">
                  <Music className="w-5 h-5 text-purple-400" />
                  <span>Nouvelle Playlist</span>
                </Link>
                <Link href="/fashion" className="flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-xl hover:from-blue-500/30 hover:to-indigo-500/30 transition-all">
                  <Shirt className="w-5 h-5 text-blue-400" />
                  <span>Look du Jour</span>
                </Link>
                <Link href="/events" className="flex items-center space-x-3 p-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl hover:from-green-500/30 hover:to-emerald-500/30 transition-all">
                  <Calendar className="w-5 h-5 text-green-400" />
                  <span>Créer Événement</span>
                </Link>
                <Link href="/social" className="flex items-center space-x-3 p-3 bg-gradient-to-r from-pink-500/20 to-rose-500/20 rounded-xl hover:from-pink-500/30 hover:to-rose-500/30 transition-all">
                  <Users className="w-5 h-5 text-pink-400" />
                  <span>Nouveau Post</span>
                </Link>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">🌟 Événements</h3>
                <Link href="/events" className="text-pink-400 hover:text-pink-300 text-sm font-medium">
                  Voir tout →
                </Link>
              </div>
              
              <div className="space-y-3">
                {events.slice(0, 3).map((event) => (
                  <div key={event.id} className="p-3 bg-white/5 rounded-xl">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{event.title}</h4>
                      {event.isFeatured && <Star className="w-4 h-4 text-yellow-400" />}
                    </div>
                    <div className="text-xs text-gray-400 space-y-1">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>👥 {event.attendees}</span>
                        <span className="text-green-400">€{event.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Menu */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-4">📱 Navigation</h3>
              <div className="space-y-2">
                <Link href="/profile" className="flex items-center space-x-3 p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <User className="w-5 h-5 text-blue-400" />
                  <span>Mon Profil</span>
                </Link>
                <Link href="/settings" className="flex items-center space-x-3 p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Settings className="w-5 h-5 text-gray-400" />
                  <span>Paramètres</span>
                </Link>
                <Link href="/analytics" className="flex items-center space-x-3 p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  <span>Analytics</span>
                </Link>
                <Link href="/achievements" className="flex items-center space-x-3 p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                  <span>Achievements</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

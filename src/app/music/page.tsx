'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Music, Play, Pause, SkipForward, Volume2, Heart, Share2, Plus, Search, Filter, Shuffle, Repeat, Download, List, Grid, Clock, TrendingUp, Mic, Album, Radio, Headphones } from 'lucide-react';

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  genre: string;
  match: number;
  isLiked: boolean;
  isPlaying: boolean;
  coverUrl?: string;
  audioUrl?: string;
}

interface Playlist {
  id: string;
  name: string;
  description: string;
  tracks: Track[];
  genre: string;
  totalDuration: string;
  createdBy: string;
  isLiked: boolean;
  plays: number;
  coverUrl?: string;
}

export default function MusicPage() {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(180);
  const [volume, setVolume] = useState(75);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState<'discover' | 'playlists' | 'radio' | 'trending'>('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMusicData();
    // Simulate progress for demo
    const interval = setInterval(() => {
      if (isPlaying && currentTime < duration) {
        setCurrentTime(prev => prev + 1);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, currentTime, duration]);

  const loadMusicData = async () => {
    try {
      const response = await fetch('http://localhost:3003/api/recommendations');
      if (response.ok) {
        const data = await response.json();
        
        // Create playlists from recommendations
        const aiPlaylist: Playlist = {
          id: '1',
          name: 'IA Découvertes',
          description: 'Recommandations personnalisées par intelligence artificielle',
          genre: 'Mixed',
          totalDuration: '3h 24min',
          createdBy: 'CulturaPulse IA',
          isLiked: false,
          plays: 1247,
          tracks: data.tracks.map((track: any, index: number) => ({
            id: `track-${index}`,
            title: track.title,
            artist: track.artist,
            album: 'Single',
            duration: `${Math.floor(Math.random() * 3) + 2}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
            genre: track.genre,
            match: track.match,
            isLiked: false,
            isPlaying: false
          }))
        };

        const trendingPlaylist: Playlist = {
          id: '2',
          name: 'Tendances 2025',
          description: 'Les hits qui font vibrer la planète',
          genre: 'Pop/Electronic',
          totalDuration: '2h 45min',
          createdBy: 'CulturaPulse',
          isLiked: true,
          plays: 3891,
          tracks: [
            { id: 't1', title: 'Neon Dreams', artist: 'Synthwave Collective', album: 'Future Nights', duration: '3:45', genre: 'Synthwave', match: 98, isLiked: true, isPlaying: false },
            { id: 't2', title: 'Digital Hearts', artist: 'Cyber Romance', album: 'Love.exe', duration: '4:12', genre: 'Electropop', match: 95, isLiked: false, isPlaying: false },
            { id: 't3', title: 'City Lights', artist: 'Urban Pulse', album: 'Midnight City', duration: '3:28', genre: 'Electronic', match: 92, isLiked: true, isPlaying: false }
          ]
        };

        setPlaylists([aiPlaylist, trendingPlaylist]);
        if (aiPlaylist.tracks.length > 0) {
          setCurrentTrack(aiPlaylist.tracks[0]);
        }
      }
    } catch (error) {
      console.error('Failed to load music data:', error);
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (currentTrack) {
      setPlaylists(prev => prev.map(playlist => ({
        ...playlist,
        tracks: playlist.tracks.map(track => ({
          ...track,
          isPlaying: track.id === currentTrack.id ? !isPlaying : false
        }))
      })));
    }
  };

  const playTrack = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    setCurrentTime(0);
  };

  const likeTrack = (trackId: string) => {
    setPlaylists(prev => prev.map(playlist => ({
      ...playlist,
      tracks: playlist.tracks.map(track => 
        track.id === trackId ? { ...track, isLiked: !track.isLiked } : track
      )
    })));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500 mb-4"></div>
          <p className="text-white text-xl">Chargement de votre musique...</p>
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
              <h1 className="text-xl font-semibold">🎵 Musique</h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher artistes, titres..." 
                  className="bg-white/10 border border-white/20 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 w-64"
                />
              </div>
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
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 mb-8 bg-white/10 rounded-full p-1">
          {[
            { key: 'discover', label: 'Découvrir', icon: TrendingUp },
            { key: 'playlists', label: 'Mes Playlists', icon: Music },
            { key: 'radio', label: 'Radio IA', icon: Radio },
            { key: 'trending', label: 'Tendances', icon: Headphones }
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

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Playlists Grid/List */}
            {activeTab === 'playlists' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Vos Playlists</h2>
                  <button className="flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-4 py-2 rounded-full transition-all">
                    <Plus className="w-4 h-4" />
                    <span>Nouvelle Playlist</span>
                  </button>
                </div>

                <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-4'}>
                  {playlists.map((playlist) => (
                    <div key={playlist.id} className={`bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden hover:scale-105 transition-all cursor-pointer ${viewMode === 'list' ? 'flex items-center p-4' : 'p-6'}`}>
                      {viewMode === 'grid' ? (
                        <>
                          <div className="w-full h-48 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl mb-4 flex items-center justify-center">
                            <Music className="w-16 h-16 text-white" />
                          </div>
                          <h3 className="font-bold text-lg mb-2">{playlist.name}</h3>
                          <p className="text-sm text-gray-400 mb-3">{playlist.description}</p>
                          <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                            <span>{playlist.tracks.length} titres</span>
                            <span>{playlist.totalDuration}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button 
                              onClick={() => playTrack(playlist.tracks[0])}
                              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 py-2 rounded-full font-medium transition-all flex items-center justify-center space-x-2"
                            >
                              <Play className="w-4 h-4" />
                              <span>Écouter</span>
                            </button>
                            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                              <Heart className={`w-4 h-4 ${playlist.isLiked ? 'fill-current text-pink-400' : 'text-gray-400'}`} />
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                            <Music className="w-8 h-8 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-lg">{playlist.name}</h3>
                            <p className="text-sm text-gray-400">{playlist.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-400 mt-1">
                              <span>{playlist.tracks.length} titres</span>
                              <span>{playlist.totalDuration}</span>
                              <span>{playlist.plays.toLocaleString()} lectures</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button 
                              onClick={() => playTrack(playlist.tracks[0])}
                              className="p-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 rounded-full transition-all"
                            >
                              <Play className="w-5 h-5" />
                            </button>
                            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                              <Heart className={`w-4 h-4 ${playlist.isLiked ? 'fill-current text-pink-400' : 'text-gray-400'}`} />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Discover Tab */}
            {activeTab === 'discover' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">🎯 Recommandations IA</h2>
                  <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
                        <Mic className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">Mix personnalisé</h3>
                        <p className="text-gray-400">Basé sur vos goûts musicaux</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {playlists[0]?.tracks.slice(0, 5).map((track) => (
                        <div key={track.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                          <div className="flex items-center space-x-3">
                            <button 
                              onClick={() => playTrack(track)}
                              className="p-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 rounded-full transition-all"
                            >
                              {currentTrack?.id === track.id && isPlaying ? 
                                <Pause className="w-4 h-4" /> : 
                                <Play className="w-4 h-4" />
                              }
                            </button>
                            <div>
                              <p className="font-medium">{track.title}</p>
                              <p className="text-sm text-gray-400">{track.artist} • {track.album}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-4">
                            <span className="text-green-400 text-sm">{track.match}% match</span>
                            <span className="text-sm text-gray-400">{track.duration}</span>
                            <button 
                              onClick={() => likeTrack(track.id)}
                              className="p-1 hover:bg-white/10 rounded transition-colors"
                            >
                              <Heart className={`w-4 h-4 ${track.isLiked ? 'fill-current text-pink-400' : 'text-gray-400'}`} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-6">📈 Genres populaires</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['Electronic', 'Indie Rock', 'Synthwave', 'Hip-Hop'].map((genre, index) => (
                      <div key={genre} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:scale-105 transition-all cursor-pointer text-center">
                        <div className={`w-16 h-16 bg-gradient-to-br ${['from-purple-400 to-pink-400', 'from-blue-400 to-indigo-400', 'from-green-400 to-emerald-400', 'from-orange-400 to-red-400'][index]} rounded-xl mx-auto mb-4 flex items-center justify-center`}>
                          <Music className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-bold">{genre}</h3>
                        <p className="text-sm text-gray-400 mt-1">{Math.floor(Math.random() * 500) + 100} titres</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Now Playing */}
            {currentTrack && (
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                <h3 className="text-lg font-bold mb-4">🎵 En cours</h3>
                
                <div className="w-full h-48 bg-gradient-to-br from-pink-400 to-purple-500 rounded-xl mb-4 flex items-center justify-center">
                  <Album className="w-16 h-16 text-white" />
                </div>
                
                <div className="text-center mb-4">
                  <h4 className="font-bold text-lg">{currentTrack.title}</h4>
                  <p className="text-gray-400">{currentTrack.artist}</p>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-400 mb-2">
                    <span>{formatTime(currentTime)}</span>
                    <div className="flex-1 bg-white/20 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${(currentTime / duration) * 100}%` }}
                      />
                    </div>
                    <span>{currentTrack.duration}</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <Shuffle className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <SkipForward className="w-5 h-5 transform rotate-180" />
                  </button>
                  <button 
                    onClick={togglePlay}
                    className="p-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 rounded-full transition-all"
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </button>
                  <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <SkipForward className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <Repeat className="w-5 h-5" />
                  </button>
                </div>

                {/* Volume */}
                <div className="flex items-center space-x-3">
                  <Volume2 className="w-5 h-5 text-gray-400" />
                  <div className="flex-1 bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full"
                      style={{ width: `${volume}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-400">{volume}%</span>
                </div>
              </div>
            )}

            {/* Queue */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-bold mb-4">📝 File d'attente</h3>
              <div className="space-y-3">
                {playlists[0]?.tracks.slice(1, 4).map((track, index) => (
                  <div key={track.id} className="flex items-center space-x-3 p-2 hover:bg-white/5 rounded-lg transition-colors cursor-pointer">
                    <span className="text-sm text-gray-400 w-6">{index + 2}</span>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{track.title}</p>
                      <p className="text-xs text-gray-400">{track.artist}</p>
                    </div>
                    <span className="text-xs text-gray-400">{track.duration}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-bold mb-4">⚡ Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 rounded-xl transition-all">
                  <Download className="w-5 h-5 text-purple-400" />
                  <span>Télécharger</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30 rounded-xl transition-all">
                  <Share2 className="w-5 h-5 text-green-400" />
                  <span>Partager</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 hover:from-blue-500/30 hover:to-indigo-500/30 rounded-xl transition-all">
                  <Plus className="w-5 h-5 text-blue-400" />
                  <span>Ajouter à playlist</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

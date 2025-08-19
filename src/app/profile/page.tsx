'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { User, Settings, Heart, Music, Shirt, Calendar, TrendingUp, Award, Edit3, Camera, MapPin, Globe, Mail, Phone, Instagram, Twitter, Facebook, Share2, MoreHorizontal } from 'lucide-react';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  bio: string;
  location: string;
  website: string;
  avatar: string;
  coverImage: string;
  followers: number;
  following: number;
  posts: number;
  joinedDate: string;
  verified: boolean;
  subscriptionStatus: string;
}

interface Activity {
  id: string;
  type: 'playlist' | 'look' | 'post' | 'event';
  title: string;
  description: string;
  date: string;
  likes: number;
  comments: number;
  image?: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    id: '1',
    name: 'Marie Dubois',
    email: 'marie@culturapulse.com',
    bio: 'Passionnée de musique électronique et de streetwear. Toujours à la recherche des dernières tendances culturelles. ✨',
    location: 'Paris, France',
    website: 'marie-dubois.com',
    avatar: '',
    coverImage: '',
    followers: 1247,
    following: 389,
    posts: 67,
    joinedDate: 'Janvier 2024',
    verified: true,
    subscriptionStatus: 'Premium'
  });

  const [activities, setActivities] = useState<Activity[]>([
    {
      id: '1',
      type: 'playlist',
      title: 'Midnight Vibes',
      description: 'Nouvelle playlist électronique créée par IA',
      date: '2 heures',
      likes: 34,
      comments: 8
    },
    {
      id: '2',
      type: 'look',
      title: 'Urban Chic',
      description: 'Look streetwear parfait pour les soirées',
      date: '1 jour',
      likes: 67,
      comments: 12
    },
    {
      id: '3',
      type: 'post',
      title: 'Concert incroyable !',
      description: 'Amazing set de Daft Punk hier soir au Zénith',
      date: '3 jours',
      likes: 142,
      comments: 28
    },
    {
      id: '4',
      type: 'event',
      title: 'Festival Jazz Paris 2025',
      description: 'Participe à cet événement culturel exceptionnel',
      date: '1 semaine',
      likes: 89,
      comments: 15
    }
  ]);

  const [activeTab, setActiveTab] = useState<'posts' | 'playlists' | 'looks' | 'events'>('posts');
  const [isEditing, setIsEditing] = useState(false);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'playlist': return <Music className="w-5 h-5 text-purple-400" />;
      case 'look': return <Shirt className="w-5 h-5 text-blue-400" />;
      case 'event': return <Calendar className="w-5 h-5 text-green-400" />;
      default: return <Heart className="w-5 h-5 text-pink-400" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'playlist': return 'from-purple-500/20 to-pink-500/20 border-purple-500/30';
      case 'look': return 'from-blue-500/20 to-indigo-500/20 border-blue-500/30';
      case 'event': return 'from-green-500/20 to-emerald-500/20 border-green-500/30';
      default: return 'from-pink-500/20 to-rose-500/20 border-pink-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              🎭 CulturaPulse
            </Link>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-colors">
                <Share2 className="w-4 h-4" />
                <span className="text-sm">Partager</span>
              </button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <div className="relative h-64 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
        <div className="absolute inset-0 bg-black/20"></div>
        <button className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 p-2 rounded-full transition-colors">
          <Camera className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Profile Info */}
        <div className="relative -mt-16 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-end space-y-4 md:space-y-0 md:space-x-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full border-4 border-white/20 flex items-center justify-center text-4xl font-bold">
                {profile.name.charAt(0)}
              </div>
              <button className="absolute bottom-2 right-2 bg-pink-500 hover:bg-pink-600 p-2 rounded-full transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>

            {/* Profile Details */}
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl font-bold">{profile.name}</h1>
                {profile.verified && (
                  <div className="bg-blue-500 p-1 rounded-full">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                )}
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-3 py-1 rounded-full text-sm font-bold">
                  {profile.subscriptionStatus}
                </span>
              </div>

              <p className="text-gray-300 mb-4 max-w-2xl">{profile.bio}</p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Globe className="w-4 h-4" />
                  <span>{profile.website}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Membre depuis {profile.joinedDate}</span>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-sm">
                <div className="text-center">
                  <div className="font-bold text-xl">{profile.followers.toLocaleString()}</div>
                  <div className="text-gray-400">Abonnés</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-xl">{profile.following.toLocaleString()}</div>
                  <div className="text-gray-400">Abonnements</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-xl">{profile.posts}</div>
                  <div className="text-gray-400">Publications</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-6 py-3 rounded-full transition-all"
              >
                <Edit3 className="w-4 h-4" />
                <span>Modifier le profil</span>
              </button>
              <Link href="/settings" className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full transition-colors">
                <Settings className="w-4 h-4" />
                <span>Paramètres</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center space-x-4 mb-8">
          <button className="flex items-center space-x-2 bg-gradient-to-r from-pink-500/20 to-red-500/20 hover:from-pink-500/30 hover:to-red-500/30 px-4 py-2 rounded-full border border-pink-500/30 transition-all">
            <Instagram className="w-4 h-4" />
            <span className="text-sm">Instagram</span>
          </button>
          <button className="flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 hover:from-blue-500/30 hover:to-cyan-500/30 px-4 py-2 rounded-full border border-blue-500/30 transition-all">
            <Twitter className="w-4 h-4" />
            <span className="text-sm">Twitter</span>
          </button>
          <button className="flex items-center space-x-2 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 hover:from-blue-600/30 hover:to-indigo-600/30 px-4 py-2 rounded-full border border-blue-600/30 transition-all">
            <Facebook className="w-4 h-4" />
            <span className="text-sm">Facebook</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-1 mb-8 bg-white/10 rounded-full p-1">
          {(['posts', 'playlists', 'looks', 'events'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-full transition-all capitalize ${
                activeTab === tab 
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium' 
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab === 'posts' ? 'Publications' : tab === 'playlists' ? 'Playlists' : tab === 'looks' ? 'Looks' : 'Événements'}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {activities.map((activity) => (
            <div 
              key={activity.id} 
              className={`bg-gradient-to-br ${getActivityColor(activity.type)} backdrop-blur-xl rounded-2xl p-6 border hover:scale-105 transition-all cursor-pointer`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getActivityIcon(activity.type)}
                  <div>
                    <h3 className="font-bold">{activity.title}</h3>
                    <p className="text-sm text-gray-400">{activity.description}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{activity.date}</span>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-400">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center space-x-1">
                    <Heart className="w-4 h-4" />
                    <span>{activity.likes}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{activity.comments}</span>
                  </span>
                </div>
                <button className="text-pink-400 hover:text-pink-300 font-medium">
                  Voir plus →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-3 mb-4">
              <TrendingUp className="w-8 h-8 text-green-400" />
              <div>
                <h3 className="font-bold text-lg">Analytics</h3>
                <p className="text-sm text-gray-400">Vues ce mois</p>
              </div>
            </div>
            <div className="text-3xl font-bold text-green-400 mb-2">24.7k</div>
            <div className="text-sm text-green-400">+12% vs mois dernier</div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-3 mb-4">
              <Heart className="w-8 h-8 text-pink-400" />
              <div>
                <h3 className="font-bold text-lg">Engagement</h3>
                <p className="text-sm text-gray-400">Likes totaux</p>
              </div>
            </div>
            <div className="text-3xl font-bold text-pink-400 mb-2">1.2k</div>
            <div className="text-sm text-pink-400">+8% vs mois dernier</div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-3 mb-4">
              <Award className="w-8 h-8 text-yellow-400" />
              <div>
                <h3 className="font-bold text-lg">Achievements</h3>
                <p className="text-sm text-gray-400">Badges gagnés</p>
              </div>
            </div>
            <div className="text-3xl font-bold text-yellow-400 mb-2">17</div>
            <div className="text-sm text-yellow-400">Nouveau cette semaine</div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-2xl border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Modifier le profil</h2>
              <button 
                onClick={() => setIsEditing(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nom</label>
                <input 
                  type="text" 
                  defaultValue={profile.name}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea 
                  rows={3}
                  defaultValue={profile.bio}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Localisation</label>
                  <input 
                    type="text" 
                    defaultValue={profile.location}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Site web</label>
                  <input 
                    type="url" 
                    defaultValue={profile.website}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 mt-6">
              <button className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 py-3 rounded-lg font-medium transition-all">
                Sauvegarder
              </button>
              <button 
                onClick={() => setIsEditing(false)}
                className="flex-1 bg-white/10 hover:bg-white/20 py-3 rounded-lg font-medium transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Users, Heart, MessageCircle, Share2, Plus, Search, Filter, Send, Image, Music, Shirt, Calendar, Camera, Video, Smile, MoreHorizontal, Bookmark, Eye, TrendingUp } from 'lucide-react';

interface Post {
  id: number;
  author: {
    name: string;
    avatar: string;
    verified: boolean;
    followers: number;
  };
  content: string;
  type: 'Playlist' | 'Look' | 'Event' | 'Post';
  attachedData?: any;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  viewsCount: number;
  createdAt: string;
  isLiked: boolean;
  isBookmarked: boolean;
  images?: string[];
  hashtags?: string[];
}

interface Comment {
  id: number;
  author: { name: string; avatar: string };
  content: string;
  likesCount: number;
  createdAt: string;
  isLiked: boolean;
}

export default function SocialPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState('');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [filter, setFilter] = useState<'all' | 'playlist' | 'look' | 'event'>('all');

  useEffect(() => {
    loadSocialFeed();
  }, []);

  const loadSocialFeed = async () => {
    try {
      const response = await fetch('http://localhost:3003/api/social/feed');
      if (response.ok) {
        const data = await response.json();
        setPosts(data.posts.map((post: any) => ({
          ...post,
          isLiked: false,
          isBookmarked: false,
          sharesCount: Math.floor(Math.random() * 20),
          viewsCount: Math.floor(Math.random() * 500) + 100,
          hashtags: post.type === 'Playlist' ? ['#music', '#ai', '#playlist'] : ['#fashion', '#streetwear', '#style']
        })));
      }
    } catch (error) {
      console.error('Failed to load social feed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isLiked: !post.isLiked, likesCount: post.isLiked ? post.likesCount - 1 : post.likesCount + 1 }
        : post
    ));
  };

  const handleBookmark = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isBookmarked: !post.isBookmarked }
        : post
    ));
  };

  const handleCreatePost = () => {
    if (newPost.trim()) {
      const post: Post = {
        id: Date.now(),
        author: {
          name: 'Vous',
          avatar: '',
          verified: true,
          followers: 247
        },
        content: newPost,
        type: 'Post',
        likesCount: 0,
        commentsCount: 0,
        sharesCount: 0,
        viewsCount: 0,
        createdAt: new Date().toISOString(),
        isLiked: false,
        isBookmarked: false,
        hashtags: ['#culturapulse', '#nouveau']
      };
      setPosts([post, ...posts]);
      setNewPost('');
    }
  };

  const getPostIcon = (type: string) => {
    switch (type) {
      case 'Playlist': return <Music className="w-4 h-4 text-purple-400" />;
      case 'Look': return <Shirt className="w-4 h-4 text-blue-400" />;
      case 'Event': return <Calendar className="w-4 h-4 text-green-400" />;
      default: return <MessageCircle className="w-4 h-4 text-pink-400" />;
    }
  };

  const filteredPosts = filter === 'all' ? posts : posts.filter(post => post.type.toLowerCase() === filter);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500 mb-4"></div>
          <p className="text-white text-xl">Chargement du feed social...</p>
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
              <h1 className="text-xl font-semibold">👥 Feed Social</h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Rechercher des posts..." 
                  className="bg-white/10 border border-white/20 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <button className="flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-4 py-2 rounded-full transition-all">
                <Plus className="w-4 h-4" />
                <span className="hidden md:block text-sm">Nouveau Post</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Create Post */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 mb-8">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center font-bold">
              V
            </div>
            <div className="flex-1">
              <textarea 
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Quoi de neuf dans la culture ?"
                rows={3}
                className="w-full bg-transparent border-none outline-none resize-none text-lg placeholder-gray-400"
              />
              
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-2 text-gray-400 hover:text-pink-400 transition-colors">
                    <Image className="w-5 h-5" />
                    <span className="text-sm">Photo</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-400 hover:text-purple-400 transition-colors">
                    <Video className="w-5 h-5" />
                    <span className="text-sm">Vidéo</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors">
                    <Music className="w-5 h-5" />
                    <span className="text-sm">Playlist</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors">
                    <Shirt className="w-5 h-5" />
                    <span className="text-sm">Look</span>
                  </button>
                </div>
                
                <button 
                  onClick={handleCreatePost}
                  disabled={!newPost.trim()}
                  className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-2 rounded-full font-medium transition-all"
                >
                  Publier
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2 mb-8">
          <Filter className="w-5 h-5 text-gray-400" />
          <div className="flex items-center space-x-1 bg-white/10 rounded-full p-1">
            {[
              { key: 'all', label: 'Tout', icon: Users },
              { key: 'playlist', label: 'Playlists', icon: Music },
              { key: 'look', label: 'Looks', icon: Shirt },
              { key: 'event', label: 'Événements', icon: Calendar }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                  filter === key 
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

        {/* Posts Feed */}
        <div className="space-y-6">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden">
              {/* Post Header */}
              <div className="p-6 pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center font-bold">
                      {post.author.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold">{post.author.name}</span>
                        {post.author.verified && (
                          <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                        )}
                        <span className="text-xs text-gray-400">• {post.author.followers} abonnés</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-gray-400">
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <div className="flex items-center space-x-1">
                          {getPostIcon(post.type)}
                          <span>{post.type}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>

                {/* Post Content */}
                <p className="text-white mb-4">{post.content}</p>

                {/* Hashtags */}
                {post.hashtags && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.hashtags.map((tag, index) => (
                      <span key={index} className="text-pink-400 text-sm hover:text-pink-300 cursor-pointer">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Attached Content Preview */}
                {post.type === 'Playlist' && post.attachedData && (
                  <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-4 border border-purple-500/30 mb-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <Music className="w-6 h-6 text-purple-400" />
                      <div>
                        <h4 className="font-semibold">{post.attachedData.playlist?.name || 'Playlist IA'}</h4>
                        <p className="text-sm text-gray-400">{post.attachedData.playlist?.genre || 'Musique'}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-300">3 tracks • Créée par IA</p>
                  </div>
                )}

                {post.type === 'Look' && post.attachedData && (
                  <div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-xl p-4 border border-blue-500/30 mb-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <Shirt className="w-6 h-6 text-blue-400" />
                      <div>
                        <h4 className="font-semibold">{post.attachedData.look?.name || 'Look IA'}</h4>
                        <p className="text-sm text-gray-400">{post.attachedData.look?.style || 'Streetwear'}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-300">{post.attachedData.look?.price || '€120'} • Style personnalisé</p>
                  </div>
                )}
              </div>

              {/* Post Actions */}
              <div className="px-6 py-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <button 
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center space-x-2 transition-colors ${
                        post.isLiked ? 'text-pink-400' : 'text-gray-400 hover:text-pink-400'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                      <span className="text-sm">{post.likesCount}</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm">{post.commentsCount}</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors">
                      <Share2 className="w-5 h-5" />
                      <span className="text-sm">{post.sharesCount}</span>
                    </button>
                    
                    <div className="flex items-center space-x-2 text-gray-400">
                      <Eye className="w-5 h-5" />
                      <span className="text-sm">{post.viewsCount}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleBookmark(post.id)}
                    className={`p-2 rounded-full transition-colors ${
                      post.isBookmarked ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-400'
                    }`}
                  >
                    <Bookmark className={`w-5 h-5 ${post.isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trending Section */}
        <div className="mt-12 bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-green-400" />
            <h3 className="text-xl font-bold">Tendances du moment</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['#IndieElectronic', '#StreetStyle2025', '#ConcertParis'].map((trend, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="text-pink-400 font-semibold mb-1">{trend}</div>
                <div className="text-sm text-gray-400">{Math.floor(Math.random() * 1000) + 100} posts</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// @ts-nocheck
'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useSession } from 'next-auth/react';
import VirtualizedSocialFeed from './VirtualizedSocialFeed';
import CreatePostForm from './CreatePostForm';
import { RefreshCw, Users, TrendingUp, Heart, Zap, Filter, Search } from 'lucide-react';
import { useAudioFeedback } from '../ui/AudioFeedback';
import { PlaylistLoader, LookLoader } from '../ui/LoadingAnimations';

// Types locaux pour éviter les conflits
interface User {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
}

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  userId: string;
  user: User;
}

interface Post {
  id: string;
  content: string;
  type: 'Playlist' | 'Look' | 'UGC';
  attachedData?: any;
  createdAt: string;
  updatedAt: string;
  author: User;
  user: User;
  comments: Comment[];
  likes: any[];
  _count?: {
    comments: number;
    likes: number;
  };
  likeCount: number;
  commentCount: number;
  isLiked: boolean;
}

interface PaginationData {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  currentPage: number;
  hasMore: boolean;
}

/**
 * Feed social optimisé avec virtualisation et performances avancées
 */
export default function OptimizedSocialFeedClient() {
  const { data: session, status } = useSession();
  const { playSound } = useAudioFeedback();

  // États principaux
  const [posts, setPosts] = useState<Post[]>([]);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: 20,
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    hasMore: true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // États pour les filtres et recherche
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'playlist' | 'look' | 'ugc'>('all');
  
  // Cache optimisé avec Map
  const cacheRef = useRef(new Map<string, Post[]>());
  const abortControllerRef = useRef<AbortController | null>(null);

  // Charger les posts avec optimisations
  const fetchPosts = useCallback(async (page = 1, append = false) => {
    if (loading) return;

    // Vérifier le cache d'abord
    const cacheKey = `${page}-${selectedFilter}-${searchQuery}`;
    if (cacheRef.current.has(cacheKey)) {
      const cachedPosts = cacheRef.current.get(cacheKey)!;
      if (append) {
        setPosts(prev => [...prev, ...cachedPosts]);
      } else {
        setPosts(cachedPosts);
      }
      return;
    }

    setLoading(true);
    setError(null);

    // Annuler la requête précédente
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: pagination.limit.toString(),
        ...(searchQuery && { search: searchQuery }),
        ...(selectedFilter !== 'all' && { type: selectedFilter }),
      });

      const response = await fetch(`/api/social/posts?${params}`, {
        signal: abortControllerRef.current.signal,
        headers: {
          'Cache-Control': 'no-cache',
        },
      });

      if (!response.ok) throw new Error('Erreur lors du chargement des posts');

      const data = await response.json();
      
      // Mettre en cache
      cacheRef.current.set(cacheKey, data.posts);
      
      if (append) {
        setPosts(prev => [...prev, ...data.posts]);
      } else {
        setPosts(data.posts);
      }

      setPagination({
        page: data.currentPage,
        limit: data.limit,
        totalItems: data.totalItems,
        totalPages: data.totalPages,
        currentPage: data.currentPage,
        hasMore: data.currentPage < data.totalPages,
      });

      playSound('refresh');
    } catch (error: any) {
      if (error.name !== 'AbortError') {
        setError(error.message || 'Erreur lors du chargement des posts');
        playSound('error');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [loading, pagination.limit, selectedFilter, searchQuery, playSound]);

  // Charger plus de posts
  const loadMorePosts = useCallback(() => {
    if (pagination.hasMore && !loading) {
      fetchPosts(pagination.currentPage + 1, true);
    }
  }, [fetchPosts, pagination.hasMore, pagination.currentPage, loading]);

  // Rafraîchir le feed
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    cacheRef.current.clear(); // Vider le cache
    await fetchPosts(1, false);
    playSound('refresh');
  }, [fetchPosts, playSound]);

  // Actions optimistes
  const handleLike = useCallback(async (postId: string) => {
    // Mise à jour optimiste
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            likeCount: post.isLiked ? post.likeCount - 1 : post.likeCount + 1
          }
        : post
    ));

    playSound('like');

    try {
      const response = await fetch(`/api/social/posts/${postId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) throw new Error('Erreur lors du like');
    } catch (error) {
      // Rollback en cas d'erreur
      setPosts(prev => prev.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              isLiked: !post.isLiked,
              likeCount: post.isLiked ? post.likeCount + 1 : post.likeCount - 1
            }
          : post
      ));
      playSound('error');
    }
  }, [playSound]);

  const handleComment = useCallback(async (postId: string, content: string) => {
    if (!session?.user) return;

    // Mise à jour optimiste
    const newComment: Comment = {
      id: `temp-${Date.now()}`,
      content,
      createdAt: new Date().toISOString(),
      userId: session.user.id!,
      user: {
        id: session.user.id!,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
      }
    };

    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            comments: [...post.comments, newComment],
            commentCount: post.commentCount + 1
          }
        : post
    ));

    playSound('comment');

    try {
      const response = await fetch(`/api/social/posts/${postId}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error('Erreur lors du commentaire');
      
      const realComment = await response.json();
      
      // Remplacer le commentaire temporaire
      setPosts(prev => prev.map(post => 
        post.id === postId 
          ? { 
              ...post,
              comments: post.comments.map(c => 
                c.id === newComment.id ? realComment : c
              )
            }
          : post
      ));
    } catch (error) {
      // Rollback
      setPosts(prev => prev.map(post => 
        post.id === postId 
          ? { 
              ...post,
              comments: post.comments.filter(c => c.id !== newComment.id),
              commentCount: post.commentCount - 1
            }
          : post
      ));
      playSound('error');
    }
  }, [session, playSound]);

  const handleSave = useCallback(async (postId: string) => {
    playSound('click');
    // Implementation du save avec API
  }, [playSound]);

  const handleShare = useCallback(async (postId: string) => {
    playSound('click');
    if (navigator.share) {
      await navigator.share({
        title: 'Worldwide Cultural Heritage',
        text: 'Découvrez ce post culturel !',
        url: `${window.location.origin}/social/post/${postId}`,
      });
    }
  }, [playSound]);

  // Effets
  useEffect(() => {
    if (status !== 'loading') {
      fetchPosts(1, false);
    }
  }, [status, selectedFilter, searchQuery]);

  // Nettoyage
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  if (status === 'loading') {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="flex space-x-2">
          <PlaylistLoader />
          <LookLoader />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête avec filtres et recherche */}
      <div className="bg-charbon-clair/10 backdrop-blur-sm border border-violet-500/20 rounded-xl p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center space-x-3">
            <Heart className="w-6 h-6 text-pink-400" />
            <h2 className="text-2xl font-semibold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Feed Social Optimisé
            </h2>
            <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded-full text-xs flex items-center space-x-1">
              <Zap className="w-3 h-3" />
              <span>Virtualisé</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Recherche */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-violet-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-charbon-clair/20 border border-violet-500/30 rounded-lg pl-10 pr-4 py-2 text-white placeholder-violet-300 focus:outline-none focus:border-violet-400 transition-colors"
              />
            </div>

            {/* Filtres */}
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value as any)}
              className="bg-charbon-clair/20 border border-violet-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-400 transition-colors"
            >
              <option value="all">Tous</option>
              <option value="playlist">Playlists</option>
              <option value="look">Looks</option>
              <option value="ugc">Posts</option>
            </select>

            {/* Bouton rafraîchir */}
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 
                       disabled:from-gray-600 disabled:to-gray-600 text-white px-4 py-2 rounded-lg 
                       transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50
                       flex items-center space-x-2"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'Actualisation...' : 'Actualiser'}</span>
            </button>
          </div>
        </div>

        {/* Statistiques */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-violet-500/10">
          <div className="flex items-center space-x-6 text-sm text-violet-300">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>{pagination.totalItems} posts</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Communauté active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Formulaire de création */}
      {session && (
        <div className="bg-charbon-clair/10 backdrop-blur-sm border border-violet-500/20 rounded-xl p-6">
          <CreatePostForm onPostCreated={() => handleRefresh()} />
        </div>
      )}

      {/* Erreur */}
      {error && (
        <div className="bg-red-500/20 border border-red-500/30 text-red-300 p-4 rounded-xl">
          <p>{error}</p>
          <button
            onClick={() => fetchPosts(1, false)}
            className="mt-2 bg-red-500/20 hover:bg-red-500/30 px-3 py-1 rounded text-sm transition-colors"
          >
            Réessayer
          </button>
        </div>
      )}

      {/* Feed virtualisé */}
      <VirtualizedSocialFeed
        posts={posts}
        loading={loading}
        hasNextPage={pagination.hasMore}
        onLoadMore={loadMorePosts}
        onLike={handleLike}
        onComment={handleComment}
        onSave={handleSave}
        onShare={handleShare}
      />
    </div>
  );
}

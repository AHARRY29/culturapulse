// @ts-nocheck
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useSession } from 'next-auth/react';
import PostCard from './PostCard';
import CreatePostForm from './CreatePostForm';
import VirtualizedSocialFeed from './VirtualizedSocialFeed';
import { RefreshCw, Users, TrendingUp, Heart, Zap, Radio } from 'lucide-react';
// import { useAudioFeedback } from '../ui/AudioFeedback'; // Temporarily disabled
import Link from 'next/link';
import { getSocket } from '@/lib/socket-client';

// Types personnalisés pour le composant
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
  type: 'Playlist' | 'Look' | 'UGC'; // UGC = User Generated Content
  attachedData?: any; // Playlist ou Look
  createdAt: string;
  updatedAt: string;
  author: User; // Correspond à l'API
  user: User; // Pour compatibilité avec PostCard
  comments: Comment[];
  likes: any[]; // Pour compatibilité avec PostCard
  _count?: { // Optionnel pour compatibilité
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
  totalItems: number; // Renommé pour correspondre à l'API
  totalPages: number;
  currentPage: number; // Ajouté pour correspondre à l'API
  hasMore: boolean; // Ajouté pour savoir s'il y a d'autres pages
}

export default function SocialFeedClient() {
  const { data: session, status } = useSession();
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: 10,
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    hasMore: true
  });
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  
  // Cache pour les posts par page
  const postsCache = useRef<Map<number, Post[]>>(new Map());
  // Timestamp du dernier rafraîchissement
  const lastRefreshTimestamp = useRef<number>(0);
  // Durée de validité du cache en ms (5 minutes)
  const CACHE_VALIDITY_DURATION = 5 * 60 * 1000;

  // Récupérer les posts du feed social avec pagination et utilisation du cache
  const fetchPosts = useCallback(async (page: number = 1, append: boolean = false, forceRefresh: boolean = false) => {
    const now = Date.now();
    const isCacheValid = lastRefreshTimestamp.current > 0 && 
                        (now - lastRefreshTimestamp.current) < CACHE_VALIDITY_DURATION;
    
    // Vérifier si les données peuvent être récupérées depuis le cache
    if (!forceRefresh && isCacheValid && postsCache.current.has(page)) {
      if (page === 1) {
        setPosts(postsCache.current.get(page) || []);
        return;
      } else if (append) {
        setPosts((prev: Post[]) => [...prev, ...(postsCache.current.get(page) || [])]);
        return;
      }
    }
    
    if (page === 1) {
      setIsLoading(true);
      setRefreshing(true);
    } else {
      setLoadingMore(true);
    }
    
    setError(null);

    try {
      const response = await fetch(`/api/social/posts?page=${page}&limit=${pagination.limit}`);
      
      if (!response.ok) {
        throw new Error('Erreur lors de la récupération des posts');
      }

      const data = await response.json();
      
      // Mettre à jour le cache
      postsCache.current.set(page, data.posts);
      if (page === 1) {
        // Marquer le timestamp du dernier rafraîchissement
        lastRefreshTimestamp.current = now;
      }
      
      // Mettre à jour les posts (ajouter ou remplacer)
      if (append && page > 1) {
        setPosts((prev: Post[]) => [...prev, ...data.posts]);
      } else {
        setPosts(data.posts);
      }
      
      // Mettre à jour la pagination (API retourne: { posts, total, page, pageSize, hasMore })
      setPagination({
        page: data.page,
        limit: data.pageSize,
        totalItems: data.total,
        totalPages: Math.ceil(data.total / data.pageSize),
        currentPage: data.page,
        hasMore: data.hasMore ?? false,
      });
      
    } catch (err: any) {
      console.error('Erreur lors de la récupération des posts:', err);
      setError(err.message || 'Une erreur est survenue');
      
      // Si l'erreur concerne la première page, afficher le cache si disponible comme fallback
      if (page === 1 && postsCache.current.has(1)) {
        setPosts(postsCache.current.get(1) || []);
      }
    } finally {
      setIsLoading(false);
      setRefreshing(false);
      setLoadingMore(false);
    }
  }, [pagination.limit]);

  // Socket.io — real-time social feed
  useEffect(() => {
    const socket = getSocket();
    socket.connect();

    socket.on('connect', () => {
      setIsLive(true);
      socket.emit('join_feed');
    });

    socket.on('disconnect', () => setIsLive(false));

    socket.on('new_post', (post: Post) => {
      setPosts(prev => [{ ...post, user: post.author, likeCount: 0, commentCount: 0, isLiked: false, comments: [], likes: [] }, ...prev]);
    });

    socket.on('post_liked', ({ postId, likeCount }: { postId: string; likeCount: number; liked: boolean }) => {
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, likeCount } : p));
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('new_post');
      socket.off('post_liked');
      socket.disconnect();
    };
  }, []);

  // Mettre en place l'intersection observer pour l'infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && pagination.hasMore && !isLoading && !loadingMore) {
          fetchPosts(pagination.currentPage + 1, true, false); // Utiliser le cache si valide pour le chargement infini
        }
      },
      { threshold: 0.1 }
    );
    
    observerRef.current = observer;
    
    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }
    
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [fetchPosts, pagination.hasMore, pagination.currentPage, isLoading, loadingMore]);

  // Charger les posts initiaux (connecté ou non)
  useEffect(() => {
    if (status !== 'loading') {
      fetchPosts(1, false, false);
    }
  }, [status, fetchPosts]);

  // Fonction pour gérer le refresh manuel
  const handleRefresh = () => {
    postsCache.current.clear(); // Vider le cache avant de rafraîchir
    lastRefreshTimestamp.current = 0; // Réinitialiser le timestamp du cache
    fetchPosts(1, false, true); // Forcer le rafraîchissement
  };

  // Fonction pour gérer le like d'un post
  const handleLike = async (postId: string) => {
    try {
      const post = posts.find((p: Post) => p.id === postId);
      
      if (!post) return;
      
      const isCurrentlyLiked = post.isLiked;
      
      // Optimistic UI update
      setPosts((prevPosts: Post[]) => prevPosts.map((p: Post) => {
        if (p.id === postId) {
          return {
            ...p,
            isLiked: !isCurrentlyLiked,
            likeCount: isCurrentlyLiked ? p.likeCount - 1 : p.likeCount + 1,
            // Maintenir la compatibilité avec _count si présent
            _count: p._count ? {
              ...p._count,
              likes: isCurrentlyLiked ? p._count.likes - 1 : p._count.likes + 1
            } : undefined
          };
        }
        return p;
      }));

      // API call
      const response = await fetch(`/api/social/posts/${postId}/likes`, {
        method: isCurrentlyLiked ? 'DELETE' : 'POST',
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la gestion du like');
      }
    } catch (err: any) {
      console.error('Erreur lors de la gestion du like:', err);
      // Réinitialiser l'état en cas d'erreur en forçant le rafraîchissement
      fetchPosts(1, false, true);
    }
  };

  // Fonction pour soumettre un commentaire avec mise à jour optimiste
  const handleComment = async (postId: string, content: string) => {
    if (!content.trim()) return;
    
    try {
      const post = posts.find((p: Post) => p.id === postId);
      if (!post) return;
      
      // Créer un commentaire temporaire
      const tempId = `temp-${Date.now()}`;
      const tempComment: Comment = {
        id: tempId,
        content: content,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        postId: postId,
        user: session?.user as User,
        userId: session?.user?.id || ''
      };
      
      // Mise à jour optimiste de l'UI
      setPosts((prevPosts: Post[]) => prevPosts.map((p: Post) => {
        if (p.id === postId) {
          return {
            ...p,
            comments: [tempComment, ...p.comments],
            commentCount: p.commentCount + 1,
            _count: p._count ? {
              ...p._count,
              comments: p._count.comments + 1
            } : undefined
          };
        }
        return p;
      }));
      
      // API call
      const response = await fetch(`/api/social/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'ajout du commentaire');
      }
      
      const data = await response.json();
      
      // Remplacer le commentaire temporaire par le vrai
      setPosts((prevPosts: Post[]) => prevPosts.map((p: Post) => {
        if (p.id === postId) {
          return {
            ...p,
            comments: p.comments.map(c => c.id === tempId ? data.comment : c)
          };
        }
        return p;
      }));
      
    } catch (err: any) {
      console.error('Erreur lors de l\'ajout du commentaire:', err);
      // Annuler la mise à jour optimiste en cas d'erreur
      setPosts((prevPosts: Post[]) => [
        ...prevPosts.map((p: Post) => {
          if (p.id === postId) {
            return {
              ...p,
              comments: p.comments.filter(c => !c.id.startsWith('temp-')),
              commentCount: p.commentCount - 1,
              _count: p._count ? {
                ...p._count,
                comments: p._count.comments - 1
              } : undefined
            };
          }
          return p;
        })
      ]);
    }
  };

  // Fonction pour gérer la création d'un nouveau post
  const handlePostCreated = () => {
    // Rafraîchir le feed après la création d'un post
    postsCache.current.clear(); // Vider le cache
    lastRefreshTimestamp.current = 0; // Réinitialiser le timestamp du cache
    setPagination((prev: PaginationData) => ({...prev, page: 1, currentPage: 1})); // Retour à la première page
    fetchPosts(1, false, true); // Forcer le rechargement depuis le serveur
  };

  // Fonction pour charger plus de posts (pagination)
  const loadMorePosts = () => {
    if (pagination.currentPage < pagination.totalPages) {
      fetchPosts(pagination.currentPage + 1, true);
    }
  };

  // Afficher un message si l'utilisateur n'est pas connecté
  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-charbon flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-bold text-white mb-6">Accès non autorisé</h1>
        <p className="text-gray-300 mb-6">Vous devez être connecté pour accéder au feed social.</p>
        <Link href="/fr/auth/login" className="bg-gradient-to-r from-neon to-teal-500 text-charbon font-semibold py-2 px-6 rounded-xl transition-colors">
          Se connecter
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-charbon pb-12">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-900 to-indigo-800 py-6 px-6 shadow-lg">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-white">Feed Worldwide Cultural Heritage</h1>
            <div className="flex items-center gap-3 mt-4 md:mt-0">
              {isLive && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
                  <Radio className="w-3.5 h-3.5" />
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  En direct
                </div>
              )}
              <button
                onClick={handleRefresh}
                disabled={isLoading || refreshing}
                className="bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium py-2 px-4 rounded-md flex items-center transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Actualiser
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 mt-8">
        {error && (
          <div className="bg-red-500 text-white p-4 rounded-md mb-6">
            {error}
          </div>
        )}

        {/* Formulaire de création de post */}
        <div className="mb-8">
          <CreatePostForm onPostCreated={handlePostCreated} />
        </div>

        {/* Liste des posts */}
        {isLoading && posts.length === 0 ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.length > 0 ? (
              <>
                {posts.map((post: Post) => (
                  <PostCard 
                    key={post.id}
                    post={post}
                    onLike={handleLike}
                    onComment={handleComment}
                  />
                ))}
                
                {/* Element pour l'infinite scroll */}
                <div ref={loadMoreRef} className="py-4 flex justify-center">
                  {loadingMore && pagination.hasMore && (
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-500"></div>
                  )}
                </div>
              </>
            ) : (
              <div className="bg-gray-800 rounded-lg p-8 text-center">
                <p className="text-gray-300 text-lg">Aucun post disponible pour le moment.</p>
                <p className="text-gray-400 mt-2">Soyez le premier à partager du contenu avec la communauté !</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

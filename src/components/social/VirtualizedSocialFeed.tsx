// @ts-nocheck
'use client';

import React from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { useInView } from 'react-intersection-observer';
import PostCard from './PostCard';
// Types locaux pour éviter les conflits Prisma
interface Post {
  id: string;
  content: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  likeCount: number;
  commentCount: number;
  isLiked: boolean;
}

interface User {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
}
import { PlaylistLoader, LookLoader } from '../ui/LoadingAnimations';

interface VirtualizedSocialFeedProps {
  posts: (Post & { 
    user: User;
    attachedPlaylist?: any;
    attachedLook?: any;
  })[];
  loading: boolean;
  hasNextPage: boolean;
  onLoadMore: () => void;
  onLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
  onSave: (postId: string) => void;
  onShare: (postId: string) => void;
}

/**
 * Feed social virtualisé pour de meilleures performances
 * Utilise @tanstack/react-virtual pour le rendu optimisé
 */
export default function VirtualizedSocialFeed({
  posts,
  loading,
  hasNextPage,
  onLoadMore,
  onLike,
  onComment,
  onSave,
  onShare,
}: VirtualizedSocialFeedProps) {
  const parentRef = React.useRef<HTMLDivElement>(null);
  
  // Configuration du virtualizer
  const virtualizer = useVirtualizer({
    count: posts.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 400, // Estimation de la hauteur moyenne d'un post
    overscan: 5, // Nombre d'éléments à pré-rendre
  });

  // Détection de scroll pour chargement infini
  const { ref: loadMoreRef, inView } = useInView({
    threshold: 0.1,
    rootMargin: '200px',
  });

  // Déclencher le chargement automatique
  React.useEffect(() => {
    if (inView && hasNextPage && !loading) {
      onLoadMore();
    }
  }, [inView, hasNextPage, loading, onLoadMore]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Container virtualisé */}
      <div
        ref={parentRef}
        className="h-screen overflow-auto scrollbar-thin scrollbar-thumb-violet-500/20 scrollbar-track-transparent"
        style={{
          contain: 'strict',
        }}
      >
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            width: '100%',
            position: 'relative',
          }}
        >
          {virtualizer.getVirtualItems().map((virtualItem) => {
            const post = posts[virtualItem.index];
            
            return (
              <div
                key={virtualItem.key}
                data-index={virtualItem.index}
                ref={virtualizer.measureElement}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  transform: `translateY(${virtualItem.start}px)`,
                }}
                className="px-4 py-2"
              >
                {post ? (
                  <PostCard
                    key={post.id}
                    post={post}
                    onLike={() => onLike(post.id)}
                    onComment={(content: string) => onComment(post.id, content)}
                    onSave={() => onSave(post.id)}
                    onShare={() => onShare(post.id)}
                  />
                ) : (
                  // Skeleton loader pour les posts en cours de chargement
                  <div className="bg-charbon-clair/10 backdrop-blur-sm border border-violet-500/20 rounded-xl p-6 mb-4 animate-pulse">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-violet-500/20 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-violet-500/20 rounded w-1/3 mb-2"></div>
                        <div className="h-3 bg-violet-500/10 rounded w-1/4"></div>
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="h-4 bg-violet-500/20 rounded w-full"></div>
                      <div className="h-4 bg-violet-500/20 rounded w-3/4"></div>
                    </div>
                    <div className="h-48 bg-violet-500/10 rounded-lg mb-4"></div>
                    <div className="flex space-x-6">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-8 w-16 bg-violet-500/20 rounded"></div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          
          {/* Zone de chargement infini */}
          {hasNextPage && (
            <div
              ref={loadMoreRef}
              className="flex justify-center py-8"
              style={{
                position: 'absolute',
                top: `${virtualizer.getTotalSize()}px`,
                left: 0,
                width: '100%',
              }}
            >
              {loading ? (
                <div className="flex flex-col items-center space-y-4">
                  <div className="flex space-x-2">
                    <PlaylistLoader />
                    <LookLoader />
                  </div>
                  <p className="text-violet-300 text-sm animate-pulse">
                    Chargement des posts...
                  </p>
                </div>
              ) : (
                <button
                  onClick={onLoadMore}
                  className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 
                           text-white px-6 py-3 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Charger plus de posts
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Indicateur de performance */}
      <div className="fixed bottom-4 right-4 bg-charbon-clair/90 backdrop-blur-sm rounded-lg px-3 py-2 text-xs text-violet-300 border border-violet-500/20">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>Virtualisé: {posts.length} posts</span>
        </div>
      </div>
    </div>
  );
}

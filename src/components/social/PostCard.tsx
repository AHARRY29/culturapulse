'use client';

import React from 'react';
const { useState, memo, useEffect } = React;
import Image from 'next/image';
import { Heart, MessageCircle, Share2, Calendar, Music, Tag, Bookmark, MessageSquarePlus } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
// Import sans collision de nom
import type { User, Comment, Post as PostType } from '@/types';
import { useAudioFeedback } from '@/components/ui/AudioFeedback';

// Types déjà importés depuis @/types

interface PostCardProps {
  key?: string; // Propriété React key pour les listes
  post: PostType;
  onLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
}

function PostCard({ post, onLike, onComment }: PostCardProps): React.ReactElement {
  const [commentContent, setCommentContent] = useState('');
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(post._count?.likes || post.likeCount || 0);
  const [isAnimating, setIsAnimating] = useState(false);
  const { playSound } = useAudioFeedback();
  
  // Animation de like
  useEffect(() => {
    if (isLiked && isAnimating) {
      const timer = setTimeout(() => setIsAnimating(false), 1000);
      return () => clearTimeout(timer);
    }
    return undefined; // Retour explicite lorsque les conditions ne sont pas remplies
  }, [isLiked, isAnimating]);
  
  // Gestion du like avec animation
  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount((prev: number) => isLiked ? prev - 1 : prev + 1);
    setIsAnimating(!isLiked);
    playSound('like');
    onLike(post.id);
  };

  // Format de date relative (ex: "il y a 2 heures")
  const formattedDate = post.createdAt ? formatDistanceToNow(new Date(post.createdAt), {
    addSuffix: true,
    locale: fr
  }) : '';

  // Fonction pour gérer la soumission de commentaire
  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentContent.trim()) {
      playSound('comment');
      onComment(post.id, commentContent);
      setCommentContent('');
    }
  };

  // Rendu d'un contenu attaché (Playlist ou Look)
  const renderAttachedContent = (): React.ReactElement | null => {
    if (!post.attachedData) return null;

    if (post.type === 'Playlist') {
      return (
        <div className="mt-4 bg-gray-800 p-4 rounded-lg">
          <h3 className="text-lg font-bold text-white">{post.attachedData.name}</h3>
          <p className="text-gray-400 mb-2">{post.attachedData.description}</p>
          <div className="flex items-center">
            {post.attachedData.coverImage && (
              <Image 
                src={post.attachedData.coverImage} 
                alt={post.attachedData.name} 
                width={60} 
                height={60} 
                className="rounded-md mr-3" 
              />
            )}
            <div>
              <p className="text-sm text-gray-300">
                {post.attachedData.tracks?.length || 0} titres
              </p>
            </div>
          </div>
        </div>
      );
    } 
    
    if (post.type === 'Look') {
      return (
        <div className="mt-4 bg-gray-800 p-4 rounded-lg">
          <h3 className="text-lg font-bold text-white">{post.attachedData.title}</h3>
          <p className="text-gray-400 mb-2">{post.attachedData.description}</p>
          <div className="flex items-center">
            {post.attachedData.coverImage && (
              <Image 
                src={post.attachedData.coverImage} 
                alt={post.attachedData.title} 
                width={60} 
                height={80} 
                className="rounded-md mr-3 object-cover" 
              />
            )}
            <div>
              <p className="text-sm text-gray-300">
                Style: {post.attachedData.style}
              </p>
              <p className="text-sm text-gray-300">
                {post.attachedData.items?.length || 0} articles
              </p>
            </div>
          </div>
        </div>
      );
    }
    
    return null;
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl shadow-lg mb-6 border border-gray-800 hover:border-secondaire/30 transition-all duration-300 hover:shadow-lg hover:shadow-purple-900/5 group">
      {/* En-tête du post avec effet de gradient */}
      <div className="p-4 pb-3">
        <div className="flex items-center">
          <div className="relative">
            {post.user.image ? (
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-neon to-purple-500 rounded-full opacity-30 blur-sm"></div>
                <Image
                  src={post.user.image}
                  alt={post.user.name || 'Utilisateur'}
                  width={44}
                  height={44}
                  className="rounded-full object-cover border-2 border-neon/30 relative z-10 hover:scale-105 transition-transform duration-300"
                />
              </div>
            ) : (
              <div className="w-11 h-11 rounded-full bg-gradient-to-r from-neon to-purple-600 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-1 rounded-full bg-charbon flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {(post.user.name || 'U')[0].toUpperCase()}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="ml-3 flex-1">
            <p className="font-medium text-white group-hover:text-neon transition-colors duration-300">{post.user.name || 'Utilisateur anonyme'}</p>
            <div className="flex items-center text-gray-400 text-xs">
              <Calendar className="w-3 h-3 mr-1" />
              <span>{formattedDate}</span>
            </div>
          </div>
          
          <button className="text-gray-400 hover:text-neon p-2 rounded-full hover:bg-gray-800/50 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-more-horizontal">
              <circle cx="12" cy="12" r="1" />
              <circle cx="19" cy="12" r="1" />
              <circle cx="5" cy="12" r="1" />
            </svg>
          </button>
        </div>
      </div>

        {/* Contenu du post */}
        <div className="mt-4">
          <p className="text-white">{post.content}</p>
          {renderAttachedContent()}
        </div>

      {/* Barre d'interactions moderne */}
      <div className="border-t border-gray-800/50 px-4 py-3 flex items-center justify-between">
        <button 
          onClick={handleLike}
          className="flex items-center focus:outline-none group relative"
        >
          <div className={`absolute -inset-1 rounded-full ${isAnimating ? 'animate-ping bg-red-500/20' : 'bg-transparent'} transition-all duration-300`}></div>
          <Heart 
            className={`w-5 h-5 transition-all duration-300 ${isLiked ? 'text-red-500 fill-red-500 scale-110' : 'text-gray-400 group-hover:text-red-400'} ${isAnimating ? 'animate-heartbeat' : ''}`}
          />
          <span className={`ml-2 text-sm transition-all duration-300 ${isLiked ? 'text-red-500 font-medium' : 'text-gray-400 group-hover:text-red-400'}`}>
            {likeCount}
          </span>
        </button>

        <button 
          onClick={() => {
            setShowCommentForm(!showCommentForm);
            setShowComments(true);
          }}
          className="flex items-center focus:outline-none group hover:bg-blue-500/5 px-2 py-1 rounded-full transition-all duration-300"
        >
          {showCommentForm ? 
            <MessageSquarePlus className="w-5 h-5 text-blue-500" /> : 
            <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-all duration-300" />
          }
          <span className={`ml-2 text-sm transition-all duration-300 ${showCommentForm ? 'text-blue-500 font-medium' : 'text-gray-400 group-hover:text-blue-500'}`}>
            {post._count?.comments || post.commentCount || 0}
          </span>
        </button>

        <button 
          onClick={() => setIsSaved(!isSaved)}
          className="flex items-center focus:outline-none group hover:bg-purple-500/5 px-2 py-1 rounded-full transition-all duration-300"
        >
          <Bookmark 
            className={`w-5 h-5 transition-all duration-300 ${isSaved ? 'text-purple-500 fill-purple-500' : 'text-gray-400 group-hover:text-purple-500'}`}
          />
          <span className={`ml-2 text-sm transition-all duration-300 ${isSaved ? 'text-purple-500' : 'text-gray-400 group-hover:text-purple-500'}`}>
            Sauvegarder
          </span>
        </button>
        
        <button className="text-gray-400 hover:text-teal-500 p-2 rounded-full hover:bg-teal-500/5 transition-all duration-300 focus:outline-none">
          <Share2 className="w-5 h-5" />
        </button>
      </div>

      {/* Zone de commentaires */}
      {(showComments && post.comments.length > 0) && (
        <div className="border-t border-gray-800 p-4">
          <h4 className="text-sm font-medium text-gray-400 mb-3">Commentaires</h4>
          <div className="space-y-4">
            {post.comments.map((comment: Comment) => (
              <div key={comment.id} className="flex">
                {comment.user.image ? (
                  <Image
                    src={comment.user.image}
                    alt={comment.user.name || 'Utilisateur'}
                    width={32}
                    height={32}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-purple-700 flex items-center justify-center">
                    <span className="text-white text-xs font-medium">
                      {(comment.user.name || 'U')[0].toUpperCase()}
                    </span>
                  </div>
                )}
                <div className="ml-3 bg-gray-800 rounded-lg px-4 py-2 flex-1">
                  <p className="text-sm font-medium text-white">{comment.user.name}</p>
                  <p className="text-sm text-gray-300">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Formulaire de commentaire */}
      {showCommentForm && (
        <div className="border-t border-gray-800 p-4">
          <form onSubmit={handleSubmitComment} className="flex">
            <input
              type="text"
              value={commentContent}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCommentContent(e.target.value)}
              placeholder="Ajouter un commentaire..."
              className="flex-1 bg-gray-800 border border-gray-700 rounded-l-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
            <button
              type="submit"
              disabled={!commentContent.trim()}
              className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 text-white px-4 py-2 rounded-r-lg focus:outline-none transition-colors"
            >
              Envoyer
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default memo(PostCard);
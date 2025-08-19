'use client';

import React from 'react';
const { useState, useRef, useEffect } = React;
import { useSession } from 'next-auth/react';
import { Music, ShoppingBag, SendHorizonal, X, Image as ImageIcon, Smile, Sparkles, Camera } from 'lucide-react';
import Image from 'next/image';

interface CreatePostFormProps {
  onPostCreated: () => void;
}

export default function CreatePostForm({ onPostCreated }: CreatePostFormProps) {
  const { data: session } = useSession();
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAttachOptions, setShowAttachOptions] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const maxChars = 280; // Limite de caractères style Twitter/X

  // Mise à jour du compte de caractères
  useEffect(() => {
    setCharCount(content.length);
  }, [content]);
  
  // Focus automatique sur le textarea quand l'utilisateur clique sur le conteneur
  const focusTextarea = () => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  // Soumettre le formulaire pour créer un nouveau post avec animation
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim() || content.length > maxChars) return;
    
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/social/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content,
          type: 'UGC', // User Generated Content
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de la création du post');
      }

      // Réinitialiser le formulaire après la création
      setContent('');
      // Notifier le parent
      onPostCreated();
    } catch (err: any) {
      console.error('Erreur lors de la création du post:', err);
      setError(err.message || 'Une erreur est survenue');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Fonction pour gérer l'attachement d'une playlist
  const handleAttachPlaylist = async () => {
    setShowAttachOptions(false);
    // Cette fonctionnalité serait implémentée dans une phase future
    // Elle permettrait de sélectionner une playlist générée et de l'attacher au post
    alert('Fonctionnalité à venir: Attacher une playlist');
  };

  // Fonction pour gérer l'attachement d'un look
  const handleAttachLook = async () => {
    setShowAttachOptions(false);
    // Cette fonctionnalité serait implémentée dans une phase future
    // Elle permettrait de sélectionner un look généré et de l'attacher au post
    alert('Fonctionnalité à venir: Attacher un look');
  };

  if (!session?.user) {
    return null;
  }

  return (
    <div className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-5 shadow-lg border border-gray-800 ${isFocused ? 'border-neon/30 shadow-neon/10' : 'hover:border-gray-700'} transition-all duration-300`} onClick={focusTextarea}>
      <form onSubmit={handleSubmit}>
        <div className="flex items-start">
          {/* Avatar de l'utilisateur avec effet de brillance */}
          <div className="relative mr-3">
            <div className={`absolute -inset-1 rounded-full ${isFocused ? 'bg-gradient-to-r from-neon to-purple-500 opacity-40 blur-sm' : 'bg-transparent'} transition-all duration-500`}></div>
            {session.user.image ? (
              <Image
                src={session.user.image}
                alt={session.user.name || 'Utilisateur'}
                width={44}
                height={44}
                className={`rounded-full border-2 ${isFocused ? 'border-neon/50 scale-105' : 'border-gray-700'} transition-all duration-300 relative z-10`}
              />
            ) : (
              <div className={`w-11 h-11 rounded-full bg-gradient-to-r from-neon/50 to-purple-600/50 flex items-center justify-center relative z-10 ${isFocused ? 'scale-105' : ''} transition-all duration-300`}>
                <div className="absolute inset-1 rounded-full bg-charbon flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {session.user.name ? session.user.name[0].toUpperCase() : 'U'}
                  </span>
                </div>
              </div>
            )}
          </div>
          
          {/* Zone de texte */}
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Qu'est-ce qui vous inspire aujourd'hui ?"
              rows={3}
              maxLength={maxChars}
              className={`w-full bg-gray-800/80 backdrop-blur-sm border transition-all duration-300 ${isFocused ? 'border-neon/50 shadow-inner shadow-neon/5' : 'border-gray-700'} rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none resize-none`}
            />
            
            {/* Indicateur de caractères */}
            <div className="flex justify-end mt-1">
              <span className={`text-xs transition-colors ${charCount > maxChars * 0.8 ? (charCount > maxChars ? 'text-red-500' : 'text-amber-500') : 'text-gray-500'}`}>
                {charCount}/{maxChars}
              </span>
            </div>
            
            {/* Options d'attachement avec animations */}
            <div className={`overflow-hidden transition-all duration-300 ${showAttachOptions ? 'max-h-24 opacity-100 mt-3' : 'max-h-0 opacity-0'}`}>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleAttachPlaylist}
                  className="flex items-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl px-4 py-2 text-sm transition-all duration-300 hover:shadow-md hover:shadow-indigo-500/20 group"
                >
                  <Music className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Playlist
                </button>
                <button
                  type="button"
                  onClick={handleAttachLook}
                  className="flex items-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl px-4 py-2 text-sm transition-all duration-300 hover:shadow-md hover:shadow-purple-500/20 group"
                >
                  <ShoppingBag className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Look
                </button>
                <button
                  type="button"
                  className="flex items-center bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-500 hover:to-teal-500 text-white rounded-xl px-4 py-2 text-sm transition-all duration-300 hover:shadow-md hover:shadow-teal-500/20 group"
                >
                  <Camera className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Photo
                </button>
                <button
                  type="button"
                  onClick={() => setShowAttachOptions(false)}
                  className="flex items-center bg-gray-700 hover:bg-gray-600 text-white rounded-full p-2 text-sm transition-colors ml-auto"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {/* Message d'erreur */}
            {error && (
              <div className="mt-2 text-red-500 text-sm">
                {error}
              </div>
            )}

            {/* Boutons d'action modernisés */}
            <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-800/50">
              <div className="flex space-x-2">
                {!showAttachOptions && (
                  <button
                    type="button"
                    onClick={() => setShowAttachOptions(true)}
                    className="text-gray-400 hover:text-neon p-2 rounded-full hover:bg-gray-800/50 transition-all duration-300 flex items-center group"
                    aria-label="Attacher du contenu"
                  >
                    <ImageIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
                )}
                <button
                  type="button"
                  className="text-gray-400 hover:text-amber-500 p-2 rounded-full hover:bg-gray-800/50 transition-all duration-300 group"
                  aria-label="Ajouter un emoji"
                >
                  <Smile className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
                <button
                  type="button"
                  className="text-gray-400 hover:text-purple-500 p-2 rounded-full hover:bg-gray-800/50 transition-all duration-300 group"
                  aria-label="Effets spéciaux"
                >
                  <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
              </div>
              
              <button
                type="submit"
                disabled={!content.trim() || isSubmitting || content.length > maxChars}
                className={`${content.trim() && !isSubmitting && content.length <= maxChars ? 'bg-gradient-to-r from-neon to-purple-600 hover:from-neon hover:to-purple-500 shadow-md hover:shadow-neon/20' : 'bg-gray-700'} text-white rounded-full px-5 py-2 flex items-center text-sm transition-all duration-300 disabled:opacity-70`}
              >
                {isSubmitting ? 'Publication...' : 'Publier'}
                <SendHorizonal className={`w-4 h-4 ml-2 transition-transform ${content.trim() && !isSubmitting && content.length <= maxChars ? 'group-hover:translate-x-1' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

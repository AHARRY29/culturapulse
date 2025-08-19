'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GlobeAltIcon, 
  HeartIcon, 
  ShareIcon,
  PlayIcon,
  SparklesIcon,
  MapPinIcon,
  UsersIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface CulturalContent {
  id: string;
  type: 'music' | 'fashion' | 'art' | 'food' | 'tradition';
  title: string;
  description: string;
  country: string;
  region: string;
  imageUrl: string;
  videoUrl?: string;
  audioUrl?: string;
  tags: string[];
  likes: number;
  isLiked: boolean;
  culturalContext: {
    history: string;
    significance: string;
    modernInfluence: string;
  };
  relatedContent: string[];
  contributors: {
    name: string;
    role: string;
    avatar: string;
  }[];
}

interface CulturalDiscoveryProps {
  userLocation?: string;
  userLanguage?: string;
  interests?: string[];
}

export default function CulturalDiscovery({
  userLocation = 'France',
  userLanguage = 'fr',
  interests = []
}: CulturalDiscoveryProps) {
  const t = useTranslations();
  const [selectedContent, setSelectedContent] = useState<CulturalContent | null>(null);
  const [discoveryMode, setDiscoveryMode] = useState<'nearby' | 'trending' | 'personalized' | 'random'>('personalized');
  const [culturalContent, setCulturalContent] = useState<CulturalContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [likedContent, setLikedContent] = useState<Set<string>>(new Set());

  // Simulation de données culturelles
  useEffect(() => {
    const mockContent: CulturalContent[] = [
      {
        id: '1',
        type: 'music',
        title: 'Afrobeat Fusion',
        description: 'Fusion moderne entre rythmes africains traditionnels et jazz contemporain',
        country: 'Nigeria',
        region: 'Lagos',
        imageUrl: '/api/placeholder/400/300',
        audioUrl: '/audio/afrobeat-sample.mp3',
        tags: ['afrobeat', 'jazz', 'fusion', 'nigeria'],
        likes: 1247,
        isLiked: false,
        culturalContext: {
          history: 'L\'Afrobeat est né dans les années 1960 avec Fela Kuti',
          significance: 'Expression de résistance et d\'identité culturelle',
          modernInfluence: 'Influence majeure sur la musique pop mondiale actuelle'
        },
        relatedContent: ['2', '3'],
        contributors: [
          { name: 'Burna Boy', role: 'Artiste', avatar: '/avatars/burna.jpg' },
          { name: 'Wizkid', role: 'Collaborateur', avatar: '/avatars/wizkid.jpg' }
        ]
      },
      {
        id: '2',
        type: 'fashion',
        title: 'Wax Contemporain',
        description: 'Réinterprétation moderne des tissus wax africains',
        country: 'Côte d\'Ivoire',
        region: 'Abidjan',
        imageUrl: '/api/placeholder/400/300',
        tags: ['wax', 'fashion', 'african', 'contemporary'],
        likes: 892,
        isLiked: false,
        culturalContext: {
          history: 'Les tissus wax, héritage de l\'époque coloniale réapproprié',
          significance: 'Symbole d\'identité et de fierté africaine',
          modernInfluence: 'Présence croissante dans la haute couture internationale'
        },
        relatedContent: ['1', '4'],
        contributors: [
          { name: 'Stella Jean', role: 'Designer', avatar: '/avatars/stella.jpg' }
        ]
      },
      {
        id: '3',
        type: 'art',
        title: 'Street Art Méditerranéen',
        description: 'Art urbain inspiré des cultures méditerranéennes',
        country: 'Espagne',
        region: 'Barcelone',
        imageUrl: '/api/placeholder/400/300',
        tags: ['street-art', 'mediterranean', 'urban', 'culture'],
        likes: 654,
        isLiked: false,
        culturalContext: {
          history: 'Mouvement né de la fusion des cultures méditerranéennes',
          significance: 'Expression de la diversité culturelle urbaine',
          modernInfluence: 'Influence sur l\'art contemporain européen'
        },
        relatedContent: ['1', '2'],
        contributors: [
          { name: 'Aryz', role: 'Artiste', avatar: '/avatars/aryz.jpg' }
        ]
      }
    ];

    // Simulation d'un délai de chargement
    setTimeout(() => {
      setCulturalContent(mockContent);
      setIsLoading(false);
    }, 1000);
  }, [discoveryMode]);

  const handleLike = (contentId: string) => {
    setLikedContent(prev => {
      const newSet = new Set(prev);
      if (newSet.has(contentId)) {
        newSet.delete(contentId);
      } else {
        newSet.add(contentId);
      }
      return newSet;
    });

    // Mettre à jour le contenu
    setCulturalContent(prev => 
      prev.map(content => 
        content.id === contentId 
          ? { 
              ...content, 
              likes: likedContent.has(contentId) ? content.likes - 1 : content.likes + 1,
              isLiked: !likedContent.has(contentId)
            }
          : content
      )
    );
  };

  const handleShare = (content: CulturalContent) => {
    if (navigator.share) {
      navigator.share({
        title: content.title,
        text: content.description,
        url: window.location.href
      });
    } else {
      // Fallback pour les navigateurs sans support
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const discoveryModes = [
    { key: 'personalized', label: 'Pour vous', icon: SparklesIcon },
    { key: 'nearby', label: 'Près de vous', icon: MapPinIcon },
    { key: 'trending', label: 'Tendances', icon: UsersIcon },
    { key: 'random', label: 'Découverte', icon: GlobeAltIcon }
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex space-x-4 mb-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="animate-pulse bg-gray-300 dark:bg-gray-700 rounded-lg h-10 w-24"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-300 dark:bg-gray-700 rounded-lg h-48 mb-4"></div>
              <div className="bg-gray-300 dark:bg-gray-700 rounded h-4 mb-2"></div>
              <div className="bg-gray-300 dark:bg-gray-700 rounded h-3 w-3/4"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Modes de découverte */}
      <div className="flex flex-wrap gap-2 mb-6">
        {discoveryModes.map(mode => (
          <button
            key={mode.key}
            onClick={() => setDiscoveryMode(mode.key as any)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200
              ${discoveryMode === mode.key
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }
            `}
          >
            <mode.icon className="h-4 w-4" />
            <span>{mode.label}</span>
          </button>
        ))}
      </div>

      {/* Grille de contenu culturel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {culturalContent.map((content, index) => (
            <motion.div
              key={content.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image principale */}
              <div className="relative h-48 bg-gray-200 dark:bg-gray-700">
                <Image
                  src={content.imageUrl}
                  alt={content.title}
                  fill
                  className="object-cover"
                />
                
                {/* Badge de type */}
                <div className="absolute top-3 left-3">
                  <span className="bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded-full">
                    {content.type}
                  </span>
                </div>

                {/* Localisation */}
                <div className="absolute top-3 right-3 flex items-center space-x-1 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded-full">
                  <MapPinIcon className="h-3 w-3" />
                  <span>{content.country}</span>
                </div>

                {/* Bouton play pour contenu audio/vidéo */}
                {(content.audioUrl || content.videoUrl) && (
                  <button className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 hover:bg-opacity-50 transition-all duration-200">
                    <PlayIcon className="h-12 w-12 text-white" />
                  </button>
                )}
              </div>

              {/* Contenu */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {content.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                  {content.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {content.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs px-2 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleLike(content.id)}
                      className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors"
                    >
                      {likedContent.has(content.id) ? (
                        <HeartSolidIcon className="h-5 w-5 text-red-500" />
                      ) : (
                        <HeartIcon className="h-5 w-5" />
                      )}
                      <span className="text-sm">{content.likes}</span>
                    </button>
                    
                    <button
                      onClick={() => handleShare(content)}
                      className="text-gray-600 dark:text-gray-400 hover:text-purple-500 transition-colors"
                    >
                      <ShareIcon className="h-5 w-5" />
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedContent(content)}
                    className="text-purple-600 dark:text-purple-400 text-sm font-medium hover:underline"
                  >
                    En savoir plus
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modal de détail */}
      <AnimatePresence>
        {selectedContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75"
            onClick={() => setSelectedContent(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* En-tête */}
              <div className="relative h-64 bg-gray-200 dark:bg-gray-700">
                <Image
                  src={selectedContent.imageUrl}
                  alt={selectedContent.title}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedContent(null)}
                  className="absolute top-4 right-4 bg-black bg-opacity-75 text-white rounded-full p-2 hover:bg-opacity-100 transition-all"
                >
                  ✕
                </button>
              </div>

              {/* Contenu détaillé */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {selectedContent.title}
                    </h2>
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <MapPinIcon className="h-4 w-4" />
                      <span>{selectedContent.region}, {selectedContent.country}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleLike(selectedContent.id)}
                      className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      {likedContent.has(selectedContent.id) ? (
                        <HeartSolidIcon className="h-5 w-5 text-red-500" />
                      ) : (
                        <HeartIcon className="h-5 w-5" />
                      )}
                      <span>{selectedContent.likes}</span>
                    </button>
                    
                    <button
                      onClick={() => handleShare(selectedContent)}
                      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      <ShareIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  {selectedContent.description}
                </p>

                {/* Contexte culturel */}
                <div className="space-y-4 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Contexte culturel
                  </h3>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">Histoire</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {selectedContent.culturalContext.history}
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">Signification</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {selectedContent.culturalContext.significance}
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">Influence moderne</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {selectedContent.culturalContext.modernInfluence}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contributeurs */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Contributeurs
                  </h3>
                  <div className="flex space-x-3">
                    {selectedContent.contributors.map((contributor, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {contributor.name}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {contributor.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedContent.tags.map(tag => (
                      <span
                        key={tag}
                        className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-sm px-3 py-1 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

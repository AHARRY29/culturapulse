'use client';

import React from 'react';
import OptimizedImage from '@/components/ui/OptimizedImage';
import { Music, Tag, Play, Clock, Headphones, Sparkles, TrendingUp } from 'lucide-react';
import type { Playlist, Track } from '@/types';

const { memo, useState } = React;

interface PlaylistCardProps {
  playlist: Playlist | null;
}

function PlaylistCard({ playlist }: PlaylistCardProps) {
  if (!playlist) {
    return (
      <div className="bg-gray-800 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 h-full min-h-[400px]">
        <p>Aucune playlist à afficher pour le moment.</p>
      </div>
    );
  }

  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-xl overflow-hidden transition-all duration-500 group relative hover:shadow-purple-500/20 border border-gray-800 hover:border-purple-500/30"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Effet de brillance en survol */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute -inset-1/2 rotate-45 translate-x-0 w-20 h-32 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent transform -translate-y-8 animate-[shine_2.5s_ease_infinite] group-hover:animate-[shine_1.5s_ease_infinite]"></div>
      </div>
      
      <div className="p-6">
        <div className="flex flex-col md:flex-row gap-6 relative">
          {/* Image de la playlist avec effet de survol */}
          <div className="md:w-1/3 flex-shrink-0 relative group/image rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-black/0 group-hover/image:bg-black/40 transition-all z-10 flex items-center justify-center">
              <Play 
                className="w-12 h-12 text-white opacity-0 group-hover/image:opacity-100 transition-all transform scale-90 group-hover/image:scale-100 bg-purple-600/90 p-3 rounded-full"
              />
            </div>
            <OptimizedImage
              src={playlist.coverImage || '/assets/images/playlist-placeholder.jpg'}
              alt={`Cover de ${playlist.title}`}
              width={300}
              height={192}
              className="w-full h-48 object-cover rounded-lg mb-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
              priority={false}
              quality={85}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          
          {/* Informations sur la playlist */}
          <div className="flex-grow">
            <div className="flex items-center mb-1">
              <Sparkles className="w-4 h-4 text-purple-400 mr-2" />
              <span className="text-xs uppercase tracking-wider text-purple-300 font-medium">Generated Playlist</span>
            </div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-purple-300 tracking-tight group-hover:from-white group-hover:to-purple-200 transition-all">{playlist.title}</h3>
            <p className="text-gray-400 mt-2 text-sm">{playlist.description}</p>
            
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {playlist.tags?.map((tag: string) => (
                <div key={tag} className="flex items-center bg-gradient-to-r from-purple-500/10 to-indigo-500/10 text-purple-300 text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm hover:from-purple-500/20 hover:to-indigo-500/20 transition-all cursor-default border border-transparent hover:border-purple-500/30">
                  <Tag className="w-3 h-3 mr-1.5" />
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="flex items-center mb-4">
          <Headphones className="w-4 h-4 text-purple-400 mr-2" />
          <h4 className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-300">Tracklist</h4>
        </div>
        
        <ul className="space-y-2">
          {playlist.tracks?.map((track: Track, index: number) => (
            <li 
              key={track.id || index} 
              className="flex items-center p-2 rounded-lg transition-all hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-transparent group/track border border-transparent hover:border-purple-500/20"
            >
              <div className="flex-shrink-0 mr-3 relative">
                {/* Effet de survol sur la miniature */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover/track:bg-black/40 transition-colors rounded overflow-hidden z-10">
                  <Play className="w-3 h-3 text-white transform scale-0 group-hover/track:scale-100 transition-all opacity-0 group-hover/track:opacity-100" />
                </div>
                
                {track.thumbnail ? (
                  <OptimizedImage
                    src={track.thumbnail}
                    alt={`Miniature de ${track.title}`}
                    width={40}
                    height={40}
                    className="rounded object-cover group-hover/track:brightness-75 transition-all"
                  />
                ) : (
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-gray-800 rounded flex items-center justify-center group-hover/track:from-purple-900/30 group-hover/track:to-gray-800 transition-all">
                    <Music className="w-5 h-5 text-gray-400 group-hover/track:text-purple-300 transition-colors" />
                  </div>
                )}
              </div>
              
              <div className="flex-grow overflow-hidden">
                <p className="font-semibold text-gray-100 group-hover/track:text-white text-sm truncate transition-colors">{track.title}</p>
                <p className="text-gray-500 text-xs truncate group-hover/track:text-purple-300 transition-colors">{track.artist}</p>
              </div>
              
              <span className="text-gray-600 text-xs px-1.5 py-0.5 rounded-full bg-gray-800/50 group-hover/track:bg-purple-500/10 transition-all group-hover/track:text-gray-300 ml-2">{track.duration}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default memo(PlaylistCard);

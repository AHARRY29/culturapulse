// @ts-nocheck
'use client';

import React from 'react';
import OptimizedImage from '@/components/ui/OptimizedImage';
import { Tag, Heart, Share2, Shirt, ShoppingBag, Sparkles, TrendingUp, ExternalLink, Bookmark } from 'lucide-react';
import type { Look, ClothingItem } from '@/types';

const { memo, useState } = React;

interface LookCardProps {
  look: Look | null;
}

function LookCard({ look }: LookCardProps) {
  if (!look) {
    return (
      <div className="bg-gray-800 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 h-full min-h-[400px]">
        <p>Aucun look à afficher pour le moment.</p>
      </div>
    );
  }

  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-teal-500/20 group relative border border-gray-800 hover:border-teal-900/30">
      {/* Effet de brillance en survol */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute -inset-1/2 rotate-45 translate-x-0 w-32 h-32 bg-gradient-to-r from-transparent via-teal-500/10 to-transparent transform -translate-y-8 animate-[shine_3s_ease_infinite] group-hover:animate-[shine_1.5s_ease_infinite]"></div>
      </div>
      
      <div className="relative w-full h-80">
        <OptimizedImage
          src={look.image || '/assets/images/look-placeholder.jpg'}
          alt={`Look ${look.title}`}
          width={300}
          height={256}
          className="w-full h-64 object-cover rounded-lg shadow-lg"
          priority={false}
          quality={85}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent backdrop-blur-sm group-hover:backdrop-blur-0 transition-all duration-500" />
        
        {/* Badge tendance */}
        <div className="absolute top-4 left-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center shadow-lg transform -rotate-2 group-hover:scale-110 transition-transform">
          <TrendingUp className="w-3 h-3 mr-1" />
          Tendance
        </div>
        
        <div className="absolute bottom-0 left-0 p-6 z-10">
          <div className="flex items-center mb-1">
            <Sparkles className="w-4 h-4 text-teal-400 mr-2" />
            <span className="text-xs uppercase tracking-wider text-teal-300 font-medium">Generated Look</span>
          </div>
          <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-teal-100 to-teal-300 tracking-tight group-hover:from-white group-hover:to-teal-200 transition-all">{look.title}</h3>
          <div className="flex flex-wrap gap-2 mt-3">
            {look.tags?.map((tag: string) => (
              <div key={tag} className="flex items-center bg-gradient-to-r from-teal-500/10 to-blue-500/10 text-teal-300 text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm hover:from-teal-500/20 hover:to-blue-500/20 transition-all cursor-default border border-transparent hover:border-teal-500/30">
                <Tag className="w-3 h-3 mr-1.5" />
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
            {look.items && look.items.length > 0 && (
        <div className="p-6">
          <div className="flex items-center mb-5">
            <div className="mr-3 bg-teal-500/10 p-2 rounded-lg">
              <Shirt className="w-5 h-5 text-teal-400" />
            </div>
            <h4 className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Pièces du Look</h4>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {look.items.map((item) => (
              <a
                key={item.id || item.name}
                href={item.shopUrl || item.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="group/item relative block bg-gradient-to-br from-gray-800/70 to-gray-900/90 border border-gray-800/80 p-3 rounded-lg transition-all duration-300 hover:border-teal-500/30 hover:shadow-teal-500/10 overflow-hidden"
              >
                {/* Badge prix */}
                {item.price && (
                  <div className="absolute top-2 right-2 bg-teal-900/60 text-teal-300 text-xs font-semibold px-1.5 py-0.5 rounded-md backdrop-blur-sm z-20 border border-teal-500/20">
                    {item.price}
                  </div>
                )}
                
                {/* Effet de brillance */}
                <div className="absolute inset-0 opacity-0 group-hover/item:opacity-100 transition-opacity duration-700 pointer-events-none">
                  <div className="absolute inset-1/2 rotate-45 w-5 h-10 bg-gradient-to-r from-transparent via-teal-500/20 to-transparent transform -translate-y-4 animate-[shine_3s_ease_infinite]"></div>
                </div>
                <div className="relative h-32 mb-3 overflow-hidden rounded-md group/image">
                  <div className="absolute inset-0 bg-black/0 group-hover/image:bg-black/40 transition-all z-10 flex items-center justify-center opacity-0 group-hover/item:opacity-100">
                    <ExternalLink className="w-6 h-6 text-white p-1 bg-teal-600/80 rounded-full" />
                  </div>
                  <OptimizedImage
                    src={item.imageUrl || item.image || '/assets/images/item-placeholder.jpg'}
                    alt={`Image de ${item.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover/item:scale-110 filter hover:brightness-110"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  />
                </div>
                <h5 className="font-semibold text-gray-100 text-sm truncate group-hover/item:text-white transition-colors">{item.name}</h5>
                <p className="text-gray-500 text-xs group-hover/item:text-teal-300 transition-colors">{item.brand}</p>
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 bg-gradient-to-r from-gray-900 to-gray-900/80 backdrop-blur-sm flex justify-between items-center">
          <div className="flex items-center gap-1">
            <ShoppingBag className="w-4 h-4 text-teal-400 mr-1" />
            <span className="text-xs text-gray-400">{look.items?.length || 0} articles</span>
          </div>
          <div className="flex items-center gap-2">
              <button 
                className={`p-2 rounded-full ${liked ? 'text-red-500 bg-red-500/10' : 'text-gray-400 hover:text-red-400'} hover:bg-white/5 transition-all duration-300`}
                onClick={() => setLiked(!liked)}
                aria-label="Aimer ce look"
              >
                  <Heart size={18} className={liked ? 'fill-red-500' : ''} />
              </button>
              <button 
                className={`p-2 rounded-full ${saved ? 'text-teal-500 bg-teal-500/10' : 'text-gray-400 hover:text-teal-400'} hover:bg-white/5 transition-all duration-300`}
                onClick={() => setSaved(!saved)}
                aria-label="Sauvegarder ce look"
              >
                  <Bookmark size={18} className={saved ? 'fill-teal-500' : ''} />
              </button>
              <button 
                className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                aria-label="Partager ce look"
              >
                  <Share2 size={18} />
              </button>
          </div>
      </div>
    </div>
  );
}

export default memo(LookCard);

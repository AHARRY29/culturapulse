'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Globe, Heart, Share2, Sparkles, MapPin, RefreshCw, Loader2 } from 'lucide-react';

interface CulturalItem {
  title: string;
  culture?: string;
  country?: string;
  description: string;
  type?: string;
  significance?: string;
  modernInfluence?: string;
}

const CULTURE_IMAGES: Record<string, string> = {
  africaine: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format',
  japonaise: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&auto=format',
  brésilienne: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600&auto=format',
  indienne: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&auto=format',
  coréenne: 'https://images.unsplash.com/photo-1548115184-bc6544d06a58?w=600&auto=format',
  mexicaine: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=600&auto=format',
  arabe: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=600&auto=format',
  nordique: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&auto=format',
  default: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format',
};

const TYPE_COLORS: Record<string, string> = {
  music: 'bg-neon/10 text-neon',
  fashion: 'bg-purple-500/10 text-purple-300',
  art: 'bg-yellow-500/10 text-yellow-300',
  tradition: 'bg-teal-500/10 text-teal-300',
  food: 'bg-orange-500/10 text-orange-300',
};

const MODES = [
  { key: 'personalized', label: 'Pour vous', icon: Sparkles },
  { key: 'trending', label: 'Tendances', icon: Globe },
  { key: 'random', label: 'Aléatoire', icon: RefreshCw },
];

const GENRE_PRESETS: Record<string, string[]> = {
  personalized: ['afrobeats', 'hip-hop', 'jazz'],
  trending: ['k-pop', 'reggaeton', 'electronic'],
  random: ['flamenco', 'cumbia', 'folk'],
};

export default function CulturalDiscovery() {
  const [mode, setMode] = useState('personalized');
  const [items, setItems] = useState<CulturalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [selected, setSelected] = useState<CulturalItem | null>(null);

  const fetchDiscoveries = useCallback(async (currentMode: string) => {
    setLoading(true);
    setItems([]);
    try {
      const genres = GENRE_PRESETS[currentMode] || GENRE_PRESETS.personalized;
      const params = new URLSearchParams({
        type: 'cultural',
        genres: genres.join(','),
        locale: 'fr',
      });
      const res = await fetch(`/api/ai/recommendations?${params}`);
      const data = await res.json();
      if (data.discoveries && Array.isArray(data.discoveries)) {
        setItems(data.discoveries);
      } else if (data.items && Array.isArray(data.items)) {
        setItems(data.items);
      }
    } catch {
      // Fallback to static content if AI unavailable
      setItems([
        {
          title: 'Afrobeat Fusion',
          country: 'Nigeria',
          culture: 'africaine',
          type: 'music',
          description: 'Fusion moderne entre rythmes africains traditionnels et jazz contemporain. Né avec Fela Kuti dans les années 60, le mouvement continue d\'influencer la pop mondiale.',
        },
        {
          title: 'Wax Contemporain',
          country: 'Côte d\'Ivoire',
          culture: 'africaine',
          type: 'fashion',
          description: 'Réinterprétation moderne des tissus wax africains par la nouvelle génération de créateurs. Symbole de fierté et d\'identité culturelle reinventée.',
        },
        {
          title: 'Manga & Culture Pop Japonaise',
          country: 'Japon',
          culture: 'japonaise',
          type: 'art',
          description: 'Le manga est bien plus qu\'un genre artistique — c\'est le reflet de la société japonaise, de ses codes, de ses peurs et de ses aspirations.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDiscoveries(mode);
  }, [mode, fetchDiscoveries]);

  const getImage = (item: CulturalItem) => {
    const cultureKey = item.culture?.toLowerCase() || '';
    for (const [key, url] of Object.entries(CULTURE_IMAGES)) {
      if (cultureKey.includes(key)) return url;
    }
    return CULTURE_IMAGES.default;
  };

  const handleShare = (item: CulturalItem) => {
    if (navigator.share) {
      navigator.share({ title: item.title, text: item.description, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode tabs */}
      <div className="flex gap-2">
        {MODES.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              mode === key
                ? 'bg-neon/10 text-neon border border-neon/20'
                : 'text-pur/60 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
        <button
          onClick={() => fetchDiscoveries(mode)}
          className="ml-auto flex items-center gap-1.5 text-xs text-pur/40 hover:text-neon transition-colors px-3"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Rafraîchir
        </button>
      </div>

      {/* Loading skeletons */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse">
              <div className="bg-secondaire rounded-2xl h-52 mb-3" />
              <div className="bg-secondaire rounded h-4 w-3/4 mb-2" />
              <div className="bg-secondaire rounded h-3 w-1/2" />
            </div>
          ))}
        </div>
      )}

      {/* Cards grid */}
      {!loading && items.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <div
              key={i}
              className="group bg-secondaire rounded-2xl border border-white/5 overflow-hidden hover:border-neon/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-neon/5"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getImage(item)}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charbon/80 via-transparent to-transparent" />

                {/* Badges */}
                <div className="absolute top-3 left-3">
                  {item.type && (
                    <span className={`text-xs px-2 py-1 rounded-full font-medium backdrop-blur-sm ${TYPE_COLORS[item.type] || TYPE_COLORS.art}`}>
                      {item.type}
                    </span>
                  )}
                </div>
                <div className="absolute top-3 right-3">
                  {(item.country || item.culture) && (
                    <span className="flex items-center gap-1 text-xs bg-black/50 text-white px-2 py-1 rounded-full backdrop-blur-sm">
                      <MapPin className="w-3 h-3" />
                      {item.country || item.culture}
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm mb-1.5 line-clamp-1">{item.title}</h3>
                <p className="text-pur/60 text-xs leading-relaxed line-clamp-3">{item.description}</p>

                {/* Actions */}
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setLiked(prev => {
                        const n = new Set(prev);
                        n.has(i) ? n.delete(i) : n.add(i);
                        return n;
                      })}
                      className="flex items-center gap-1.5 text-xs text-pur/50 hover:text-red-400 transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${liked.has(i) ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>
                    <button
                      onClick={() => handleShare(item)}
                      className="text-pur/50 hover:text-neon transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => setSelected(item)}
                    className="text-xs text-neon hover:text-teal-300 transition-colors font-medium"
                  >
                    En savoir plus →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && items.length === 0 && (
        <div className="text-center py-16 text-pur/40">
          <Globe className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>Aucun contenu disponible. Vérifiez votre connexion.</p>
        </div>
      )}

      {/* Detail modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-secondaire rounded-2xl border border-white/10 max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Header image */}
            <div className="relative h-52">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={getImage(selected)} alt={selected.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondaire via-transparent to-transparent" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-black/50 rounded-full text-white hover:bg-black/80 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h2 className="text-xl font-bold text-white">{selected.title}</h2>
                {(selected.country || selected.culture) && (
                  <span className="shrink-0 flex items-center gap-1 text-xs text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full">
                    <MapPin className="w-3 h-3" />
                    {selected.country || selected.culture}
                  </span>
                )}
              </div>

              <p className="text-pur/70 text-sm leading-relaxed mb-5">{selected.description}</p>

              {selected.significance && (
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-pur/50 uppercase tracking-wider mb-2">Signification</h4>
                  <p className="text-sm text-pur/70">{selected.significance}</p>
                </div>
              )}

              {selected.modernInfluence && (
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-pur/50 uppercase tracking-wider mb-2">Influence moderne</h4>
                  <p className="text-sm text-pur/70">{selected.modernInfluence}</p>
                </div>
              )}

              {selected.type && (
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${TYPE_COLORS[selected.type] || TYPE_COLORS.art}`}>
                  {selected.type}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

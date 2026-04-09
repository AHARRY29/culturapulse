'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { experimental_useObject as useObject } from '@ai-sdk/react';
import {
  Music, Shirt, Globe, Sparkles, Loader2, RefreshCw,
  ChevronRight, Headphones, Palette, MapPin, Zap
} from 'lucide-react';
import {
  MusicStreamSchema, FashionStreamSchema, CulturalStreamSchema,
  type MusicItem, type FashionItem, type CulturalItem
} from '@/lib/ai-schemas';

type TabType = 'music' | 'fashion' | 'cultural';

interface AIResult {
  tracks?: MusicItem[];
  outfit?: { piece: string; description?: string; origin?: string; color?: string }[];
  discoveries?: CulturalItem[];
  playlist?: MusicItem[];
  items?: { piece: string; description?: string; origin?: string; color?: string }[];
  message?: string;
}

const MUSIC_GENRES = ['hip-hop', 'jazz', 'afrobeats', 'électro', 'reggae', 'cumbia', 'k-pop', 'flamenco', 'r&b', 'indie'];
const FASHION_STYLES = ['streetwear', 'vintage', 'minimaliste', 'bohème', 'afrofuturiste', 'harajuku', 'luxe discret', 'artisanal'];
const CULTURES = ['africaine', 'japonaise', 'brésilienne', 'indienne', 'coréenne', 'mexicaine', 'arabe', 'nordique'];

function useStreamingMusic() {
  return useObject({ api: '/api/ai/stream', schema: MusicStreamSchema });
}
function useStreamingFashion() {
  return useObject({ api: '/api/ai/stream', schema: FashionStreamSchema });
}
function useStreamingCultural() {
  return useObject({ api: '/api/ai/stream', schema: CulturalStreamSchema });
}

export default function AIPage() {
  const params = useParams();
  const locale = (params?.locale as string) || 'fr';

  const [activeTab, setActiveTab] = useState<TabType>('music');
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['hip-hop', 'afrobeats']);
  const [selectedStyles, setSelectedStyles] = useState<string[]>(['streetwear']);
  const [selectedCultures, setSelectedCultures] = useState<string[]>(['japonaise', 'africaine']);
  const [streamingMode, setStreamingMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIResult | null>(null);
  const [error, setError] = useState('');

  const currentGenres = activeTab === 'fashion' ? selectedStyles.join(',')
    : activeTab === 'cultural' ? selectedCultures.join(',')
    : selectedGenres.join(',');

  const streamMusic = useStreamingMusic();
  const streamFashion = useStreamingFashion();
  const streamCultural = useStreamingCultural();
  const streaming = activeTab === 'music' ? streamMusic : activeTab === 'fashion' ? streamFashion : streamCultural;

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
  };

  const generate = async () => {
    if (streamingMode) {
      streaming.submit({ type: activeTab, genres: currentGenres });
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    const qp = new URLSearchParams({
      type: activeTab,
      locale,
      genres: selectedGenres.join(','),
      styles: selectedStyles.join(','),
    });

    try {
      const res = await fetch(`/api/ai/recommendations?${qp}`);
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Erreur lors de la génération');
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'music' as TabType, label: 'Playlist IA', icon: Music },
    { id: 'fashion' as TabType, label: 'Look IA', icon: Shirt },
    { id: 'cultural' as TabType, label: 'Découverte', icon: Globe },
  ];

  const isStreaming = streaming.isLoading;
  const streamObj = streaming.object;

  const tracks: MusicItem[] = streamingMode
    ? ((streamObj as { tracks?: MusicItem[] })?.tracks ?? [])
    : (result?.tracks || result?.playlist || []);
  const outfitItems: FashionItem[] = streamingMode
    ? ((streamObj as { looks?: FashionItem[] })?.looks ?? [])
    : ((result?.outfit || result?.items || []) as unknown as FashionItem[]);
  const discoveries: CulturalItem[] = streamingMode
    ? ((streamObj as { discoveries?: CulturalItem[] })?.discoveries ?? [])
    : (result?.discoveries || []);

  const isLoading = streamingMode ? isStreaming : loading;
  const hasResults = tracks.length > 0 || outfitItems.length > 0 || discoveries.length > 0;

  return (
    <div className="min-h-screen bg-charbon pt-20 pb-16">
      <div className="max-w-3xl mx-auto px-6">
        {/* Hero */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-neon/10 border border-neon/20 rounded-full px-4 py-1.5 mb-6 text-neon text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            Groq LLaMA 3.3 · 70B paramètres
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">Intelligence Culturelle</h1>
          <p className="text-pur/60 text-lg max-w-xl mx-auto mb-6">
            Génère en quelques secondes des recommandations personnalisées selon tes goûts musicaux et vestimentaires.
          </p>
          {/* Streaming toggle */}
          <button
            onClick={() => setStreamingMode(!streamingMode)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
              streamingMode
                ? 'bg-neon/10 border-neon/30 text-neon'
                : 'bg-white/5 border-white/10 text-pur/50 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            {streamingMode ? 'Mode streaming activé' : 'Mode streaming désactivé'}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 bg-secondaire p-1.5 rounded-2xl mb-8 border border-white/5">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setResult(null); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === id
                  ? 'bg-gradient-to-r from-neon to-teal-500 text-charbon shadow-lg shadow-neon/20'
                  : 'text-pur/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        {/* Configuration */}
        <div className="bg-secondaire rounded-2xl border border-white/5 p-6 mb-6">
          <h2 className="text-sm font-semibold text-white mb-5">
            {activeTab === 'music' && '🎵 Tes genres musicaux'}
            {activeTab === 'fashion' && '👗 Tes styles mode'}
            {activeTab === 'cultural' && '🌍 Cultures à explorer'}
          </h2>

          {activeTab === 'music' && (
            <div className="flex flex-wrap gap-2">
              {MUSIC_GENRES.map(g => (
                <button
                  key={g}
                  onClick={() => toggleItem(selectedGenres, setSelectedGenres, g)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    selectedGenres.includes(g)
                      ? 'bg-neon text-charbon font-medium shadow-sm shadow-neon/30'
                      : 'bg-white/5 text-pur/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          )}

          {activeTab === 'fashion' && (
            <div className="flex flex-wrap gap-2">
              {FASHION_STYLES.map(s => (
                <button
                  key={s}
                  onClick={() => toggleItem(selectedStyles, setSelectedStyles, s)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    selectedStyles.includes(s)
                      ? 'bg-purple-500 text-white font-medium'
                      : 'bg-white/5 text-pur/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {activeTab === 'cultural' && (
            <div className="flex flex-wrap gap-2">
              {CULTURES.map(c => (
                <button
                  key={c}
                  onClick={() => toggleItem(selectedCultures, setSelectedCultures, c)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    selectedCultures.includes(c)
                      ? 'bg-teal-500 text-charbon font-medium'
                      : 'bg-white/5 text-pur/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          <button
            onClick={generate}
            disabled={isLoading || (
              activeTab === 'music' ? selectedGenres.length === 0 :
              activeTab === 'fashion' ? selectedStyles.length === 0 :
              selectedCultures.length === 0
            )}
            className="mt-6 w-full flex items-center justify-center gap-3 bg-gradient-to-r from-neon to-teal-500 hover:from-neon hover:to-purple-500 text-charbon font-bold py-3 rounded-xl transition-all duration-300 disabled:opacity-50 text-sm"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {streamingMode ? 'Streaming en cours...' : 'Génération en cours...'}
              </>
            ) : (
              <>
                {streamingMode ? <Zap className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                Générer avec l&apos;IA
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 text-red-400 text-sm flex items-start gap-3">
            <span className="text-lg">⚠️</span>
            <div>
              <p className="font-medium">Erreur lors de la génération</p>
              <p className="text-red-400/70 mt-1">{error}</p>
              <p className="text-red-400/50 mt-2 text-xs">Vérifiez que GROQ_API_KEY est configurée dans .env</p>
            </div>
          </div>
        )}

        {/* Results */}
        {(hasResults || isLoading) && (
          <div className="bg-secondaire rounded-2xl border border-neon/10 p-6 animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-neon" />
                {activeTab === 'music' && 'Ta playlist générée par l\'IA'}
                {activeTab === 'fashion' && 'Ton look généré par l\'IA'}
                {activeTab === 'cultural' && 'Tes découvertes culturelles'}
              </h2>
              <button
                onClick={generate}
                disabled={isLoading}
                className="flex items-center gap-1.5 text-xs text-pur/50 hover:text-neon transition-colors disabled:opacity-40"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Streaming...' : 'Regénérer'}
              </button>
            </div>

            {/* Music results */}
            {activeTab === 'music' && tracks.length > 0 && (
              <div className="space-y-3">
                {tracks.map((track, i) => (
                  <div key={i} className="flex items-start gap-4 p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors group">
                    <div className="w-9 h-9 rounded-lg bg-neon/10 flex items-center justify-center shrink-0 text-neon font-bold text-sm group-hover:bg-neon/20 transition-colors">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium text-sm truncate">{track.title}</p>
                      <p className="text-pur/60 text-xs mt-0.5">{track.artist}</p>
                      {track.description && (
                        <p className="text-pur/40 text-xs mt-1 line-clamp-2">{track.description}</p>
                      )}
                    </div>
                    <div className="shrink-0 text-right">
                      {track.origin && (
                        <span className="flex items-center gap-1 text-xs text-pur/40">
                          <MapPin className="w-3 h-3" />
                          {track.origin}
                        </span>
                      )}
                      {track.genre && (
                        <span className="mt-1 inline-block text-xs text-neon/60 bg-neon/5 px-2 py-0.5 rounded-full">
                          {track.genre}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Fashion results */}
            {activeTab === 'fashion' && outfitItems.length > 0 && (
              <div className="space-y-3">
                {outfitItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
                      <Palette className="w-4 h-4 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium text-sm">{item.title}</p>
                      {item.description && (
                        <p className="text-pur/60 text-xs mt-0.5 line-clamp-2">{item.description}</p>
                      )}
                      <div className="flex gap-2 mt-1.5">
                        {item.season && (
                          <span className="text-xs text-pur/40 bg-white/5 px-2 py-0.5 rounded-full">{item.season}</span>
                        )}
                        {item.origin && (
                          <span className="text-xs text-purple-400/60 bg-purple-500/5 px-2 py-0.5 rounded-full">{item.origin}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Cultural results */}
            {activeTab === 'cultural' && discoveries.length > 0 && (
              <div className="space-y-4">
                {discoveries.map((disc, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/3 hover:bg-white/5 transition-colors border border-white/5">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-white font-medium text-sm">{disc.title}</h3>
                      <div className="flex items-center gap-1 text-xs text-teal-400 shrink-0">
                        <MapPin className="w-3 h-3" />
                        {disc.country || disc.culture}
                      </div>
                    </div>
                    <p className="text-pur/60 text-xs leading-relaxed">{disc.description}</p>
                    {disc.type && (
                      <span className="mt-2 inline-block text-xs text-teal-400/60 bg-teal-500/5 px-2 py-0.5 rounded-full">
                        {disc.type}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Fallback if result has a message/summary but no structured data */}
            {!streamingMode && result?.message && tracks.length === 0 && outfitItems.length === 0 && discoveries.length === 0 && (
              <div className="flex items-start gap-3">
                <Headphones className="w-5 h-5 text-neon shrink-0 mt-0.5" />
                <p className="text-pur/80 text-sm leading-relaxed whitespace-pre-wrap">{result.message}</p>
              </div>
            )}
          </div>
        )}

        {/* Info cards when no result */}
        {!hasResults && !isLoading && (
          <div className="grid grid-cols-2 gap-3 mt-8">
            {[
              { icon: '⚡', title: 'Ultra rapide', desc: 'Réponses en < 2 secondes via Groq Cloud' },
              { icon: '🌍', title: 'Multiculturel', desc: 'Recommandations de 195 pays et cultures' },
              { icon: '🎯', title: 'Personnalisé', desc: 'Adapté à tes genres et styles préférés' },
              { icon: '🔒', title: 'Privé', desc: 'Tes préférences restent sur ton appareil' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="bg-secondaire rounded-xl border border-white/5 p-4">
                <span className="text-2xl">{icon}</span>
                <h3 className="text-white font-medium text-sm mt-2">{title}</h3>
                <p className="text-pur/50 text-xs mt-1">{desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

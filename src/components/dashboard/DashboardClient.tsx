'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Music, Shirt, Users, Calendar, Sparkles, RefreshCw,
  Loader2, TrendingUp, Heart, MapPin, User, ArrowRight
} from 'lucide-react';

interface DashboardProps {
  locale: string;
  userName: string;
  userImage: string | null;
  stats: { followers: number; following: number; posts: number };
  musicGenres: string[];
  fashionStyles: string[];
  recentPosts: Array<{
    id: string;
    content: string;
    type: string;
    likesCount: number;
    commentsCount: number;
    createdAt: string;
    author: { name: string | null; image: string | null };
  }>;
  upcomingEvents: Array<{
    id: string;
    title: string;
    date: string;
    location: string;
    category: string;
    price: number;
  }>;
}

interface AIRecommendation {
  tracks?: Array<{ title: string; artist: string; origin?: string; genre?: string }>;
  playlist?: Array<{ title: string; artist: string; origin?: string; genre?: string }>;
  outfit?: Array<{ piece: string; description?: string; color?: string; origin?: string }>;
  items?: Array<{ piece: string; description?: string; color?: string; origin?: string }>;
}

export default function DashboardClient({
  locale, userName, userImage, stats, musicGenres, fashionStyles, recentPosts, upcomingEvents
}: DashboardProps) {
  const [aiMusic, setAiMusic] = useState<AIRecommendation | null>(null);
  const [aiFashion, setAiFashion] = useState<AIRecommendation | null>(null);
  const [loadingMusic, setLoadingMusic] = useState(false);
  const [loadingFashion, setLoadingFashion] = useState(false);
  const [activeRec, setActiveRec] = useState<'music' | 'fashion'>('music');

  const fetchMusic = async () => {
    setLoadingMusic(true);
    try {
      const params = new URLSearchParams({ type: 'music', genres: musicGenres.join(','), locale });
      const res = await fetch(`/api/ai/recommendations?${params}`);
      const data = await res.json();
      if (data.success) setAiMusic(data);
    } catch { /* silent */ }
    setLoadingMusic(false);
  };

  const fetchFashion = async () => {
    setLoadingFashion(true);
    try {
      const params = new URLSearchParams({ type: 'fashion', styles: fashionStyles.join(','), locale });
      const res = await fetch(`/api/ai/recommendations?${params}`);
      const data = await res.json();
      if (data.success) setAiFashion(data);
    } catch { /* silent */ }
    setLoadingFashion(false);
  };

  useEffect(() => {
    fetchMusic();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (activeRec === 'fashion' && !aiFashion) fetchFashion();
    if (activeRec === 'music' && !aiMusic) fetchMusic();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeRec]);

  const greetingHour = new Date().getHours();
  const greeting = greetingHour < 12 ? 'Bonjour' : greetingHour < 18 ? 'Bon après-midi' : 'Bonsoir';

  const tracks = aiMusic?.tracks || aiMusic?.playlist || [];
  const outfitItems = aiFashion?.outfit || aiFashion?.items || [];

  return (
    <div className="min-h-screen bg-charbon pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-6">

        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-purple-900/40 via-neon/10 to-teal-900/30 rounded-2xl border border-neon/10 p-6 mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              {userImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={userImage} alt="" className="w-14 h-14 rounded-2xl border-2 border-neon/30 object-cover" />
              ) : (
                <div className="w-14 h-14 rounded-2xl border-2 border-neon/30 bg-neon/10 flex items-center justify-center">
                  <User className="w-7 h-7 text-neon/60" />
                </div>
              )}
              <div>
                <p className="text-pur/60 text-sm">{greeting} !</p>
                <h1 className="text-2xl font-bold text-white">{userName}</h1>
              </div>
            </div>
            <div className="flex gap-6 text-center">
              <div>
                <div className="text-xl font-bold text-white">{stats.followers}</div>
                <div className="text-xs text-pur/50">Abonnés</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white">{stats.following}</div>
                <div className="text-xs text-pur/50">Abonnements</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white">{stats.posts}</div>
                <div className="text-xs text-pur/50">Publications</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* AI Recommendations */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-secondaire rounded-2xl border border-white/5 overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-white/5">
                <button
                  onClick={() => setActiveRec('music')}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors ${
                    activeRec === 'music' ? 'text-neon border-b-2 border-neon bg-neon/5' : 'text-pur/50 hover:text-white'
                  }`}
                >
                  <Music className="w-4 h-4" />
                  Playlist IA
                </button>
                <button
                  onClick={() => setActiveRec('fashion')}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors ${
                    activeRec === 'fashion' ? 'text-purple-400 border-b-2 border-purple-400 bg-purple-500/5' : 'text-pur/50 hover:text-white'
                  }`}
                >
                  <Shirt className="w-4 h-4" />
                  Look IA
                </button>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs text-pur/40">
                    {activeRec === 'music'
                      ? `Basé sur : ${musicGenres.slice(0, 3).join(', ')}`
                      : `Basé sur : ${fashionStyles.slice(0, 3).join(', ')}`}
                  </p>
                  <button
                    onClick={activeRec === 'music' ? fetchMusic : fetchFashion}
                    className="flex items-center gap-1.5 text-xs text-pur/40 hover:text-neon transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Rafraîchir
                  </button>
                </div>

                {/* Music */}
                {activeRec === 'music' && (
                  <>
                    {loadingMusic ? (
                      <div className="flex items-center justify-center py-12 gap-3 text-pur/40">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span className="text-sm">Génération de votre playlist...</span>
                      </div>
                    ) : tracks.length > 0 ? (
                      <div className="space-y-2">
                        {tracks.map((t, i) => (
                          <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group">
                            <div className="w-7 h-7 rounded-lg bg-neon/10 flex items-center justify-center text-neon text-xs font-bold shrink-0">
                              {i + 1}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-white text-sm font-medium truncate">{t.title}</p>
                              <p className="text-pur/50 text-xs truncate">{t.artist}</p>
                            </div>
                            {t.origin && (
                              <span className="text-xs text-pur/30 shrink-0">{t.origin}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-10">
                        <Sparkles className="w-8 h-8 text-pur/20 mx-auto mb-3" />
                        <p className="text-pur/40 text-sm mb-3">Cliquez pour générer votre playlist</p>
                        <button
                          onClick={fetchMusic}
                          className="text-sm text-neon hover:text-teal-300 transition-colors"
                        >
                          Générer →
                        </button>
                      </div>
                    )}
                  </>
                )}

                {/* Fashion */}
                {activeRec === 'fashion' && (
                  <>
                    {loadingFashion ? (
                      <div className="flex items-center justify-center py-12 gap-3 text-pur/40">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span className="text-sm">Génération de votre look...</span>
                      </div>
                    ) : outfitItems.length > 0 ? (
                      <div className="space-y-2">
                        {outfitItems.map((item, i) => (
                          <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors">
                            <div className="w-7 h-7 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 text-xs font-bold shrink-0">
                              {i + 1}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-white text-sm font-medium">{item.piece}</p>
                              {item.description && (
                                <p className="text-pur/50 text-xs mt-0.5 line-clamp-2">{item.description}</p>
                              )}
                            </div>
                            {item.color && (
                              <span className="text-xs text-pur/30 shrink-0">{item.color}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-10">
                        <Shirt className="w-8 h-8 text-pur/20 mx-auto mb-3" />
                        <p className="text-pur/40 text-sm mb-3">Cliquez pour générer votre look</p>
                        <button
                          onClick={fetchFashion}
                          className="text-sm text-neon hover:text-teal-300 transition-colors"
                        >
                          Générer →
                        </button>
                      </div>
                    )}
                  </>
                )}

                <div className="mt-4 pt-4 border-t border-white/5 text-center">
                  <Link
                    href={`/${locale}/ai`}
                    className="text-xs text-neon hover:text-teal-300 transition-colors inline-flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Générateur IA complet
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Recent social posts */}
            <div className="bg-secondaire rounded-2xl border border-white/5 p-5">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-neon" />
                  Fil Social Récent
                </h2>
                <Link href={`/${locale}/social`} className="text-xs text-neon hover:text-teal-300 transition-colors">
                  Voir tout →
                </Link>
              </div>

              {recentPosts.length > 0 ? (
                <div className="space-y-4">
                  {recentPosts.map(post => (
                    <div key={post.id} className="flex gap-3 pb-4 last:pb-0 border-b border-white/5 last:border-0">
                      {post.author.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={post.author.image} alt="" className="w-8 h-8 rounded-full object-cover shrink-0" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                          <User className="w-4 h-4 text-pur/40" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-white">{post.author.name}</span>
                          <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                            post.type === 'Playlist' ? 'bg-neon/10 text-neon' :
                            post.type === 'Look' ? 'bg-purple-500/10 text-purple-300' :
                            'bg-white/5 text-pur/50'
                          }`}>
                            {post.type}
                          </span>
                        </div>
                        <p className="text-pur/70 text-xs line-clamp-2">{post.content}</p>
                        <div className="flex gap-3 mt-1.5 text-xs text-pur/30">
                          <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{post.likesCount}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-pur/40 text-sm text-center py-6">Aucun post récent</p>
              )}
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-4">
            {/* Quick Links */}
            <div className="bg-secondaire rounded-2xl border border-white/5 p-5">
              <h2 className="text-sm font-semibold text-white mb-4">Accès rapide</h2>
              <div className="space-y-2">
                {[
                  { href: `/${locale}/discover`, icon: Sparkles, label: 'Découvrir', color: 'text-neon' },
                  { href: `/${locale}/music`, icon: Music, label: 'Musique', color: 'text-blue-400' },
                  { href: `/${locale}/fashion`, icon: Shirt, label: 'Mode', color: 'text-purple-400' },
                  { href: `/${locale}/social`, icon: Users, label: 'Social', color: 'text-pink-400' },
                  { href: `/${locale}/events`, icon: Calendar, label: 'Événements', color: 'text-orange-400' },
                  { href: `/${locale}/profile`, icon: User, label: 'Mon profil', color: 'text-teal-400' },
                ].map(({ href, icon: Icon, label, color }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <Icon className={`w-4 h-4 ${color}`} />
                    <span className="text-sm text-pur/70 group-hover:text-white transition-colors">{label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-pur/20 group-hover:text-pur/50 ml-auto transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            {upcomingEvents.length > 0 && (
              <div className="bg-secondaire rounded-2xl border border-white/5 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-orange-400" />
                    Prochains événements
                  </h2>
                  <Link href={`/${locale}/events`} className="text-xs text-neon hover:text-teal-300 transition-colors">
                    Tous →
                  </Link>
                </div>
                <div className="space-y-3">
                  {upcomingEvents.map(event => (
                    <div key={event.id} className="p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors">
                      <p className="text-white text-xs font-medium line-clamp-1">{event.title}</p>
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="flex items-center gap-1 text-xs text-pur/40">
                          <MapPin className="w-3 h-3" />
                          {event.location.split(',')[0]}
                        </span>
                        <span className="text-xs text-pur/40">
                          {new Date(event.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

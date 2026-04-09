'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { MapPin, Calendar, Users, Ticket, Star, Search } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl: string | null;
  category: string;
  attendees: number;
  price: number;
  isFeatured: boolean;
  tags: string | null;
}

interface Props {
  events: Event[];
  locale: string;
}

function getCategoryGradient(cat: string) {
  switch (cat) {
    case 'music':   return 'from-violet-600 to-purple-800';
    case 'fashion': return 'from-pink-600 to-rose-800';
    case 'both':    return 'from-indigo-600 to-violet-800';
    default:        return 'from-teal-600 to-emerald-800';
  }
}

function getCategoryInfo(cat: string) {
  switch (cat) {
    case 'music':   return { emoji: '🎵', label: 'Musique' };
    case 'fashion': return { emoji: '👗', label: 'Mode' };
    case 'both':    return { emoji: '🎭', label: 'Culture' };
    default:        return { emoji: '✨', label: 'Événement' };
  }
}

const FILTERS = [
  { key: 'all', label: 'Tous' },
  { key: 'music', label: '🎵 Musique' },
  { key: 'fashion', label: '👗 Mode' },
  { key: 'both', label: '🎭 Culture' },
];

export default function EventsClient({ events, locale }: Props) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return events.filter(e => {
      const matchCat = activeFilter === 'all' || e.category === activeFilter;
      const matchSearch = !search || (
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.location.toLowerCase().includes(search.toLowerCase())
      );
      return matchCat && matchSearch;
    });
  }, [events, activeFilter, search]);

  return (
    <div className="min-h-screen bg-charbon">
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-charbon to-charbon" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-neon/5 via-transparent to-transparent" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-pur/60 mb-8">
            🗓️ {events.length} événements à venir
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-pur mb-6 leading-tight">
            Événements{' '}
            <span className="bg-gradient-to-r from-neon via-violet-400 to-pink-400 bg-clip-text text-transparent">
              Culturels
            </span>
          </h1>
          <p className="text-xl text-pur/60 max-w-3xl mx-auto mb-10">
            Musique, mode, art, traditions — découvrez et participez aux événements qui font vibrer la culture mondiale.
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto mb-6 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pur/40" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher un événement ou une ville..."
              className="w-full bg-secondaire border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-white text-sm placeholder-pur/30 focus:outline-none focus:border-neon/40 transition-all"
            />
          </div>

          {/* Filtres */}
          <div className="flex flex-wrap gap-3 justify-center">
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveFilter(key)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === key
                    ? 'bg-neon/20 border border-neon/40 text-neon'
                    : 'border border-white/10 text-pur/60 hover:border-neon/30 hover:text-pur'
                }`}
              >
                {label}
                {key !== 'all' && (
                  <span className="ml-1.5 text-xs opacity-50">
                    ({events.filter(e => e.category === key).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Events grid */}
      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-pur/40">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl">Aucun événement trouvé</p>
              <button
                onClick={() => { setActiveFilter('all'); setSearch(''); }}
                className="mt-4 text-sm text-neon hover:text-teal-300 transition-colors"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((event) => {
                const tags: string[] = (() => { try { return JSON.parse(event.tags || '[]'); } catch { return []; } })();
                const { emoji, label } = getCategoryInfo(event.category);

                return (
                  <div
                    key={event.id}
                    className="group bg-secondaire rounded-2xl overflow-hidden border border-white/5 hover:border-neon/20 hover:shadow-2xl hover:shadow-neon/5 transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Image header */}
                    <div className={`relative h-52 bg-gradient-to-br ${getCategoryGradient(event.category)}`}>
                      {event.imageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={event.imageUrl}
                          alt={event.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-300"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-xs font-medium bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full">
                          {emoji} {label}
                        </span>
                        {event.isFeatured && (
                          <span className="text-xs font-medium bg-neon/30 backdrop-blur-sm text-neon px-3 py-1 rounded-full flex items-center gap-1">
                            <Star className="w-3 h-3" /> Featured
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-4 right-4">
                        <span className={`text-sm font-bold px-3 py-1.5 rounded-full ${
                          event.price === 0
                            ? 'bg-emerald-500 text-white'
                            : 'bg-white/20 backdrop-blur-sm text-white'
                        }`}>
                          {event.price === 0 ? 'Gratuit' : `${event.price}€`}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-pur mb-2 group-hover:text-neon transition-colors line-clamp-1">
                        {event.title}
                      </h3>
                      <p className="text-pur/50 text-sm mb-4 line-clamp-2">{event.description}</p>

                      <div className="space-y-1.5 mb-4 text-sm text-pur/60">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-neon/50 shrink-0" />
                          {new Date(event.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-neon/50 shrink-0" />
                          {event.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-neon/50 shrink-0" />
                          {event.attendees.toLocaleString('fr-FR')} participants attendus
                        </div>
                      </div>

                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-xs bg-white/5 text-pur/40 px-2 py-0.5 rounded-full">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-neon/10 to-purple-500/10 hover:from-neon/20 hover:to-purple-500/20 border border-neon/20 hover:border-neon/50 text-neon font-medium py-3 px-4 rounded-xl transition-all">
                        <Ticket className="w-4 h-4" />
                        Participer à l&apos;événement
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA organiser */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-r from-neon/5 via-transparent to-purple-500/5">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-pur mb-4">
            Organisez votre événement culturel
          </h2>
          <p className="text-pur/50 mb-8 max-w-2xl mx-auto">
            Partagez votre passion avec la communauté Worldwide Cultural Heritage mondiale et touchez des passionnés dans 195 pays.
          </p>
          <Link
            href={`/${locale}/auth/login`}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-neon to-teal-500 text-charbon font-semibold px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-neon/20 transition-all"
          >
            🎉 Créer un événement
          </Link>
        </div>
      </section>
    </div>
  );
}

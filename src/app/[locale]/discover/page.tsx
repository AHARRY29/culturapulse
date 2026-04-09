import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import CulturalDiscovery from '@/components/features/CulturalDiscovery';
import { Globe, Sparkles, TrendingUp, MapPin } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface Props { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  return {
    title: 'Découvrir | Worldwide Cultural Heritage',
    description: 'Explorez les cultures du monde entier — musique, mode, art, traditions de 195+ pays.',
  };
}

export default function DiscoverPage({ params: { locale } }: Props) {
  const stats = [
    { icon: Globe, value: '195+', label: 'Pays' },
    { icon: Sparkles, value: '1M+', label: 'Contenus' },
    { icon: TrendingUp, value: '50K+', label: 'Nouveautés/mois' },
    { icon: MapPin, value: '500+', label: 'Villes' },
  ];

  const categories = [
    {
      title: 'Musique Mondiale',
      desc: 'Des rythmes africains aux mélodies asiatiques',
      count: '250K+ titres',
      img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&auto=format',
      href: `/${locale}/music`,
      gradient: 'from-neon/50 to-teal-600/50',
    },
    {
      title: 'Mode & Style',
      desc: 'Tendances et traditions vestimentaires',
      count: '180K+ looks',
      img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format',
      href: `/${locale}/fashion`,
      gradient: 'from-purple-600/50 to-pink-600/50',
    },
    {
      title: 'Art & Créativité',
      desc: 'Expressions artistiques contemporaines',
      count: '320K+ œuvres',
      img: 'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=600&auto=format',
      href: `/${locale}/events`,
      gradient: 'from-yellow-500/50 to-orange-500/50',
    },
    {
      title: 'Traditions & Festivals',
      desc: 'Célébrations et coutumes ancestrales',
      count: '95K+ événements',
      img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format',
      href: `/${locale}/events`,
      gradient: 'from-red-500/50 to-rose-700/50',
    },
  ];

  return (
    <div className="min-h-screen bg-charbon">
      {/* Hero */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-charbon to-charbon" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-neon/5 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-neon/10 border border-neon/20 rounded-full px-4 py-1.5 mb-6 text-neon text-sm">
            <Sparkles className="w-4 h-4" />
            Propulsé par Groq IA
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Découvrez les{' '}
            <span className="bg-gradient-to-r from-neon to-teal-400 bg-clip-text text-transparent">
              Cultures
            </span>{' '}
            du Monde
          </h1>

          <p className="text-xl text-pur/60 mb-12 max-w-2xl mx-auto">
            Musique, mode, art, traditions — explorez la richesse de 195+ pays avec des recommandations IA personnalisées.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="bg-secondaire/60 backdrop-blur border border-white/5 rounded-2xl p-5 text-center">
                <Icon className="w-5 h-5 text-neon mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{value}</div>
                <div className="text-xs text-pur/50 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-secondaire/20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white mb-8">Explorer par catégorie</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map(({ title, desc, count, img, href, gradient }) => (
              <Link
                key={title}
                href={href}
                className="group relative rounded-2xl overflow-hidden border border-white/5 hover:border-neon/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-neon/5"
              >
                <div className="relative h-44">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${gradient} opacity-80`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-charbon/90 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="text-xs text-white/70 mb-1">{count}</div>
                    <h3 className="text-white font-bold text-sm">{title}</h3>
                  </div>
                </div>
                <div className="bg-secondaire px-4 py-3">
                  <p className="text-pur/50 text-xs leading-relaxed">{desc}</p>
                  <span className="mt-2 inline-block text-xs text-neon group-hover:text-teal-300 transition-colors font-medium">
                    Explorer →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Discovery component */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">Découverte Personnalisée</h2>
              <p className="text-pur/50 text-sm mt-1">Notre IA génère des contenus culturels adaptés à vos goûts</p>
            </div>
            <Link
              href={`/${locale}/ai`}
              className="hidden md:flex items-center gap-2 text-sm text-neon hover:text-teal-300 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Générateur IA complet
            </Link>
          </div>
          <CulturalDiscovery />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondaire/20">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-4">Prêt pour votre voyage culturel ?</h2>
          <p className="text-pur/60 mb-8">
            Créez votre compte pour des recommandations ultra-personnalisées et rejoignez la communauté mondiale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${locale}/auth/register`}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-neon to-teal-500 text-charbon font-semibold px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-neon/20 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Commencer gratuitement
            </Link>
            <Link
              href={`/${locale}/ai`}
              className="inline-flex items-center justify-center gap-2 border border-white/10 text-white px-8 py-3 rounded-xl hover:border-neon/30 hover:bg-white/5 transition-all"
            >
              Essayer l&apos;IA
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

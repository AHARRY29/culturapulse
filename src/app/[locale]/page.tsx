import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Globe, Sparkles, Users, ArrowRight, Music, Shirt, Calendar, Zap, Shield, Star } from 'lucide-react';
import CulturalDiscovery from '@/components/features/CulturalDiscovery';

export const dynamic = 'force-dynamic';

interface HomePageProps {
  params: { locale: string };
}

export const metadata: Metadata = {
  title: 'Worldwide Cultural Heritage — Hub Culturel Mondial',
  description: 'Découvrez, partagez et connectez-vous avec les cultures du monde entier. Musique, mode, art et traditions de 195+ pays.',
  openGraph: {
    title: 'Worldwide Cultural Heritage — Connectez les Cultures du Monde',
    description: 'Rejoignez la plus grande communauté culturelle mondiale',
  },
};

export default async function HomePage({ params: { locale } }: HomePageProps) {
  const features = [
    {
      icon: Globe,
      title: 'Découverte Mondiale',
      description: 'Explorez les cultures de plus de 195 pays via la musique, la mode, l\'art et les traditions.',
      color: 'text-neon',
      bg: 'bg-neon/10',
    },
    {
      icon: Sparkles,
      title: 'IA Personnalisée',
      description: 'Groq LLaMA 3.3 génère des recommandations ultra-ciblées basées sur vos goûts culturels.',
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
    },
    {
      icon: Users,
      title: 'Communauté Globale',
      description: 'Connectez-vous avec des passionnés de culture et partagez vos découvertes en temps réel.',
      color: 'text-teal-400',
      bg: 'bg-teal-500/10',
    },
    {
      icon: Shield,
      title: 'Éthique & Respect',
      description: 'Pas de data-farming, pas de pub invasive. Vos données vous appartiennent.',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
  ];

  const navHighlights = [
    { icon: Music, label: 'Musique', desc: '250 000+ titres mondiaux', href: `/${locale}/music`, color: 'from-neon/20 to-teal-500/20', iconColor: 'text-neon' },
    { icon: Shirt, label: 'Mode', desc: 'Looks & tendances IA', href: `/${locale}/fashion`, color: 'from-purple-500/20 to-pink-500/20', iconColor: 'text-purple-400' },
    { icon: Calendar, label: 'Événements', desc: 'Concerts & festivals', href: `/${locale}/events`, color: 'from-orange-500/20 to-red-500/20', iconColor: 'text-orange-400' },
    { icon: Zap, label: 'Discover', desc: 'Recommandations IA live', href: `/${locale}/discover`, color: 'from-yellow-500/20 to-orange-500/20', iconColor: 'text-yellow-400' },
  ];

  const stats = [
    { value: '195+', label: 'Pays Représentés' },
    { value: '1M+', label: 'Contenus Culturels' },
    { value: '50K+', label: 'Membres Actifs' },
    { value: '30+', label: 'Genres Musicaux' },
  ];

  const testimonials = [
    { name: 'Amara K.', origin: 'Abidjan → Paris', text: 'Worldwide Cultural Heritage m\'a fait redécouvrir Afrobeats et m\'a connecté avec une communauté incroyable.' },
    { name: 'Haruki T.', origin: 'Tokyo → Berlin', text: 'Les recommandations IA sont bluffantes — elles comprennent vraiment mes goûts J-Pop / K-Pop.' },
    { name: 'Sofia M.', origin: 'São Paulo → London', text: 'Enfin une plateforme qui respecte la Bossa Nova autant que l\'EDM. Parfaite.' },
  ];

  return (
    <div className="min-h-screen bg-charbon">
      {/* Hero */}
      <section className="relative pt-28 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-charbon to-charbon" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-neon/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-neon/10 border border-neon/20 rounded-full px-4 py-1.5 mb-8 text-neon text-sm">
            <Globe className="w-4 h-4" />
            Hub Culturel Mondial — 195+ pays
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Connectez les{' '}
            <span className="bg-gradient-to-r from-neon to-teal-400 bg-clip-text text-transparent">
              Cultures
            </span>{' '}
            du Monde
          </h1>

          <p className="text-xl text-pur/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Musique, mode, art — explorez, partagez et découvrez la richesse culturelle mondiale
            avec des recommandations IA ultra-personnalisées.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href={`/${locale}/auth/register`}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-neon to-teal-500 text-charbon font-semibold px-8 py-3.5 rounded-xl hover:shadow-lg hover:shadow-neon/20 transition-all duration-300"
            >
              Commencer Gratuitement
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/${locale}/discover`}
              className="inline-flex items-center gap-2 bg-secondaire border border-white/10 text-white font-semibold px-8 py-3.5 rounded-xl hover:border-neon/30 transition-all duration-300"
            >
              Explorer les Cultures
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map(({ value, label }) => (
              <div key={label} className="bg-secondaire/60 backdrop-blur border border-white/5 rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-white mb-0.5">{value}</div>
                <div className="text-xs text-pur/50">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nav Highlights */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {navHighlights.map(({ icon: Icon, label, desc, href, color, iconColor }) => (
              <Link
                key={label}
                href={href}
                className={`group bg-gradient-to-br ${color} border border-white/5 rounded-2xl p-5 hover:border-white/20 transition-all duration-300 hover:-translate-y-1`}
              >
                <Icon className={`w-7 h-7 ${iconColor} mb-3`} />
                <p className="text-white font-semibold text-sm mb-0.5">{label}</p>
                <p className="text-pur/50 text-xs">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Discovery */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Découvrez Maintenant</h2>
            <p className="text-pur/60">Contenu culturel personnalisé par notre IA</p>
          </div>
          <CulturalDiscovery />
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondaire/20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Pourquoi Worldwide Cultural Heritage ?</h2>
            <p className="text-pur/60 max-w-xl mx-auto">
              Une plateforme qui respecte la diversité culturelle et utilise l'IA de façon éthique.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map(({ icon: Icon, title, description, color, bg }) => (
              <div key={title} className="bg-secondaire rounded-2xl border border-white/5 p-6">
                <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <h3 className="text-white font-semibold mb-2">{title}</h3>
                <p className="text-pur/60 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Ils l'adorent</h2>
            <p className="text-pur/60">Des membres du monde entier partagent leur expérience</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map(({ name, origin, text }) => (
              <div key={name} className="bg-secondaire rounded-2xl border border-white/5 p-6">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-pur/70 text-sm leading-relaxed mb-4">&ldquo;{text}&rdquo;</p>
                <div>
                  <p className="text-white font-semibold text-sm">{name}</p>
                  <p className="text-pur/40 text-xs">{origin}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto text-center px-6">
          <Sparkles className="w-10 h-10 text-neon mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Prêt à Voyager Culturellement ?</h2>
          <p className="text-pur/60 mb-8">
            Gratuit, sans pub, sans data-farming. Juste de la culture, pour vous.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${locale}/auth/register`}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-neon to-teal-500 text-charbon font-semibold px-8 py-3.5 rounded-xl hover:shadow-lg hover:shadow-neon/20 transition-all"
            >
              Créer mon compte — c'est gratuit
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/${locale}/auth/login`}
              className="inline-flex items-center justify-center bg-secondaire border border-white/10 text-white font-semibold px-8 py-3.5 rounded-xl hover:border-neon/30 transition-all"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

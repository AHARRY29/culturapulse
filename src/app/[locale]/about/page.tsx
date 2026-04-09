import type { Metadata } from 'next';
import Link from 'next/link';
import { Globe, Music, Shirt, Users, Sparkles, Heart, Zap, Shield } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'À Propos | Worldwide Cultural Heritage',
  description: 'Découvrez Worldwide Cultural Heritage — la plateforme qui connecte les cultures du monde entier via la musique, la mode et l\'art.',
};

interface Props { params: { locale: string } }

export default function AboutPage({ params: { locale } }: Props) {
  const team = [
    { name: 'Amara K.', role: 'Fondatrice & CEO', bio: 'Passionnée de musique mondiale et de diaspora africaine', avatar: 'AK', color: 'from-neon/40 to-teal-500/40' },
    { name: 'Jean-Marc V.', role: 'CTO', bio: 'Développeur full-stack, fan de culture asiatique', avatar: 'JV', color: 'from-purple-500/40 to-blue-500/40' },
    { name: 'Salma R.', role: 'Head of Design', bio: 'Designer UX passionnée d\'art contemporain', avatar: 'SR', color: 'from-pink-500/40 to-orange-500/40' },
    { name: 'Marcus T.', role: 'Head of AI', bio: 'Chercheur IA, spécialiste en recommendation systems', avatar: 'MT', color: 'from-yellow-500/40 to-red-500/40' },
  ];

  const values = [
    { icon: Globe, title: 'Diversité Culturelle', desc: 'Chaque culture mérite d\'être célébrée, comprise et partagée. Nous représentons 195+ pays.', color: 'text-neon' },
    { icon: Heart, title: 'Communauté Avant Tout', desc: 'Les connexions humaines sont au cœur de Worldwide Cultural Heritage. La technologie au service des liens.', color: 'text-red-400' },
    { icon: Zap, title: 'Innovation IA', desc: 'Groq LLaMA 3.3 pour des recommandations culturelles ultra-personnalisées en temps réel.', color: 'text-yellow-400' },
    { icon: Shield, title: 'Éthique & Respect', desc: 'Pas de data-farming, pas de publicité invasive. Vos données vous appartiennent.', color: 'text-blue-400' },
  ];

  const stats = [
    { value: '195+', label: 'Pays Représentés' },
    { value: '1M+', label: 'Contenus Culturels' },
    { value: '50K+', label: 'Membres Actifs' },
    { value: '30+', label: 'Genres Musicaux' },
  ];

  return (
    <div className="min-h-screen bg-charbon">
      {/* Hero */}
      <section className="relative pt-28 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-charbon to-charbon" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-neon/5 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-neon/10 border border-neon/20 rounded-full px-4 py-1.5 mb-8 text-neon text-sm">
            <Globe className="w-4 h-4" />
            Notre mission
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Connecter les{' '}
            <span className="bg-gradient-to-r from-neon to-teal-400 bg-clip-text text-transparent">
              Cultures
            </span>{' '}
            du Monde
          </h1>
          <p className="text-xl text-pur/60 max-w-2xl mx-auto leading-relaxed">
            Worldwide Cultural Heritage est né d&apos;une conviction simple : la musique, la mode et l&apos;art sont des langages universels
            qui dépassent les frontières. Notre mission est de vous faire voyager culturellement au quotidien.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-secondaire/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-bold text-white mb-1">{value}</div>
                <div className="text-sm text-pur/50">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-6">Notre Histoire</h2>
          <div className="space-y-4 text-pur/70 leading-relaxed">
            <p>
              Worldwide Cultural Heritage est né en 2024 de la rencontre de quatre passionnés de cultures du monde,
              frustrés par les plateformes existantes qui réduisent la diversité culturelle à un algorithme
              de popularité occidental.
            </p>
            <p>
              Notre équipe multiculture — présente à Paris, Abidjan, Séoul et São Paulo — a développé
              une plateforme qui place la <strong className="text-white">découverte authentique</strong> au centre de l&apos;expérience.
              Pas de bulles de filtre. Pas de culture dominante.
            </p>
            <p>
              Aujourd&apos;hui, Worldwide Cultural Heritage utilise l&apos;intelligence artificielle (Groq LLaMA 3.3) pour
              vous proposer des recommandations qui respectent la richesse et la complexité de chaque
              tradition culturelle, qu&apos;elle vienne du Nigeria, du Japon, du Brésil ou de Suède.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondaire/20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Nos Valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="bg-secondaire rounded-2xl border border-white/5 p-6">
                <Icon className={`w-8 h-8 ${color} mb-4`} />
                <h3 className="text-white font-semibold mb-2">{title}</h3>
                <p className="text-pur/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Ce Que Nous Offrons</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Music, title: 'Musique Mondiale', desc: '250 000+ titres de 195 pays, classés par genre, pays et émotion. Playlist IA en 2 secondes.', color: 'text-neon', bg: 'bg-neon/5' },
              { icon: Shirt, title: 'Mode & Tendances', desc: 'Des sneakers New York aux tissus wax d\'Abidjan. Looks complets générés par notre IA.', color: 'text-purple-400', bg: 'bg-purple-500/5' },
              { icon: Users, title: 'Communauté', desc: 'Partagez vos découvertes, créez des playlists, connectez-vous avec des passionnés du monde entier.', color: 'text-teal-400', bg: 'bg-teal-500/5' },
            ].map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className={`${bg} rounded-2xl border border-white/5 p-6 text-center`}>
                <div className={`inline-flex w-12 h-12 rounded-xl items-center justify-center ${bg} border border-white/10 mb-4`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="text-white font-semibold mb-2">{title}</h3>
                <p className="text-pur/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-secondaire/20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">L&apos;Équipe</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {team.map(({ name, role, bio, avatar, color }) => (
              <div key={name} className="bg-secondaire rounded-2xl border border-white/5 p-5 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold shrink-0`}>
                  {avatar}
                </div>
                <div>
                  <p className="text-white font-semibold">{name}</p>
                  <p className="text-neon text-xs mb-1">{role}</p>
                  <p className="text-pur/50 text-xs">{bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto text-center px-6">
          <Sparkles className="w-10 h-10 text-neon mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Rejoignez l&apos;Aventure</h2>
          <p className="text-pur/60 mb-8">Gratuit, sans pub, sans data-farming. Juste de la culture, pour vous.</p>
          <Link
            href={`/${locale}/auth/register`}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-neon to-teal-500 text-charbon font-semibold px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-neon/20 transition-all"
          >
            Créer mon compte gratuit
          </Link>
        </div>
      </section>
    </div>
  );
}

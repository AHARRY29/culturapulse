import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Musique Mondiale — Worldwide Cultural Heritage',
  description: 'Explorez les scènes musicales de 195 pays. Playlists personnalisées par IA.',
};

const genres = [
  {
    name: 'Afrobeats',
    origin: 'Nigeria · Ghana',
    description: 'Rythmes africains fusionnés avec influences R&B et dancehall occidentaux',
    artists: ['Burna Boy', 'Wizkid', 'Tems'],
    color: 'from-orange-500 to-yellow-700',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=350&fit=crop&auto=format',
    tracks: 1240,
    emoji: '🥁',
  },
  {
    name: 'Rap Français',
    origin: 'France · Belgique',
    description: 'Paroles ciselées, production trap et boom bap sur la scène hexagonale',
    artists: ['Ninho', 'Hamza', 'Damso'],
    color: 'from-blue-600 to-indigo-800',
    image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=500&h=350&fit=crop&auto=format',
    tracks: 892,
    emoji: '🎤',
  },
  {
    name: 'J-Pop & City Pop',
    origin: 'Japon · Tokyo',
    description: 'Pop japonaise nostalgique et synthétique née des néons de Tokyo',
    artists: ['Yoasobi', 'Ado', 'Fujii Kaze'],
    color: 'from-pink-500 to-rose-700',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=500&h=350&fit=crop&auto=format',
    tracks: 756,
    emoji: '🌸',
  },
  {
    name: 'Cumbia & Latin',
    origin: 'Colombie · Mexique',
    description: 'Fusion latino aux rythmes entraînants du continent américain',
    artists: ['Bad Bunny', 'J Balvin', 'Karol G'],
    color: 'from-red-500 to-orange-700',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500&h=350&fit=crop&auto=format',
    tracks: 634,
    emoji: '💃',
  },
  {
    name: 'Jazz Modal',
    origin: 'USA · Europe',
    description: "Improvisation libre et harmonie modale — de Miles Davis à aujourd'hui",
    artists: ['Miles Davis', 'Kamasi Washington', 'Coltrane'],
    color: 'from-amber-700 to-yellow-900',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=500&h=350&fit=crop&auto=format',
    tracks: 445,
    emoji: '🎷',
  },
  {
    name: 'Indie Folk',
    origin: 'UK · Scandinavie',
    description: 'Songwriting introspectif et arrangements acoustiques organiques',
    artists: ['Bon Iver', 'Fleet Foxes', 'Big Thief'],
    color: 'from-green-600 to-teal-800',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&h=350&fit=crop&auto=format',
    tracks: 521,
    emoji: '🎸',
  },
];

export default function MusicPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <div className="min-h-screen bg-charbon">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/25 via-charbon to-charbon" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-violet-800/20 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-pur/60 mb-8">
            🎵 Explorez 195+ scènes musicales mondiales
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-pur mb-6 leading-tight">
            Musique{' '}
            <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              Mondiale
            </span>
          </h1>
          <p className="text-xl text-pur/60 max-w-3xl mx-auto mb-10">
            De l&apos;Afrique à Tokyo, de Paris à São Paulo — les scènes musicales les plus vibrantes du monde, curées par IA.
          </p>
          <Link
            href={`/${locale}/ai`}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-pink-600 text-white font-semibold px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-violet-500/20 transition-all text-lg"
          >
            ✨ Playlist IA personnalisée
          </Link>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <section className="py-10 bg-secondaire border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              ['195+', 'Pays représentés'],
              ['1M+', 'Titres indexés'],
              ['50k+', 'Artistes'],
              ['30+', 'Genres'],
            ].map(([num, lbl]) => (
              <div key={lbl}>
                <div className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                  {num}
                </div>
                <div className="text-pur/50 text-sm mt-1">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Genres ────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-pur mb-2">Explorer par genre</h2>
          <p className="text-pur/40 mb-12">Plongez dans une scène musicale et laissez l&apos;IA vous guider.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {genres.map((genre) => (
              <div
                key={genre.name}
                className="group bg-secondaire rounded-2xl overflow-hidden border border-white/5 hover:border-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={genre.image}
                    alt={genre.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${genre.color} opacity-40`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <div className="absolute bottom-3 left-4 text-2xl">{genre.emoji}</div>
                  <div className="absolute top-3 right-3">
                    <span className="text-xs bg-black/60 backdrop-blur-sm text-white/80 px-2 py-1 rounded-full">
                      {genre.tracks.toLocaleString('fr-FR')} titres
                    </span>
                  </div>
                </div>

                {/* Contenu */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-pur group-hover:text-violet-300 transition-colors">
                      {genre.name}
                    </h3>
                    <span className="text-xs text-pur/30 mt-1 text-right">{genre.origin}</span>
                  </div>
                  <p className="text-pur/50 text-sm mb-4">{genre.description}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {genre.artists.map((a) => (
                      <span key={a} className="text-xs bg-violet-500/10 text-violet-300/70 px-2 py-0.5 rounded-full border border-violet-500/10">
                        {a}
                      </span>
                    ))}
                  </div>

                  <button className="w-full text-sm font-medium text-violet-400 hover:text-violet-300 flex items-center justify-center gap-2 py-2.5 border border-violet-500/20 hover:border-violet-500/50 hover:bg-violet-500/5 rounded-xl transition-all">
                    Écouter ce genre →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA IA ────────────────────────────────────────────── */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-br from-violet-900/15 to-charbon">
        <div className="max-w-4xl mx-auto text-center px-6">
          <div className="text-5xl mb-6">🤖</div>
          <h2 className="text-3xl md:text-4xl font-bold text-pur mb-4">
            Laisse l&apos;IA créer ta playlist parfaite
          </h2>
          <p className="text-pur/50 mb-8 max-w-2xl mx-auto">
            Dis-nous tes humeurs, tes artistes favoris et l&apos;occasion — Worldwide Cultural Heritage génère une playlist 100% personnalisée en quelques secondes.
          </p>
          <Link
            href={`/${locale}/ai`}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-violet-600 to-pink-600 text-white font-semibold px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-violet-500/20 transition-all text-lg"
          >
            ✨ Générer ma playlist →
          </Link>
        </div>
      </section>
    </div>
  );
}

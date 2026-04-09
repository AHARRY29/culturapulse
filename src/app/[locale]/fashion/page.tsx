import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Mode & Culture — Worldwide Cultural Heritage',
  description: 'Tendances mode mondiales et looks personnalisés par IA sur Worldwide Cultural Heritage.',
};

const styles = [
  {
    name: 'Streetwear',
    origin: 'USA · NYC · Paris',
    description: 'Hoodies, sneakers et bombers — la rue comme podium mondial',
    brands: ['Supreme', 'Off-White', 'Palace'],
    color: 'from-gray-600 to-gray-900',
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=500&h=350&fit=crop&auto=format',
    pieces: 3400,
    emoji: '🧢',
  },
  {
    name: 'Vintage & Thrift',
    origin: 'Europe · USA',
    description: 'Mode circulaire — pièces uniques des décennies passées remises au goût du jour',
    brands: ["Levi's vintage", 'Carhartt', 'Champion'],
    color: 'from-amber-700 to-orange-900',
    image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=500&h=350&fit=crop&auto=format',
    pieces: 2100,
    emoji: '🧣',
  },
  {
    name: 'Batik & Wax',
    origin: "Afrique de l'Ouest",
    description: 'Textiles africains traditionnels revisités par la mode contemporaine mondiale',
    brands: ['Diarrablu', 'Christie Brown', 'Moshions'],
    color: 'from-orange-600 to-red-800',
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=500&h=350&fit=crop&auto=format',
    pieces: 890,
    emoji: '🌺',
  },
  {
    name: 'Harajuku',
    origin: 'Japon · Tokyo',
    description: 'Décadence colorée et sous-cultures fashion nées des rues de Shibuya',
    brands: ['Comme des Garçons', 'BAPE', 'A-Cold-Wall'],
    color: 'from-pink-600 to-purple-800',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=500&h=350&fit=crop&auto=format',
    pieces: 1560,
    emoji: '🌸',
  },
  {
    name: 'Sartorial',
    origin: 'Italie · UK',
    description: "Tailleur sur mesure et excellence artisanale à l'italienne",
    brands: ['Loro Piana', 'Brunello Cucinelli', 'Kiton'],
    color: 'from-slate-600 to-slate-900',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4648?w=500&h=350&fit=crop&auto=format',
    pieces: 720,
    emoji: '👔',
  },
  {
    name: 'Sustainable',
    origin: 'Mondial',
    description: 'Mode responsable, matières éco-certifiées et fabrication éthique et transparente',
    brands: ['Patagonia', 'Eileen Fisher', 'Veja'],
    color: 'from-green-700 to-emerald-900',
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=500&h=350&fit=crop&auto=format',
    pieces: 1230,
    emoji: '🌿',
  },
];

export default function FashionPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <div className="min-h-screen bg-charbon">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-900/20 via-charbon to-charbon" />
        <div className="absolute top-0 left-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-pink-800/15 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-pur/60 mb-8">
            👗 Tendances de 195 cultures
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-pur mb-6 leading-tight">
            Mode &amp;{' '}
            <span className="bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400 bg-clip-text text-transparent">
              Culture
            </span>
          </h1>
          <p className="text-xl text-pur/60 max-w-3xl mx-auto mb-10">
            De l&apos;Afrique à Tokyo, de Paris à São Paulo — les créations les plus inspirantes du monde, adaptées à ton style unique.
          </p>
          <Link
            href={`/${locale}/ai`}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-600 to-orange-500 text-white font-semibold px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-pink-500/20 transition-all text-lg"
          >
            ✨ Mon look IA
          </Link>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <section className="py-10 bg-secondaire border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              ['10k+', 'Looks curés'],
              ['195+', 'Cultures'],
              ['6', 'Styles majeurs'],
              ['IA', 'Personnalisée'],
            ].map(([num, lbl]) => (
              <div key={lbl}>
                <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
                  {num}
                </div>
                <div className="text-pur/50 text-sm mt-1">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Styles ────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-pur mb-2">Explorer par style</h2>
          <p className="text-pur/40 mb-12">Trouvez l&apos;esthétique qui vous ressemble, de n&apos;importe quelle culture.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {styles.map((style) => (
              <div
                key={style.name}
                className="group bg-secondaire rounded-2xl overflow-hidden border border-white/5 hover:border-pink-500/30 hover:shadow-2xl hover:shadow-pink-500/10 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={style.image}
                    alt={style.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${style.color} opacity-40`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <div className="absolute bottom-3 left-4 text-2xl">{style.emoji}</div>
                  <div className="absolute top-3 right-3">
                    <span className="text-xs bg-black/60 backdrop-blur-sm text-white/80 px-2 py-1 rounded-full">
                      {style.pieces.toLocaleString('fr-FR')} pièces
                    </span>
                  </div>
                </div>

                {/* Contenu */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-pur group-hover:text-pink-300 transition-colors">
                      {style.name}
                    </h3>
                    <span className="text-xs text-pur/30 mt-1 text-right">{style.origin}</span>
                  </div>
                  <p className="text-pur/50 text-sm mb-4">{style.description}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {style.brands.map((b) => (
                      <span key={b} className="text-xs bg-pink-500/10 text-pink-300/70 px-2 py-0.5 rounded-full border border-pink-500/10">
                        {b}
                      </span>
                    ))}
                  </div>

                  <button className="w-full text-sm font-medium text-pink-400 hover:text-pink-300 flex items-center justify-center gap-2 py-2.5 border border-pink-500/20 hover:border-pink-500/50 hover:bg-pink-500/5 rounded-xl transition-all">
                    Explorer ce style →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA IA ────────────────────────────────────────────── */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-br from-pink-900/15 to-charbon">
        <div className="max-w-4xl mx-auto text-center px-6">
          <div className="text-5xl mb-6">👗</div>
          <h2 className="text-3xl md:text-4xl font-bold text-pur mb-4">
            Ton look parfait par IA
          </h2>
          <p className="text-pur/50 mb-8 max-w-2xl mx-auto">
            Décris ton style, l&apos;occasion et tes préférences — Worldwide Cultural Heritage te propose un look complet avec des pièces issues des meilleures cultures mode.
          </p>
          <Link
            href={`/${locale}/ai`}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-600 to-orange-500 text-white font-semibold px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-pink-500/20 transition-all text-lg"
          >
            ✨ Créer mon look →
          </Link>
        </div>
      </section>
    </div>
  );
}

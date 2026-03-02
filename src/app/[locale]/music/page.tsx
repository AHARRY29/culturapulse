import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Musique — CulturaPulse',
  description: 'Découvrez des recommandations musicales personnalisées par IA sur CulturaPulse.',
};

export default function MusicPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">Musique Mondiale</h1>
        <p className="text-white/70 text-lg mb-8 max-w-2xl">
          Explorez les scènes musicales de 195 pays. Playlists personnalisées, découvertes culturelles et artistes émergents — le tout curé par IA.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Afrobeats', 'Rap Français', 'J-Pop', 'Cumbia', 'Jazz Modal', 'Indie Folk'].map((genre) => (
            <div key={genre} className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-violet-500/30 transition-colors cursor-pointer">
              <h3 className="font-semibold text-white">{genre}</h3>
              <p className="text-white/50 text-sm mt-1">Découvrir →</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'IA Culturelle — CulturaPulse',
  description: 'Recommandations IA musicales et mode propulsées par Groq LLaMA sur CulturaPulse.',
};

export default function AIPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">Intelligence Culturelle</h1>
        <p className="text-white/70 text-lg mb-8">
          CulturaPulse utilise <strong className="text-violet-400">Groq LLaMA 3.3 70B</strong> — l&apos;un des modèles IA les plus rapides au monde — pour générer des recommandations culturelles personnalisées et authentiques.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-violet-500/10 rounded-2xl p-6 border border-violet-500/20">
            <h3 className="font-semibold text-violet-300 mb-2">🎵 Playlists IA</h3>
            <p className="text-white/60 text-sm">5 titres générés selon tes genres préférés, avec contexte culturel de chaque artiste.</p>
          </div>
          <div className="bg-violet-500/10 rounded-2xl p-6 border border-violet-500/20">
            <h3 className="font-semibold text-violet-300 mb-2">👗 Looks IA</h3>
            <p className="text-white/60 text-sm">Tenues complètes inspirées des tendances mondiales, adaptées à ta saison et ton style.</p>
          </div>
          <div className="bg-violet-500/10 rounded-2xl p-6 border border-violet-500/20">
            <h3 className="font-semibold text-violet-300 mb-2">🌍 Découverte Culturelle</h3>
            <p className="text-white/60 text-sm">Plonge dans des cultures méconnues : instruments, textiles, traditions vivantes.</p>
          </div>
          <div className="bg-violet-500/10 rounded-2xl p-6 border border-violet-500/20">
            <h3 className="font-semibold text-violet-300 mb-2">⚡ Temps réel</h3>
            <p className="text-white/60 text-sm">Réponses en moins de 2 secondes grâce à l&apos;infrastructure Groq Cloud.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

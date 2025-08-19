import Link from 'next/link';
import { ArrowLeft, Music, Shirt, TrendingUp, Sparkles } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CulturaPulse | Découvertes',
  description: 'Découvrez du contenu personnalisé avec notre IA LLaMA 70B gratuite.',
};

export default function DiscoverPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-charbon via-gray-900 to-charbon text-pur p-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center space-x-2 text-neon hover:text-neon/80 mb-8">
          <ArrowLeft className="w-5 h-5" />
          <span>Retour Accueil</span>
        </Link>
        
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
          🔍 Découvrir
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-neon/20 to-yellow-500/20 p-6 rounded-xl border border-neon/30">
            <Music className="w-12 h-12 text-neon mb-4" />
            <h2 className="text-2xl font-bold text-neon mb-4">Musique IA</h2>
            <p className="text-gray-300 mb-4">Playlists rap français générées par LLaMA 70B</p>
            <Link href="/ai-test" className="text-neon hover:text-neon/80 font-semibold">
              Explorer →
            </Link>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-6 rounded-xl border border-purple-500/30">
            <Shirt className="w-12 h-12 text-purple-400 mb-4" />
            <h2 className="text-2xl font-bold text-purple-400 mb-4">Looks Street</h2>
            <p className="text-gray-300 mb-4">Styles urbains Stone Island, Nike Jordan</p>
            <Link href="/ai-test" className="text-purple-400 hover:text-purple-300 font-semibold">
              Découvrir →
            </Link>
          </div>
        </div>

        <Link 
          href="/ai-test" 
          className="block bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-xl p-8 border border-teal-500/20 hover:scale-105 transition-all"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Sparkles className="w-8 h-8 text-teal-400" />
            <h2 className="text-3xl font-bold text-teal-400">IA LLaMA 70B</h2>
          </div>
          <p className="text-gray-300 text-lg">
            Testez nos recommandations ultra-personnalisées maintenant !
          </p>
        </Link>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';

// Définition des metadata pour le SEO
export const metadata: Metadata = {
  title: 'À propos | UrbanPulse',
  description: 'Découvrez la vision et la mission d\'UrbanPulse, où musique et mode s\'unissent pour créer une expérience urbaine unique et personnalisée.',
};

// Importation du composant client
import Link from 'next/link';
import { ArrowLeft, Zap, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-charbon via-gray-900 to-charbon text-pur p-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center space-x-2 text-neon hover:text-neon/80 mb-8">
          <ArrowLeft className="w-5 h-5" />
          <span>Retour Accueil</span>
        </Link>
        
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-neon to-purple-400 bg-clip-text text-transparent">
          À Propos de CulturaPulse
        </h1>
        
        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-6 mb-8 border border-green-500/20">
          <div className="flex items-center space-x-3">
            <Zap className="w-6 h-6 text-green-400" />
            <span className="text-green-400 font-semibold text-lg">Réseau Social Culturel Mondial avec IA Gratuite</span>
          </div>
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            CulturaPulse révolutionne la découverte culturelle en combinant intelligence artificielle avancée 
            et communauté passionnée pour vous offrir des recommandations musicales et mode ultra-personnalisées.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-secondaire/50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-neon mb-4">🤖 IA LLaMA 70B</h2>
              <p className="text-gray-300">
                Notre système utilise le modèle LLaMA 3.1 de 70 milliards de paramètres, 
                gratuitement via Groq, pour générer des recommandations plus précises que ChatGPT.
              </p>
            </div>
            
            <div className="bg-secondaire/50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-purple-400 mb-4">🎵 Musique Personnalisée</h2>
              <p className="text-gray-300">
                Playlists rap français, trap, R&B créées selon vos goûts exacts. 
                Artistes comme Ninho, Damso, Jul analysés par notre IA.
              </p>
            </div>
            
            <div className="bg-secondaire/50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-teal-400 mb-4">👔 Mode Streetwear</h2>
              <p className="text-gray-300">
                Looks urbains Stone Island, Nike Jordan, G-Star adaptés à votre style. 
                L'IA comprend les codes streetwear authentiques.
              </p>
            </div>
            
            <div className="bg-secondaire/50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-pink-400 mb-4">🌍 Communauté Globale</h2>
              <p className="text-gray-300">
                Connectez-vous avec des passionnés de culture urbaine du monde entier. 
                Support 30+ langues pour une expérience internationale.
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <Link 
              href="/ai-test" 
              className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-neon to-purple-500 text-charbon font-bold text-lg rounded-xl hover:scale-105 transition-all"
            >
              <Heart className="w-6 h-6" />
              <span>Tester l'IA Maintenant</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

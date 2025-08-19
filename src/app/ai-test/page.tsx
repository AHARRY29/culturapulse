import React from 'react';
import { AIService } from '@/lib/services/ai-service';

export default async function AITestPage() {
  console.log('🤖 Test de l\'IA en cours...');
  
  // Test du service IA avec votre clé Groq 
  const currentProvider = AIService.getCurrentProvider();
  
  // Générer une vraie recommandation de playlist avec LLaMA
  let testPlaylist;
  let testLook;
  let error = null;
  
  try {
    testPlaylist = await AIService.generatePlaylistRecommendation({
      musicGenres: ['rap français', 'trap'],
      artists: ['Nekfeu', 'Damso', 'Laylow']
    });
    
    testLook = await AIService.generateLookRecommendation({
      clothingStyles: ['streetwear', 'urbain'],
      favoriteColors: ['noir', 'blanc', 'rouge'],
      season: 'automne'
    });
  } catch (e: any) {
    error = e.message;
    console.error('Erreur IA:', e);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-charbon via-gray-900 to-charbon text-pur p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          🤖 <span className="text-neon">LLaMA 70B</span> via Groq - Test IA
        </h1>
        
        {/* Status IA */}
        <div className="bg-secondaire rounded-xl p-6 mb-8 border border-neon/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-neon">Status IA</h2>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-semibold">ACTIF</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Provider:</span>
              <span className="ml-2 text-neon font-bold">{currentProvider}</span>
            </div>
            <div>
              <span className="text-gray-400">Modèle:</span>
              <span className="ml-2 text-purple-400">LLaMA 3.1 70B</span>
            </div>
            <div>
              <span className="text-gray-400">Coût:</span>
              <span className="ml-2 text-green-400 font-bold">GRATUIT</span>
            </div>
            <div>
              <span className="text-gray-400">Vitesse:</span>
              <span className="ml-2 text-yellow-400">Lightning ⚡</span>
            </div>
          </div>
          
          {error && (
            <div className="mt-4 p-3 bg-red-900/50 border border-red-500 rounded text-red-300">
              <strong>Erreur:</strong> {error}
            </div>
          )}
        </div>

        {/* Test Playlist IA */}
        {testPlaylist && (
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6 mb-8 border border-purple-500/30">
            <h2 className="text-2xl font-bold mb-6 text-neon flex items-center">
              🎵 Playlist Générée par IA
              <span className="ml-3 text-xs bg-neon text-charbon px-2 py-1 rounded-full">LLaMA 70B</span>
            </h2>
            
            <div className="bg-charbon/70 rounded-lg p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-2">{testPlaylist.title}</h3>
              <p className="text-gray-300 mb-6">{testPlaylist.description}</p>
              
              <div className="grid gap-3">
                {testPlaylist.tracks?.map((track: any, index: number) => (
                  <div key={index} className="flex items-center justify-between bg-gray-800/50 rounded-lg p-4 hover:bg-gray-700/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-neon rounded-full flex items-center justify-center text-charbon font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-pur">{track.title}</p>
                        <p className="text-gray-400 text-sm">{track.artist}</p>
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm font-mono">{track.duration}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 flex flex-wrap gap-2">
                {testPlaylist.tags?.map((tag: string, index: number) => (
                  <span key={index} className="bg-neon/20 text-neon px-3 py-1 rounded-full text-xs font-semibold">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Test Look IA */}
        {testLook && (
          <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 rounded-xl p-6 mb-8 border border-teal-500/30">
            <h2 className="text-2xl font-bold mb-6 text-neon flex items-center">
              👔 Look Généré par IA
              <span className="ml-3 text-xs bg-teal-400 text-charbon px-2 py-1 rounded-full">LLaMA 70B</span>
            </h2>
            
            <div className="bg-charbon/70 rounded-lg p-6">
              <h3 className="text-xl font-bold text-teal-400 mb-2">{testLook.name}</h3>
              <p className="text-gray-300 mb-6">{testLook.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-800/50 rounded p-3">
                  <p className="text-xs text-gray-400 uppercase">Style</p>
                  <p className="font-semibold text-teal-300">{testLook.style}</p>
                </div>
                <div className="bg-gray-800/50 rounded p-3">
                  <p className="text-xs text-gray-400 uppercase">Occasion</p>
                  <p className="font-semibold text-teal-300">{testLook.occasion}</p>
                </div>
                <div className="bg-gray-800/50 rounded p-3">
                  <p className="text-xs text-gray-400 uppercase">Saison</p>
                  <p className="font-semibold text-teal-300">{testLook.season}</p>
                </div>
              </div>
              
              <div className="grid gap-3">
                {testLook.items?.map((item: any, index: number) => (
                  <div key={index} className="flex items-center justify-between bg-gray-800/50 rounded-lg p-4">
                    <div>
                      <p className="font-semibold text-pur">{item.name}</p>
                      <p className="text-gray-400 text-sm">{item.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-teal-300 font-semibold">{item.color}</p>
                      <p className="text-gray-500 text-xs">{item.brand}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 flex flex-wrap gap-2">
                {testLook.tags?.map((tag: string, index: number) => (
                  <span key={index} className="bg-teal-400/20 text-teal-300 px-3 py-1 rounded-full text-xs font-semibold">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="text-center">
          <div className="bg-secondaire rounded-xl p-6">
            <h3 className="text-xl font-bold text-neon mb-4">🚀 IA Ultra-Performante Activée !</h3>
            <p className="text-gray-300 mb-6">
              Votre CulturaPulse utilise maintenant <strong>LLaMA 3.1 70B</strong> gratuitement via Groq.
              Performances supérieures à ChatGPT avec 0€ de coût !
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/" className="bg-neon text-charbon px-6 py-3 rounded-lg font-bold hover:bg-neon/90 transition-colors">
                🏠 Retour Accueil
              </a>
              <a href="/dashboard" className="bg-purple-600 text-pur px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition-colors">
                📊 Tester Dashboard
              </a>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}

import React from 'react';
import { AIService } from '@/lib/services/ai-service';
import Link from 'next/link';

export default async function TestPage() {
  // Tester les services IA
  const providers = await AIService.testProviders();
  const currentProvider = AIService.getCurrentProvider();
  
  // Générer des exemples de données
  const testPlaylist = await AIService.generatePlaylistRecommendation({
    musicGenres: ['rap français', 'trap'],
    artists: ['Nekfeu', 'Damso']
  });
  
  const testLook = await AIService.generateLookRecommendation({
    clothingStyles: ['streetwear'],
    favoriteColors: ['noir', 'blanc'],
    season: 'automne'
  });

  return (
    <div className="min-h-screen bg-charbon text-pur p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-neon">🔬 CulturaPulse - Tests & Diagnostics</h1>
        
        {/* Status des services IA */}
        <div className="bg-secondaire rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-neon">📡 Status des Services IA</h2>
          <p className="mb-4">Provider actuel: <span className="text-neon font-bold">{currentProvider}</span></p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(providers).map(([provider, status]) => (
              <div key={provider} className="bg-charbon rounded p-4 border border-gray-700">
                <h3 className="font-bold capitalize mb-2">{provider}</h3>
                <p className="text-sm">{status}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Test Playlist */}
        <div className="bg-secondaire rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-neon">🎵 Test Playlist</h2>
          <div className="bg-charbon rounded p-4">
            <h3 className="text-xl font-bold text-neon mb-2">{testPlaylist.title}</h3>
            <p className="text-gray-300 mb-4">{testPlaylist.description}</p>
            
            <div className="space-y-2">
              {testPlaylist.tracks?.map((track: any, index: number) => (
                <div key={index} className="flex justify-between items-center bg-gray-800 rounded p-3">
                  <div>
                    <span className="font-semibold">{track.title}</span>
                    <span className="text-gray-400 ml-2">- {track.artist}</span>
                  </div>
                  <span className="text-gray-500 text-sm">{track.duration}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-4">
              <p className="text-sm text-gray-400">Tags: {testPlaylist.tags?.join(', ')}</p>
            </div>
          </div>
        </div>

        {/* Test Look */}
        <div className="bg-secondaire rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-neon">👔 Test Look</h2>
          <div className="bg-charbon rounded p-4">
            <h3 className="text-xl font-bold text-neon mb-2">{testLook.name}</h3>
            <p className="text-gray-300 mb-4">{testLook.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <p><span className="font-semibold">Style:</span> {testLook.style}</p>
                <p><span className="font-semibold">Occasion:</span> {testLook.occasion}</p>
                <p><span className="font-semibold">Saison:</span> {testLook.season}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold text-neon">Pièces:</h4>
              {testLook.items?.map((item: any, index: number) => (
                <div key={index} className="flex justify-between items-center bg-gray-800 rounded p-3">
                  <div>
                    <span className="font-semibold">{item.name}</span>
                    <span className="text-gray-400 ml-2">({item.category})</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{item.color}</p>
                    <p className="text-xs text-gray-500">{item.brand}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4">
              <p className="text-sm text-gray-400">Tags: {testLook.tags?.join(', ')}</p>
            </div>
          </div>
        </div>

        {/* Actions de Test */}
        <div className="bg-secondaire rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-neon">🚀 Actions de Test</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/" className="bg-neon text-charbon p-4 rounded font-bold text-center hover:bg-neon/90 transition-colors">
              🏠 Page d'Accueil
            </Link>
            <Link href="/register" className="bg-purple-600 text-pur p-4 rounded font-bold text-center hover:bg-purple-700 transition-colors">
              📝 Inscription
            </Link>
            <Link href="/dashboard" className="bg-green-600 text-pur p-4 rounded font-bold text-center hover:bg-green-700 transition-colors">
              📊 Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

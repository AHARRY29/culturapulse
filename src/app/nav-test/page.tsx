import Link from 'next/link';
import { Home, User, Settings, Music, Shirt, Users, Info, TestTube } from 'lucide-react';

export default function NavTestPage() {
  const routes = [
    { path: '/', name: 'Accueil', icon: Home, color: 'text-neon' },
    { path: '/dashboard', name: 'Dashboard', icon: User, color: 'text-purple-400' },
    { path: '/about', name: 'À Propos', icon: Info, color: 'text-teal-400' },
    { path: '/ai-test', name: 'Test IA', icon: TestTube, color: 'text-green-400' },
    { path: '/register', name: 'S\'inscrire', icon: User, color: 'text-blue-400' },
    { path: '/login', name: 'Connexion', icon: User, color: 'text-yellow-400' },
    { path: '/discover', name: 'Découvrir', icon: Music, color: 'text-pink-400' },
    { path: '/social', name: 'Social', icon: Users, color: 'text-orange-400' },
    { path: '/preferences', name: 'Préférences', icon: Settings, color: 'text-indigo-400' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-charbon via-gray-900 to-charbon text-pur p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-neon to-purple-400 bg-clip-text text-transparent">
            🧪 Test Navigation CulturaPulse
          </h1>
          <p className="text-gray-300 text-xl">
            Testez toutes les pages de l'application
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routes.map((route, index) => {
            const IconComponent = route.icon;
            return (
              <Link
                key={index}
                href={route.path}
                className="group bg-gradient-to-br from-secondaire to-gray-800 p-6 rounded-xl border border-gray-700 hover:border-neon/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-neon/20"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg bg-gray-800 group-hover:bg-gray-700 transition-colors`}>
                    <IconComponent className={`w-6 h-6 ${route.color}`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-pur group-hover:text-neon transition-colors">
                      {route.name}
                    </h3>
                    <p className="text-sm text-gray-400 font-mono">
                      {route.path}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-8 border border-green-500/20">
          <h2 className="text-2xl font-bold text-green-400 mb-4 text-center">
            ✅ Instructions de Test
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
            <div>
              <h3 className="font-semibold text-neon mb-2">Pages Principales :</h3>
              <ul className="space-y-1 text-sm">
                <li>• <strong>Accueil</strong> - Design complet avec IA</li>
                <li>• <strong>Dashboard</strong> - Interface utilisateur</li>
                <li>• <strong>À Propos</strong> - Info sur LLaMA 70B</li>
                <li>• <strong>Test IA</strong> - Démo recommandations</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-purple-400 mb-2">Fonctionnalités :</h3>
              <ul className="space-y-1 text-sm">
                <li>• <strong>Authentification</strong> - Login/Register</li>
                <li>• <strong>Social</strong> - Feed communautaire</li>
                <li>• <strong>Découvrir</strong> - Contenu personnalisé</li>
                <li>• <strong>Navigation</strong> - Liens fonctionnels</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            🚀 <strong className="text-neon">CulturaPulse</strong> - 
            Réseau Social Culturel avec IA LLaMA 70B Gratuite
          </p>
        </div>
      </div>
    </div>
  );
}

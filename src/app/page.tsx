import React from 'react';
import Link from 'next/link';
import { Play, Music, Shirt, Users, ArrowRight, Sparkles, Heart, Zap, Headphones, Palette, Star, TrendingUp, BarChart3 } from 'lucide-react';

// Définition d'une animation de défilement pour le CSS
const animationKeyframes = {
  '0%': { transform: 'translateX(0)' },
  '100%': { transform: 'translateX(-100%)' },
};

const animationScroll = {
  animation: 'scroll 20s linear infinite',
  '@keyframes scroll': animationKeyframes,
};

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section avec vidéo de fond stylisé */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Vidéo de fond */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-charbon opacity-70 z-10"></div>
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster="/assets/images/hero-poster.jpg"
          >
            <source src="/assets/videos/urban-background.mp4" type="video/mp4" />
            Votre navigateur ne supporte pas la lecture de vidéos.
          </video>
        </div>

        {/* Contenu Hero */}
        <div className="container relative z-20 px-6 text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-pur tracking-tight">
              Urban<span className="text-neon bg-clip-text bg-gradient-to-r from-neon to-purple-500 text-transparent">Pulse</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-10 text-pur/90 max-w-3xl mx-auto leading-relaxed">
              Découvrez chaque jour des playlists musicales émergentes et des looks streetwear
              <span className="text-neon"> personnalisés par notre IA de curation.</span>
            </p>
            <Link
              href="/register"
              className="inline-block bg-gradient-to-r from-neon to-purple-500 text-charbon font-bold py-4 px-8 rounded-full text-lg hover:shadow-xl hover:shadow-neon/30 transition-all duration-300 transform hover:scale-105 relative overflow-hidden group"
            >
              <span className="relative z-10">Rejoindre la Beta</span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
            </Link>
          </div>
        </div>

        {/* Défilé d'éléments en arrière-plan */}
        <div className="absolute bottom-10 left-0 right-0 overflow-hidden z-10">
          <div className="flex gap-6 animate-scroll">
            {/* Première rangée de visuels */}
            <div className="flex gap-6 animate-scroll">
              <div className="h-16 w-16 bg-neon/30 rounded-lg flex items-center justify-center">
                <Sparkles size={24} className="text-neon" />
              </div>
              <div className="h-16 w-32 bg-gradient-to-r from-purple-600/30 to-neon/30 backdrop-blur-sm rounded-lg flex items-center justify-center px-3 text-white/80 text-xs">
                #StreetStyle2025
              </div>
              <div className="h-16 w-16 rounded-lg overflow-hidden">
                <div className="h-full w-full bg-purple-500/30 flex items-center justify-center">
                  <Star size={24} className="text-white" />
                </div>
              </div>
              <div className="h-16 w-32 bg-charbon/70 rounded-lg flex items-center justify-center px-3 text-neon text-xs backdrop-blur-sm">
                #TrendAlert
              </div>
              <div className="h-16 w-16 bg-neon/30 rounded-lg flex items-center justify-center">
                <Users size={24} className="text-white" />
              </div>
              <div className="h-16 w-32 bg-gradient-to-r from-neon/30 to-purple-600/30 rounded-lg flex items-center justify-center px-3 text-white/80 text-xs backdrop-blur-sm">
                #UrbanVibes
              </div>
              <div className="h-16 w-16 rounded-lg overflow-hidden">
                <div className="h-full w-full bg-purple-500/30 flex items-center justify-center">
                  <Sparkles size={24} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Caractéristiques avec design amélioré */}
      <section className="py-24 bg-gradient-to-b from-secondaire to-charbon relative overflow-hidden">
        {/* Éléments de design d'arrière-plan */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-neon/5 filter blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-purple-500/5 filter blur-3xl"></div>
        </div>
        
        <div className="container px-6 relative z-10">
          <div className="flex flex-col items-center mb-16">
            <span className="text-neon text-sm uppercase tracking-wider font-semibold mb-4">Fonctionnalités Principales</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center bg-clip-text bg-gradient-to-r from-white to-pur text-transparent">
              Explorez l'univers <span className="text-neon">UrbanPulse</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-neon to-purple-500 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard 
              title="Curation IA"
              description="Des playlists et looks personnalisés générés quotidiennement selon vos goûts et les tendances émergentes."
              icon={<Sparkles size={28} strokeWidth={1.5} className="animate-pulse" />}
            />
            <FeatureCard 
              title="Espace Social"
              description="Partagez vos découvertes, commentez et créez des micro-événements avec d'autres membres de la communauté."
              icon={<Users size={28} strokeWidth={1.5} />}
            />
            <FeatureCard 
              title="Expérience VIP"
              description="Accédez à des contenus exclusifs, des ateliers et un Discord privé avec notre formule d'abonnement."
              icon={<Star size={28} strokeWidth={1.5} className="animate-pulse" />}
            />
          </div>
        </div>
      </section>

      {/* Section CTA avec design amélioré */}
      <section className="py-24 bg-gradient-to-b from-charbon to-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-purple-500 filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-neon filter blur-3xl animate-pulse"></div>
        </div>
        <div className="container px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white bg-clip-text bg-gradient-to-r from-white to-neon inline-block">
            Prêt à <span className="text-neon">redéfinir</span> votre style ?</h2>
          <p className="text-lg md:text-xl mb-12 text-pur/90 max-w-2xl mx-auto leading-relaxed">
            Rejoignez la communauté UrbanPulse et découvrez chaque jour de nouvelles inspirations créatives adaptées à vos préférences.
          </p>
          <div className="space-y-6 md:space-y-0 md:space-x-4">
            <Link
              href="/register"
              className="inline-block bg-gradient-to-r from-neon to-purple-500 text-charbon font-bold py-4 px-10 rounded-full text-lg shadow-lg shadow-neon/20 hover:shadow-xl hover:shadow-neon/30 transition-all duration-300 transform hover:scale-105"
            >
              Commencer Maintenant
            </Link>
            <Link 
              href="/about"
              className="inline-block bg-transparent border border-neon/50 text-neon font-bold py-4 px-10 rounded-full text-lg hover:bg-neon/10 transition-all duration-300 md:ml-4 mt-4 md:mt-0"
            >
              En savoir plus
            </Link>
          </div>
        </div>
      </section>

      {/* Footer avec design amélioré */}
      <footer className="py-16 bg-charbon border-t border-gray-800">
        <div className="container px-6">
          <div className="flex flex-col md:flex-row justify-between items-start mb-12">
            <div className="mb-8 md:mb-0">
              <h3 className="text-2xl font-bold mb-4 bg-clip-text bg-gradient-to-r from-neon to-purple-500 text-transparent inline-block">UrbanPulse</h3>
              <p className="text-pur/70 max-w-md">Plateforme de curation IA pour votre style musical et vestimentaire, adaptée quotidiennement à vos préférences.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-4 md:mt-0">
              <div>
                <h4 className="text-pur font-semibold mb-4">Explorer</h4>
                <ul className="space-y-2">
                  <li><Link href="/music" className="text-pur/70 hover:text-neon transition-colors">Musique</Link></li>
                  <li><Link href="/fashion" className="text-pur/70 hover:text-neon transition-colors">Mode</Link></li>
                  <li><Link href="/trends" className="text-pur/70 hover:text-neon transition-colors">Tendances</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-pur font-semibold mb-4">Communauté</h4>
                <ul className="space-y-2">
                  <li><Link href="/(authenticated)/social" className="text-pur/70 hover:text-neon transition-colors">Feed Social</Link></li>
                  <li><Link href="/events" className="text-pur/70 hover:text-neon transition-colors">Événements</Link></li>
                  <li><Link href="/discord" className="text-pur/70 hover:text-neon transition-colors">Discord</Link></li>
                </ul>
              </div>
              <div className="col-span-2 md:col-span-1 mt-6 md:mt-0">
                <h4 className="text-pur font-semibold mb-4">Assistance</h4>
                <ul className="space-y-2">
                  <li><Link href="/faq" className="text-pur/70 hover:text-neon transition-colors">FAQ</Link></li>
                  <li><Link href="/contact" className="text-pur/70 hover:text-neon transition-colors">Contact</Link></li>
                  <li><Link href="/feedback" className="text-pur/70 hover:text-neon transition-colors">Feedback</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-pur/60 mb-4 md:mb-0">© 2025 UrbanPulse. Tous droits réservés.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-pur/60 hover:text-neon transition-colors">Confidentialité</Link>
              <Link href="/terms" className="text-pur/60 hover:text-neon transition-colors">Conditions</Link>
              <Link href="/about" className="text-pur/60 hover:text-neon transition-colors">À propos</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

// Composant pour les cartes de caractéristiques
function FeatureCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-charbon to-charbon/90 p-8 rounded-2xl hover:shadow-lg hover:shadow-neon/20 transition-all duration-500 transform hover:-translate-y-2 border border-gray-800 hover:border-neon/30 group">
      <div className="w-16 h-16 bg-gradient-to-br from-neon/20 to-purple-500/20 rounded-full flex items-center justify-center mb-8 mx-auto transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-neon/30 group-hover:to-purple-500/30 group-hover:scale-110">
        <span className="text-neon group-hover:text-white transition-colors duration-500">{icon}</span>
      </div>
      <h3 className="text-xl font-bold mb-4 text-center text-pur transition-all duration-300 group-hover:text-neon">{title}</h3>
      <p className="text-pur/70 text-center transition-all duration-300 group-hover:text-pur/90">{description}</p>
    </div>
  );
}

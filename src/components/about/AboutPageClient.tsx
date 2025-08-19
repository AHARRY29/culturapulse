'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Headphones, Sparkles, Users, TrendingUp, Music, Share2, Heart, Calendar, Zap } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AboutPageClient() {
  return (
    <div className="min-h-screen bg-charbon text-pur flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <div className="relative py-20 md:py-28 bg-secondaire/20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-neon/5 filter blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-purple-500/5 filter blur-3xl"></div>
        </div>
        
        <div className="container px-6 relative z-10 max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            À propos <span className="text-neon bg-clip-text bg-gradient-to-r from-neon to-purple-500 text-transparent">d'UrbanPulse</span>
          </h1>
          <p className="text-lg md:text-xl text-pur/80 max-w-3xl leading-relaxed mb-8">
            Découvrez notre vision pour révolutionner l'expérience urbaine à travers la fusion de la musique émergente et de la mode streetwear, le tout propulsé par l'intelligence artificielle.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/(authenticated)/social" 
              className="inline-flex items-center gap-2 bg-neon/20 hover:bg-neon/30 text-neon px-6 py-3 rounded-lg transition-all duration-300"
            >
              <Users size={20} />
              <span>Rejoindre la communauté</span>
            </Link>
            <Link 
              href="/trends" 
              className="inline-flex items-center gap-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 px-6 py-3 rounded-lg transition-all duration-300"
            >
              <TrendingUp size={20} />
              <span>Explorer les tendances</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Notre Mission */}
      <section className="py-16 md:py-24">
        <div className="container px-6 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-neon/20 z-10"></div>
              <div className="w-full h-full bg-secondaire/30 relative z-0"></div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charbon to-transparent h-1/3 z-20"></div>
              <div className="absolute bottom-6 left-6 z-30 flex items-center gap-3 bg-charbon/70 backdrop-blur-sm p-3 rounded-lg">
                <Sparkles className="text-neon" size={24} />
                <span className="font-medium">Notre Vision</span>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-6">Notre Mission</h2>
              <p className="text-pur/80 mb-6 leading-relaxed">
                UrbanPulse est né d'une passion pour la culture urbaine et d'une conviction : la musique et la mode sont intrinsèquement liées, formant ensemble l'expression authentique de l'identité urbaine contemporaine.
              </p>
              <p className="text-pur/80 mb-6 leading-relaxed">
                Notre mission est de créer un écosystème où les artistes émergents et les tendances mode streetwear se rencontrent, alimentés par une technologie d'intelligence artificielle qui comprend vos goûts uniques.
              </p>
              
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-neon/10">
                    <Music className="text-neon" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Curation Musicale Personnalisée</h3>
                    <p className="text-pur/70">Découverte de nouveaux artistes et genres adaptés à votre profil d'écoute.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-purple-500/10">
                    <TrendingUp className="text-purple-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Style Streetwear Évolutif</h3>
                    <p className="text-pur/70">Recommandations de looks qui suivent les tendances tout en s'adaptant à vos préférences.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-blue-500/10">
                    <Users className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Communauté Sociale</h3>
                    <p className="text-pur/70">Partagez vos découvertes, interagissez et trouvez l'inspiration auprès d'autres passionnés.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Comment ça marche */}
      <section className="py-16 md:py-24 bg-secondaire/20">
        <div className="container px-6 max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-2 text-center">Comment Fonctionne UrbanPulse</h2>
          <p className="text-pur/80 text-center max-w-3xl mx-auto mb-16">
            Notre technologie combine intelligence artificielle et curation humaine pour vous offrir une expérience sur mesure.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-charbon p-8 rounded-xl border border-secondaire/20 hover:border-neon/30 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-neon/20 to-purple-500/20 flex items-center justify-center mb-6">
                <Zap className="text-neon" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3">IA de Personnalisation</h3>
              <p className="text-pur/70 leading-relaxed">
                Notre algorithme analyse vos préférences musicales et vestimentaires pour créer des recommandations hautement personnalisées qui évoluent avec vos goûts.
              </p>
            </div>
            
            <div className="bg-charbon p-8 rounded-xl border border-secondaire/20 hover:border-purple-500/30 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-6">
                <Share2 className="text-purple-400" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Feed Social Intégré</h3>
              <p className="text-pur/70 leading-relaxed">
                Partagez vos playlists et looks favoris, interagissez avec la communauté, et découvrez ce qui inspire les autres utilisateurs qui partagent vos goûts.
              </p>
            </div>
            
            <div className="bg-charbon p-8 rounded-xl border border-secondaire/20 hover:border-blue-500/30 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500/20 to-neon/20 flex items-center justify-center mb-6">
                <Calendar className="text-blue-400" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Événements Culturels</h3>
              <p className="text-pur/70 leading-relaxed">
                Découvrez des événements locaux liés à la musique et à la mode qui correspondent à vos intérêts et élargissez votre horizon culturel.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Rejoignez-nous */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-charbon/80 to-charbon"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neon/5 via-transparent to-transparent"></div>
        </div>
        
        <div className="container px-6 max-w-5xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Rejoignez l'Expérience <span className="text-neon">UrbanPulse</span>
            </h2>
            <p className="text-lg text-pur/80 mb-10">
              Plongez dans un univers où musique émergente et style streetwear se rencontrent pour créer une expérience culturelle urbaine unique, adaptée à vos goûts et en constante évolution.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/(auth)/register"
                className="inline-block w-full sm:w-auto bg-gradient-to-r from-neon to-purple-500 text-charbon font-bold py-4 px-8 rounded-lg text-lg hover:shadow-xl hover:shadow-neon/30 transition-all duration-300"
              >
                Créer un compte
              </Link>
              <Link
                href="/(authenticated)/social"
                className="inline-block w-full sm:w-auto bg-secondaire hover:bg-secondaire/80 text-pur font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300"
              >
                Explorer le feed social
              </Link>
            </div>
          </div>
          
          {/* Statistiques */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-neon mb-2">2000+</p>
              <p className="text-sm text-pur/70">Playlists générées</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">1500+</p>
              <p className="text-sm text-pur/70">Looks recommandés</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">500+</p>
              <p className="text-sm text-pur/70">Événements culturels</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-neon mb-2">10k+</p>
              <p className="text-sm text-pur/70">Utilisateurs actifs</p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

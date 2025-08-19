'use client';

import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
import { Home, LayoutDashboard, Users, User, Sparkles, Bell, Menu, X, Calendar, Compass, Info } from 'lucide-react';
const { useState, useEffect } = React;

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hasNotification, setHasNotification] = useState(true);
  const pathname = usePathname();
  
  // Effet pour détecter le défilement et modifier l'apparence du header
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Ferme le menu mobile lorsque le chemin change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);
  
  // Fonction pour vérifier si un lien est actif
  const isActive = (path: string) => {
    // Pour les liens avec groupe (authenticated)
    if (path.includes('(authenticated)')) {
      // Enlever la partie '(authenticated)' pour la comparaison avec pathname
      const cleanPath = path.replace('(authenticated)', '');
      return pathname === cleanPath || pathname?.startsWith(cleanPath + '/');
    }
    
    // Pour les cas spécifiques où le pathname est dans un groupe mais le path d'origine ne l'est pas
    // Par exemple, quand le pathname est /(authenticated)/social mais nous comparons avec /social
    if (pathname?.includes('(authenticated)')) {
      const cleanPathname = pathname.replace('(authenticated)', '');
      return cleanPathname === path || cleanPathname?.startsWith(path + '/');
    }
    
    // Cas général
    return pathname === path || pathname?.startsWith(path + '/');
  };

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'py-3 bg-charbon/95 shadow-lg shadow-purple-900/10' : 'py-4 bg-gradient-to-r from-charbon/90 to-charbon/80'} backdrop-blur-md border-b ${scrolled ? 'border-neon/10' : 'border-secondaire/20'}`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo avec animation et effet de brillance */}
          <Link href="/" className="flex items-center group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-neon/0 via-neon/20 to-purple-500/0 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <span className="font-montserrat text-2xl font-bold relative">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80">Urban</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon via-neon to-teal-300 group-hover:from-neon group-hover:to-purple-500 transition-all duration-500">Pulse</span>
            </span>
          </Link>

          {/* Navigation - Desktop avec indicateurs d'activité et icônes */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link 
              href="/(authenticated)/dashboard" 
              className={`flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${isActive('/(authenticated)/dashboard') 
                ? 'bg-neon/10 text-neon font-medium' 
                : 'text-pur/70 hover:text-pur hover:bg-secondaire/40'}`}
            >
              <LayoutDashboard className={`w-4 h-4 mr-2 ${isActive('/dashboard') ? 'text-neon' : 'text-pur/60'}`} />
              Dashboard
              {isActive('/dashboard') && <span className="w-1 h-1 rounded-full bg-neon ml-2 animate-pulse"></span>}
            </Link>
            <Link 
              href="/events" 
              className={`flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${isActive('/events') 
                ? 'bg-neon/10 text-neon font-medium' 
                : 'text-pur/70 hover:text-pur hover:bg-secondaire/40'}`}
            >
              <Calendar className={`w-4 h-4 mr-2 ${isActive('/events') ? 'text-neon' : 'text-pur/60'}`} />
              Événements
            </Link>
            
            <Link 
              href="/discover" 
              className={`flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${isActive('/discover') 
                ? 'bg-neon/10 text-neon font-medium' 
                : 'text-pur/70 hover:text-pur hover:bg-secondaire/40'}`}
            >
              <Compass className={`w-4 h-4 mr-2 ${isActive('/discover') ? 'text-neon' : 'text-pur/60'}`} />
              Découvrir
            </Link>
            <Link 
              href="/(authenticated)/social" 
              className={`flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${isActive('/social') 
                ? 'bg-neon/10 text-neon font-medium' 
                : 'text-pur/70 hover:text-pur hover:bg-secondaire/40'}`}
            >
              <Users className={`w-4 h-4 mr-2 ${isActive('/social') ? 'text-neon' : 'text-pur/60'}`} />
              Social
              {hasNotification && <span className="w-2 h-2 rounded-full bg-pink-500 ml-2"></span>}
            </Link>
            
            <Link 
              href="/(authenticated)/profile" 
              className={`flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${isActive('/(authenticated)/profile') 
                ? 'bg-neon/10 text-neon font-medium' 
                : 'text-pur/70 hover:text-pur hover:bg-secondaire/40'}`}
            >
              <User className={`w-4 h-4 mr-2 ${isActive('/profile') ? 'text-neon' : 'text-pur/60'}`} />
              Profil
            </Link>
            <Link 
              href="/about" 
              className={`flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${isActive('/about') 
                ? 'bg-neon/10 text-neon font-medium' 
                : 'text-pur/70 hover:text-pur hover:bg-secondaire/40'}`}
            >
              <Info className={`w-4 h-4 mr-2 ${isActive('/about') ? 'text-neon' : 'text-pur/60'}`} />
              À propos
            </Link>
            
            <Link
              href="/(authenticated)/subscription"
              className="ml-3 bg-gradient-to-r from-neon to-teal-500 hover:from-neon hover:to-purple-500 text-charbon font-semibold px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-neon/20 transition-all duration-300 flex items-center"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Devenir VIP
            </Link>
          </nav>

          {/* Boutons d'action et notification - Desktop */}
          <div className="hidden md:flex items-center ml-2">
            <button className="p-2 rounded-lg text-pur/70 hover:text-neon hover:bg-secondaire/40 transition-all relative">
              <Bell className="w-5 h-5" />
              {hasNotification && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
              )}
            </button>
          </div>
          
          {/* Menu Button - Mobile avec animation */}
          <button
            className="md:hidden p-2 rounded-lg text-pur/90 hover:text-neon hover:bg-secondaire/40 transition-all focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 transition-transform duration-300 rotate-90 animate-in" />
            ) : (
              <Menu className="h-6 w-6 transition-transform duration-300 hover:rotate-12" />
            )}
          </button>
        </div>

        {/* Mobile Menu avec animation et icônes */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100 mt-4 py-4' : 'max-h-0 opacity-0'} border-t ${isMenuOpen ? 'border-secondaire/30' : 'border-transparent'}`}>
          <div className="flex flex-col space-y-1 py-2">
            <Link
              href="/(authenticated)/dashboard"
              className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200 ${isActive('/(authenticated)/dashboard') ? 'bg-neon/10 text-neon' : 'text-pur/80 hover:bg-secondaire/20'}`}
            >
              <LayoutDashboard className={`w-5 h-5 mr-3 ${isActive('/(authenticated)/dashboard') ? 'text-neon' : 'text-pur/60'}`} />
              <span>Dashboard</span>
              {isActive('/(authenticated)/dashboard') && <span className="w-1.5 h-1.5 rounded-full bg-neon ml-auto animate-pulse"></span>}
            </Link>
            
            <Link
              href="/events"
              className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200 ${isActive('/events') ? 'bg-neon/10 text-neon' : 'text-pur/80 hover:bg-secondaire/20'}`}
            >
              <Calendar className={`w-5 h-5 mr-3 ${isActive('/events') ? 'text-neon' : 'text-pur/60'}`} />
              <span>Événements</span>
              {isActive('/events') && <span className="w-1.5 h-1.5 rounded-full bg-neon ml-auto animate-pulse"></span>}
            </Link>
            
            <Link
              href="/discover"
              className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200 ${isActive('/discover') ? 'bg-neon/10 text-neon' : 'text-pur/80 hover:bg-secondaire/20'}`}
            >
              <Compass className={`w-5 h-5 mr-3 ${isActive('/discover') ? 'text-neon' : 'text-pur/60'}`} />
              <span>Découvrir</span>
              {isActive('/discover') && <span className="w-1.5 h-1.5 rounded-full bg-neon ml-auto animate-pulse"></span>}
            </Link>
            <Link
              href="/(authenticated)/social"
              className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200 ${isActive('/social') ? 'bg-neon/10 text-neon' : 'text-pur/80 hover:bg-secondaire/20'}`}
            >
              <Users className={`w-5 h-5 mr-3 ${isActive('/social') ? 'text-neon' : 'text-pur/60'}`} />
              <span>Social</span>
              {hasNotification && <span className="w-2 h-2 rounded-full bg-pink-500 ml-auto"></span>}
            </Link>
            
            <Link
              href="/(authenticated)/profile"
              className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200 ${isActive('/(authenticated)/profile') ? 'bg-neon/10 text-neon' : 'text-pur/80 hover:bg-secondaire/20'}`}
            >
              <User className={`w-5 h-5 mr-3 ${isActive('/(authenticated)/profile') ? 'text-neon' : 'text-pur/60'}`} />
              <span>Profil</span>
            </Link>
            
            <Link
              href="/about"
              className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200 ${isActive('/about') ? 'bg-neon/10 text-neon' : 'text-pur/80 hover:bg-secondaire/20'}`}
            >
              <Info className={`w-5 h-5 mr-3 ${isActive('/about') ? 'text-neon' : 'text-pur/60'}`} />
              <span>À propos</span>
            </Link>
            
            <div className="pt-2">
              <Link
                href="/(authenticated)/subscription"
                className="bg-gradient-to-r from-neon to-teal-500 text-charbon font-medium w-full px-4 py-3 rounded-lg transition-all inline-flex items-center justify-center"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                <span>Devenir VIP</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

'use client';

import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  Users, User, Sparkles, Bell, Menu, X,
  Calendar, Compass, Music, Shirt, LogIn,
} from 'lucide-react';
import LanguageSelector from '@/components/ui/LanguageSelector';

const { useState, useEffect } = React;

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  // Extraire la locale depuis le pathname (/fr/..., /en/..., etc.)
  const locale = pathname?.split('/')[1] || 'fr';
  const l = (path: string) => `/${locale}${path}`;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsMenuOpen(false); }, [pathname]);

  const isActive = (path: string) =>
    pathname === `/${locale}${path}` || pathname?.startsWith(`/${locale}${path}/`);

  const navLinks = [
    { href: '/discover', label: 'Découvrir', icon: Compass },
    { href: '/events', label: 'Événements', icon: Calendar },
    { href: '/music', label: 'Musique', icon: Music },
    { href: '/fashion', label: 'Mode', icon: Shirt },
    { href: '/social', label: 'Social', icon: Users },
  ];

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'py-3 bg-charbon/95 shadow-lg shadow-purple-900/10'
        : 'py-4 bg-gradient-to-r from-charbon/90 to-charbon/80'
    } backdrop-blur-md border-b ${scrolled ? 'border-neon/10' : 'border-secondaire/20'}`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href={l('/')} className="flex items-center group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-neon/0 via-neon/20 to-purple-500/0 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
            <span className="font-montserrat text-2xl font-bold relative">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80">Worldwide </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon via-neon to-teal-300 group-hover:from-neon group-hover:to-purple-500 transition-all duration-500">Cultural Heritage</span>
            </span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={l(href)}
                className={`flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${
                  isActive(href)
                    ? 'bg-neon/10 text-neon font-medium'
                    : 'text-pur/70 hover:text-pur hover:bg-secondaire/40'
                }`}
              >
                <Icon className={`w-4 h-4 mr-2 ${isActive(href) ? 'text-neon' : 'text-pur/60'}`} />
                {label}
                {isActive(href) && (
                  <span className="w-1 h-1 rounded-full bg-neon ml-2 animate-pulse" />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions Desktop */}
          <div className="hidden md:flex items-center gap-2">
            <LanguageSelector />

            {session ? (
              <>
                <button className="p-2 rounded-lg text-pur/70 hover:text-neon hover:bg-secondaire/40 transition-all relative">
                  <Bell className="w-5 h-5" />
                </button>
                <Link
                  href={l('/profile')}
                  data-cy="user-menu"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-pur/70 hover:text-neon hover:bg-secondaire/40 transition-all"
                >
                  {session.user?.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={session.user.image} alt="" className="w-6 h-6 rounded-full object-cover" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                  <span className="text-sm">{session.user?.name?.split(' ')[0] ?? 'Profil'}</span>
                </Link>
                <Link
                  href={l('/subscription')}
                  className="ml-1 bg-gradient-to-r from-neon to-teal-500 hover:from-neon hover:to-purple-500 text-charbon font-semibold px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-neon/20 transition-all flex items-center text-sm"
                >
                  <Sparkles className="w-4 h-4 mr-1.5" />
                  VIP
                </Link>
              </>
            ) : (
              <Link
                href={l('/auth/login')}
                className="flex items-center gap-2 bg-gradient-to-r from-neon to-teal-500 text-charbon font-semibold px-5 py-2 rounded-lg hover:shadow-lg hover:shadow-neon/20 transition-all duration-300"
              >
                <LogIn className="w-4 h-4" />
                Connexion
              </Link>
            )}
          </div>

          {/* Burger Mobile */}
          <button
            className="md:hidden p-2 rounded-lg text-pur/90 hover:text-neon hover:bg-secondaire/40 transition-all"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-[480px] opacity-100 mt-4 py-4' : 'max-h-0 opacity-0'
        } border-t ${isMenuOpen ? 'border-secondaire/30' : 'border-transparent'}`}>
          <div className="flex flex-col space-y-1 py-2">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={l(href)}
                className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200 ${
                  isActive(href) ? 'bg-neon/10 text-neon' : 'text-pur/80 hover:bg-secondaire/20'
                }`}
              >
                <Icon className={`w-5 h-5 mr-3 ${isActive(href) ? 'text-neon' : 'text-pur/60'}`} />
                <span>{label}</span>
                {isActive(href) && <span className="w-1.5 h-1.5 rounded-full bg-neon ml-auto animate-pulse" />}
              </Link>
            ))}

            <div className="pt-3 border-t border-secondaire/20 space-y-2">
              <div className="px-1">
                <LanguageSelector />
              </div>
              {session ? (
                <Link
                  href={l('/profile')}
                  className="flex items-center px-3 py-3 rounded-lg text-pur/80 hover:bg-secondaire/20"
                >
                  <User className="w-5 h-5 mr-3 text-pur/60" />
                  <span>Mon profil — {session.user?.name?.split(' ')[0]}</span>
                </Link>
              ) : (
                <Link
                  href={l('/auth/login')}
                  className="bg-gradient-to-r from-neon to-teal-500 text-charbon font-semibold w-full px-4 py-3 rounded-lg inline-flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Connexion</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

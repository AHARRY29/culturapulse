import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { locales, defaultLocale } from './i18n';

// Configuration du middleware i18n
const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always'
});

// Middleware personnalisé pour Worldwide Cultural Heritage
export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Gérer les routes API (pas de redirection i18n)
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // Gérer les fichiers statiques
  if (pathname.startsWith('/_next/') || 
      pathname.startsWith('/favicon') || 
      pathname.includes('.')) {
    return NextResponse.next();
  }

  // Détection intelligente de la langue
  if (pathname === '/') {
    const acceptLanguage = request.headers.get('accept-language') || '';
    let detectedLocale = defaultLocale;
    
    // Simple locale detection based on accept-language
    if (acceptLanguage.includes('en')) {
      detectedLocale = 'en';
    } else if (acceptLanguage.includes('fr')) {
      detectedLocale = 'fr';
    }
    
    // Rediriger vers la langue détectée
    return NextResponse.redirect(
      new URL(`/${detectedLocale}`, request.url)
    );
  }

  // Headers de sécurité et performance
  const response = intlMiddleware(request);
  
  if (response) {
    // Ajouter des headers personnalisés
    response.headers.set('X-App-Name', 'Worldwide Cultural Heritage');
    response.headers.set('X-App-Version', '2.0.0');
    
    // Cache control pour les pages statiques
    if (pathname.includes('/about') || pathname.includes('/terms') || pathname.includes('/privacy')) {
      response.headers.set('Cache-Control', 'public, max-age=3600, s-maxage=3600');
    }
    
    // Headers de sécurité additionnels
    response.headers.set('X-Robots-Tag', 'index, follow');
    response.headers.set('X-DNS-Prefetch-Control', 'on');
    
    return response;
  }

  return NextResponse.next();
}

export const config = {
  // Matcher pour toutes les routes sauf les exclusions
  matcher: [
    // Inclure toutes les routes
    '/((?!api|_next|_vercel|.*\\..*).*)',
    // Inclure la racine
    '/'
  ]
};

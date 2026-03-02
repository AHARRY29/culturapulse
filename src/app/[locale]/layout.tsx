// All locale pages are dynamic (session + i18n require request headers)
export const dynamic = "force-dynamic";

import React from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { locales, type Locale, isRTL } from '@/i18n';
import GlobalHeader from '@/components/layout/GlobalHeader';
import SimpleProviders from '@/components/providers/SimpleProviders';
import '@/styles/globals.css';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

// Génération des métadonnées dynamiques
export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'metadata' });
  
  return {
    title: {
      template: '%s | CulturaPulse',
      default: 'CulturaPulse - Réseau Social Culturel Mondial'
    },
    description: 'Découvrez, partagez et connectez-vous avec les cultures du monde entier sur CulturaPulse.',
    keywords: ['culture', 'musique', 'mode', 'art', 'réseau social', 'mondial', 'découverte'],
    authors: [{ name: 'CulturaPulse Team' }],
    creator: 'CulturaPulse',
    publisher: 'CulturaPulse',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://culturapulse.com'),
    alternates: {
      canonical: '/',
      languages: {
        'fr': '/fr',
        'en': '/en',
        'es': '/es',
        'de': '/de',
        'it': '/it',
        'pt': '/pt',
        'ar': '/ar',
        'zh': '/zh',
        'ja': '/ja',
        'ko': '/ko',
        'ru': '/ru',
        'hi': '/hi',
        'tr': '/tr',
        'nl': '/nl'
      }
    },
    openGraph: {
      title: 'CulturaPulse - Réseau Social Culturel Mondial',
      description: 'Découvrez, partagez et connectez-vous avec les cultures du monde entier.',
      url: 'https://culturapulse.com',
      siteName: 'CulturaPulse',
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'CulturaPulse - Réseau Social Culturel'
        }
      ],
      locale: locale,
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: 'CulturaPulse - Réseau Social Culturel Mondial',
      description: 'Découvrez, partagez et connectez-vous avec les cultures du monde entier.',
      images: ['/twitter-image.jpg'],
      creator: '@culturapulse'
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: [
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }
      ],
      apple: [
        { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
      ],
      other: [
        { rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#8b5cf6' }
      ]
    },
    manifest: '/site.webmanifest',
    other: {
      'msapplication-TileColor': '#8b5cf6',
      'theme-color': '#ffffff'
    }
  };
}

// Génération des paramètres statiques pour toutes les locales
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale }
}: LocaleLayoutProps) {
  // Vérifier que la locale est valide
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Récupérer les messages de traduction
  const messages = await getMessages();
  
  // Déterminer la direction du texte
  const dir = isRTL(locale as Locale) ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={dir} className="h-full">
      <head>
        {/* Preconnect pour les performances */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS Prefetch pour les domaines externes */}
        <link rel="dns-prefetch" href="//api.openai.com" />
        <link rel="dns-prefetch" href="//cdn.culturapulse.com" />
        
        {/* Fonts optimisées */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        
        {/* Schema.org pour le SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "CulturaPulse",
              "description": "Réseau social culturel mondial",
              "url": "https://culturapulse.com",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://culturapulse.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              },
              "sameAs": [
                "https://twitter.com/culturapulse",
                "https://instagram.com/culturapulse",
                "https://facebook.com/culturapulse"
              ]
            })
          }}
        />
      </head>
      
      <body className={`h-full font-sans antialiased ${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
        <NextIntlClientProvider messages={messages}>
          <SimpleProviders>
            <div className="min-h-full bg-gray-50 dark:bg-gray-900">
              {/* Header global */}
              <GlobalHeader />
              
              {/* Contenu principal */}
              <main className="flex-1">
                {children}
              </main>
              
              {/* Footer global (à implémenter) */}
              <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                  <div className="text-center">
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      © 2024 CulturaPulse. Tous droits réservés.
                    </p>
                  </div>
                </div>
              </footer>
            </div>
          </SimpleProviders>
        </NextIntlClientProvider>
        
        {/* Scripts d'analytics (à implémenter) */}
        {process.env.NODE_ENV === 'production' && (
          <>
            {/* Google Analytics 4 */}
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                    page_title: document.title,
                    page_location: window.location.href,
                    custom_map: {
                      'dimension1': 'user_locale',
                      'dimension2': 'cultural_interests'
                    }
                  });
                `
              }}
            />
            
            {/* Hotjar (optionnel) */}
            {process.env.NEXT_PUBLIC_HOTJAR_ID && (
              <script
                dangerouslySetInnerHTML={{
                  __html: `
                    (function(h,o,t,j,a,r){
                      h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                      h._hjSettings={hjid:${process.env.NEXT_PUBLIC_HOTJAR_ID},hjsv:6};
                      a=o.getElementsByTagName('head')[0];
                      r=o.createElement('script');r.async=1;
                      r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                      a.appendChild(r);
                    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
                  `
                }}
              />
            )}
          </>
        )}
      </body>
    </html>
  );
}

// All locale pages are dynamic (session + i18n require request headers)
export const dynamic = 'force-dynamic';

import React from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { locales, type Locale, isRTL } from '@/i18n';
import Header from '@/components/Header';
import SimpleProviders from '@/components/providers/SimpleProviders';
import HtmlAttributes from '@/components/layout/HtmlAttributes';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return {
    title: {
      template: '%s | Worldwide Cultural Heritage',
      default: 'Worldwide Cultural Heritage - Réseau Social Culturel Mondial',
    },
    description: 'Découvrez, partagez et connectez-vous avec les cultures du monde entier sur Worldwide Cultural Heritage.',
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://culturapulse.com'),
    alternates: {
      canonical: '/',
      languages: {
        fr: '/fr', en: '/en', es: '/es', de: '/de',
        it: '/it', pt: '/pt', ar: '/ar', zh: '/zh',
        ja: '/ja', ko: '/ko', ru: '/ru', hi: '/hi',
        tr: '/tr', nl: '/nl',
      },
    },
    openGraph: {
      title: 'Worldwide Cultural Heritage - Réseau Social Culturel Mondial',
      description: 'Découvrez, partagez et connectez-vous avec les cultures du monde entier.',
      url: 'https://culturapulse.com',
      siteName: 'Worldwide Cultural Heritage',
      images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Worldwide Cultural Heritage' }],
      locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Worldwide Cultural Heritage - Réseau Social Culturel Mondial',
      description: 'Découvrez, partagez et connectez-vous avec les cultures du monde entier.',
      images: ['/twitter-image.jpg'],
      creator: '@culturapulse',
    },
    icons: {
      icon: [
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/site.webmanifest',
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params: { locale } }: LocaleLayoutProps) {
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();
  const dir = isRTL(locale as Locale) ? 'rtl' : 'ltr';

  return (
    <NextIntlClientProvider messages={messages}>
      <SimpleProviders>
        {/* Met à jour lang/dir sur <html> côté client sans re-render */}
        <HtmlAttributes locale={locale} dir={dir} />

        <div className={`min-h-full bg-charbon ${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
          <Header />

          <main className="flex-1">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-white/5 bg-secondaire">
            <div className="max-w-7xl mx-auto py-10 px-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                {/* Brand */}
                <div className="md:col-span-2">
                  <span className="font-montserrat text-xl font-bold">
                    <span className="text-white">Worldwide </span>
                    <span className="text-neon">Cultural Heritage</span>
                  </span>
                  <p className="text-pur/40 text-sm mt-3 max-w-xs">
                    Le patrimoine culturel mondial — musique, mode, art et traditions de 195 pays.
                  </p>
                </div>
                {/* Links */}
                <div>
                  <p className="text-pur/60 text-xs font-semibold uppercase tracking-wider mb-3">Découvrir</p>
                  <ul className="space-y-2 text-sm text-pur/40">
                    {[['Musique', `/${locale}/music`], ['Mode', `/${locale}/fashion`], ['Événements', `/${locale}/events`], ['Social', `/${locale}/social`]].map(([label, href]) => (
                      <li key={href}><a href={href} className="hover:text-pur/70 transition-colors">{label}</a></li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-pur/60 text-xs font-semibold uppercase tracking-wider mb-3">Légal</p>
                  <ul className="space-y-2 text-sm text-pur/40">
                    {[['À propos', `/${locale}/about`], ['Confidentialité', `/${locale}/privacy`], ['CGU', `/${locale}/terms`], ['Contact', `/${locale}/contact`]].map(([label, href]) => (
                      <li key={href}><a href={href} className="hover:text-pur/70 transition-colors">{label}</a></li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="border-t border-white/5 pt-6 text-center text-pur/30 text-xs">
                © {new Date().getFullYear()} Worldwide Cultural Heritage. Tous droits réservés.
              </div>
            </div>
          </footer>
        </div>
      </SimpleProviders>
    </NextIntlClientProvider>
  );
}

import '../styles/globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    template: '%s | Worldwide Cultural Heritage',
    default: 'Worldwide Cultural Heritage - Réseau Social Culturel Mondial',
  },
  description:
    'Découvrez, partagez et connectez-vous avec les cultures du monde entier. Explorez la musique, la mode, l\'art et les traditions de toutes les cultures.',
  authors: [{ name: 'Worldwide Cultural Heritage Team' }],
  creator: 'Worldwide Cultural Heritage',
  publisher: 'Worldwide Cultural Heritage',
  robots: { index: true, follow: true },
  keywords: ['culture', 'musique', 'mode', 'art', 'réseau social', 'mondial', 'découverte'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning : le locale layout met à jour lang/dir côté client
    <html lang="fr" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#8b5cf6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Worldwide Cultural Heritage" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-16x16.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//cdn.culturapulse.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Worldwide Cultural Heritage',
              description: 'Réseau social culturel mondial',
              url: 'https://culturapulse.com',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://culturapulse.com/search?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.className} bg-charbon text-white`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

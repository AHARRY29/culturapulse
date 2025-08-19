import '../styles/globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AudioFeedback from '@/components/ui/AudioFeedback';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import PWAInstallPrompt from '@/components/ui/PWAInstallPrompt';
import OnboardingWrapper from '@/components/onboarding/OnboardingWrapper';
import { monitoringService } from '@/lib/services/monitoring-service';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CulturaPulse - Réseau Social Culturel IA',
  description: 'Découvrez musique et mode avec IA LLaMA 70B gratuite. Playlists rap français, looks streetwear personnalisés.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#8b5cf6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="CulturaPulse" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-16x16.png" />
      </head>
      <body className={`${inter.className} bg-charbon text-pur`}>
        <AudioFeedback />
        <PWAInstallPrompt />
        <OnboardingWrapper>
          {children}
        </OnboardingWrapper>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                window.addEventListener('load', () => {
                  if (window.monitoringService) {
                    window.monitoringService.startMonitoring();
                  }
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}

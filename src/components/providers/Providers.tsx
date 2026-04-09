'use client';

import React from 'react';
import { SessionProvider } from 'next-auth/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import SimpleAnalyticsProvider from './SimpleAnalyticsProvider';

// React Query client avec config optimisée pour Worldwide Cultural Heritage
function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Les données restent fraîches 30s avant d'être refetchées
        staleTime: 30 * 1000,
        // Cache conservé 5min après la dernière utilisation du composant
        gcTime: 5 * 60 * 1000,
        // 1 retry en cas d'erreur réseau
        retry: 1,
        // Pas de refetch sur focus fenêtre (évite les requêtes parasites)
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}

// Singleton côté client pour éviter de créer un nouveau client à chaque render
let browserQueryClient: QueryClient | undefined;

function getQueryClient() {
  if (typeof window === 'undefined') {
    // Serveur : nouveau client à chaque request
    return makeQueryClient();
  }
  browserQueryClient ??= makeQueryClient();
  return browserQueryClient;
}

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider refetchInterval={5 * 60} refetchOnWindowFocus={false}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SimpleAnalyticsProvider>
            {children}

            {/* Sonner — toasts modernes avec actions et promesses */}
            <Toaster
              position="top-right"
              richColors
              closeButton
              duration={4000}
              toastOptions={{
                classNames: {
                  toast: 'font-sans text-sm',
                },
              }}
            />
          </SimpleAnalyticsProvider>
        </ThemeProvider>
      </SessionProvider>

      {/* DevTools React Query uniquement en développement */}
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-right" />
      )}
    </QueryClientProvider>
  );
}

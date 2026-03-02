'use client';

import React from 'react';
import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import SimpleAnalyticsProvider from './SimpleAnalyticsProvider';
import type { Session } from 'next-auth';

interface SimpleProvidersProps {
  children: React.ReactNode;
  session?: Session | null;
}

export default function SimpleProviders({ children, session }: SimpleProvidersProps) {
  return (
    <SessionProvider session={session}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
        <SimpleAnalyticsProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </SimpleAnalyticsProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}

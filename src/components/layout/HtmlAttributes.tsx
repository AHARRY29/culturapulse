'use client';

import { useEffect } from 'react';

/**
 * Met à jour les attributs lang et dir sur <html> côté client
 * pour correspondre à la locale active — sans re-render serveur.
 */
export default function HtmlAttributes({ locale, dir }: { locale: string; dir: 'ltr' | 'rtl' }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return null;
}

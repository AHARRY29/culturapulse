// Déclarations de types pour le module next
declare module 'next' {
  export interface Metadata {
    title?: string;
    description?: string;
    icons?: any;
    openGraph?: {
      title?: string;
      description?: string;
      url?: string;
      siteName?: string;
      images?: Array<{
        url: string;
        width?: number;
        height?: number;
        alt?: string;
      }>;
      locale?: string;
      type?: string;
    };
    twitter?: {
      card?: string;
      title?: string;
      description?: string;
      images?: string | string[];
      creator?: string;
    };
    verification?: {
      google?: string | string[];
      yandex?: string | string[];
      yahoo?: string | string[];
      other?: Record<string, string | string[]>;
    };
    robots?: {
      index?: boolean;
      follow?: boolean;
      googleBot?: {
        index?: boolean;
        follow?: boolean;
      };
    };
    alternates?: {
      canonical?: string;
      languages?: Record<string, string>;
      media?: Record<string, string>;
      types?: Record<string, string>;
    };
    [key: string]: any;
  }
}

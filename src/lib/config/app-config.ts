// Configuration centralisée de l'application Worldwide Cultural Heritage

export const APP_CONFIG = {
  // Informations de base
  name: 'Worldwide Cultural Heritage',
  version: '2.0.0',
  description: 'Réseau social culturel mondial',
  
  // URLs
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  apiUrl: process.env.NEXT_PUBLIC_API_URL || '/api',
  
  // Internationalisation
  defaultLocale: 'fr',
  supportedLocales: [
    'fr', 'en', 'es', 'de', 'it', 'pt', 'ar', 'zh', 'ja', 'ko', 
    'ru', 'hi', 'tr', 'nl', 'sv', 'no', 'da', 'fi', 'pl', 'cs',
    'hu', 'ro', 'bg', 'hr', 'sk', 'sl', 'et', 'lv', 'lt', 'mt'
  ],
  
  // Limites et quotas
  limits: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    maxPostLength: 2000,
    maxCommentLength: 500,
    maxImagesPerPost: 5,
    maxPlaylistItems: 100,
    maxLooksPerUser: 50,
    dailyRecommendations: 20
  },
  
  // Cache TTL (en secondes)
  cache: {
    userSession: 30 * 60, // 30 minutes
    recommendations: 60 * 60, // 1 heure
    feed: 5 * 60, // 5 minutes
    staticContent: 24 * 60 * 60, // 24 heures
    analytics: 10 * 60, // 10 minutes
    translations: 7 * 24 * 60 * 60 // 7 jours
  },
  
  // Configuration IA
  ai: {
    maxTokens: 4000,
    temperature: 0.7,
    maxRecommendations: 20,
    culturalContextWeight: 0.3,
    personalPreferenceWeight: 0.4,
    trendingWeight: 0.3
  },
  
  // Analytics
  analytics: {
    enableTracking: process.env.NODE_ENV === 'production',
    sampleRate: 0.1, // 10% des événements
    batchSize: 50,
    flushInterval: 30000 // 30 secondes
  },
  
  // Performance
  performance: {
    enableServiceWorker: process.env.NODE_ENV === 'production',
    enableImageOptimization: true,
    enableCodeSplitting: true,
    enablePrefetching: true,
    slowConnectionThreshold: 1.5 // Mbps
  },
  
  // Sécurité
  security: {
    enableCSP: true,
    enableRateLimit: true,
    maxRequestsPerMinute: 100,
    sessionTimeout: 24 * 60 * 60 * 1000, // 24 heures
    passwordMinLength: 8
  },
  
  // Features flags
  features: {
    enableSocialFeed: true,
    enableRecommendations: true,
    enableEvents: true,
    enableMessaging: false, // À implémenter
    enableLiveStreaming: false, // À implémenter
    enableMarketplace: false, // À implémenter
    enableAR: false, // À implémenter
    enableVR: false // À implémenter
  },
  
  // Providers externes
  providers: {
    auth: {
      google: !!process.env.GOOGLE_CLIENT_ID,
      discord: !!process.env.DISCORD_CLIENT_ID,
      github: !!process.env.GITHUB_ID
    },
    storage: {
      vercelBlob: !!process.env.BLOB_READ_WRITE_TOKEN,
      aws: !!process.env.AWS_ACCESS_KEY_ID,
      cloudinary: !!process.env.CLOUDINARY_URL
    },
    ai: {
      openai: !!process.env.OPENAI_API_KEY,
      anthropic: !!process.env.ANTHROPIC_API_KEY
    },
    analytics: {
      googleAnalytics: !!process.env.NEXT_PUBLIC_GA_ID,
      hotjar: !!process.env.NEXT_PUBLIC_HOTJAR_ID,
      mixpanel: !!process.env.MIXPANEL_TOKEN
    }
  },
  
  // Contact et support
  contact: {
    email: 'support@culturapulse.com',
    discord: 'https://discord.gg/culturapulse',
    twitter: '@culturapulse',
    github: 'https://github.com/culturapulse/culturapulse'
  },
  
  // Métadonnées SEO par défaut
  seo: {
    title: 'Worldwide Cultural Heritage - Réseau Social Culturel Mondial',
    description: 'Découvrez, partagez et connectez-vous avec les cultures du monde entier sur Worldwide Cultural Heritage.',
    keywords: ['culture', 'musique', 'mode', 'art', 'réseau social', 'mondial', 'découverte'],
    ogImage: '/og-image.jpg',
    twitterCard: 'summary_large_image'
  }
} as const;

// Types dérivés
export type AppLocale = typeof APP_CONFIG.supportedLocales[number];
export type FeatureFlag = keyof typeof APP_CONFIG.features;

// Utilitaires
export function isFeatureEnabled(feature: FeatureFlag): boolean {
  return APP_CONFIG.features[feature];
}

export function getProviderStatus() {
  return {
    auth: Object.values(APP_CONFIG.providers.auth).some(Boolean),
    storage: Object.values(APP_CONFIG.providers.storage).some(Boolean),
    ai: Object.values(APP_CONFIG.providers.ai).some(Boolean),
    analytics: Object.values(APP_CONFIG.providers.analytics).some(Boolean)
  };
}

export function getCacheConfig(type: keyof typeof APP_CONFIG.cache) {
  return APP_CONFIG.cache[type];
}

export default APP_CONFIG;

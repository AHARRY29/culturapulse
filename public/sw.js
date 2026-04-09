// Worldwide Cultural Heritage Service Worker - PWA Support
const CACHE_NAME = 'culturapulse-v1.0.0';
const STATIC_CACHE_NAME = 'culturapulse-static-v1.0.0';
const DYNAMIC_CACHE_NAME = 'culturapulse-dynamic-v1.0.0';

// Assets critiques à mettre en cache
const STATIC_ASSETS = [
  '/',
  '/dashboard',
  '/social',
  '/manifest.json',
  '/favicon.ico',
  // CSS et JS critiques seront ajoutés par Next.js
];

// APIs à mettre en cache
const CACHE_API_ROUTES = [
  '/api/recommendations/playlist',
  '/api/recommendations/look',
  '/api/social/posts'
];

// Installation du Service Worker
self.addEventListener('install', (event) => {
  console.log('[SW] Installation...');
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Cache des assets statiques');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('[SW] Installation terminée');
        return self.skipWaiting();
      })
  );
});

// Activation du Service Worker
self.addEventListener('activate', (event) => {
  console.log('[SW] Activation...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== STATIC_CACHE_NAME && 
              cacheName !== DYNAMIC_CACHE_NAME) {
            console.log('[SW] Suppression ancien cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('[SW] Activation terminée');
      return self.clients.claim();
    })
  );
});

// Stratégie de cache pour les requêtes
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignorer les requêtes non-GET
  if (request.method !== 'GET') return;

  // Stratégie pour les pages HTML
  if (request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(staleWhileRevalidate(request, STATIC_CACHE_NAME));
    return;
  }

  // Stratégie pour les APIs
  if (CACHE_API_ROUTES.some(route => url.pathname.startsWith(route))) {
    event.respondWith(networkFirstWithFallback(request));
    return;
  }

  // Stratégie pour les assets statiques
  if (request.url.includes('/_next/static/') || 
      request.url.includes('/icons/') ||
      request.url.includes('/assets/')) {
    event.respondWith(cacheFirst(request, STATIC_CACHE_NAME));
    return;
  }

  // Images et médias - cache avec fallback
  if (request.headers.get('accept')?.includes('image/')) {
    event.respondWith(cacheFirstWithFallback(request));
    return;
  }
});

// Stratégie Cache First (pour assets statiques)
async function cacheFirst(request, cacheName = STATIC_CACHE_NAME) {
  try {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    
    if (cached) {
      console.log('[SW] Cache hit:', request.url);
      return cached;
    }

    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    console.log('[SW] Cache first error:', error);
    return new Response('Offline', { status: 503 });
  }
}

// Stratégie Network First (pour APIs)
async function networkFirstWithFallback(request) {
  try {
    const response = await fetch(request);
    
    if (response.ok) {
      const cache = await caches.open(DYNAMIC_CACHE_NAME);
      cache.put(request, response.clone());
      console.log('[SW] Network success, cached:', request.url);
      return response;
    }
    
    throw new Error(`HTTP ${response.status}`);
  } catch (error) {
    console.log('[SW] Network failed, trying cache:', request.url);
    const cache = await caches.open(DYNAMIC_CACHE_NAME);
    const cached = await cache.match(request);
    
    if (cached) {
      console.log('[SW] Fallback cache hit:', request.url);
      return cached;
    }

    // Fallback pour les recommandations
    if (request.url.includes('/api/recommendations/')) {
      return new Response(JSON.stringify({
        success: false,
        message: 'Mode hors ligne - données en cache indisponibles',
        offline: true
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response('Contenu indisponible hors ligne', { 
      status: 503,
      headers: { 'Content-Type': 'text/plain' }
    });
  }
}

// Stratégie Stale While Revalidate (pour pages)
async function staleWhileRevalidate(request, cacheName = STATIC_CACHE_NAME) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  
  const fetchPromise = fetch(request).then((response) => {
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  }).catch(() => cached);

  return cached || fetchPromise;
}

// Cache First avec fallback image
async function cacheFirstWithFallback(request) {
  try {
    return await cacheFirst(request, DYNAMIC_CACHE_NAME);
  } catch (error) {
    // Fallback vers image placeholder
    return new Response('', { 
      status: 200,
      headers: { 'Content-Type': 'image/svg+xml' }
    });
  }
}

// Background Sync pour les actions offline
self.addEventListener('sync', (event) => {
  console.log('[SW] Background sync:', event.tag);
  
  if (event.tag === 'background-sync-posts') {
    event.waitUntil(syncPosts());
  }
  
  if (event.tag === 'background-sync-likes') {
    event.waitUntil(syncLikes());
  }
});

// Synchronisation des posts en attente
async function syncPosts() {
  try {
    const pendingPosts = await getFromIndexedDB('pending-posts');
    
    for (const post of pendingPosts) {
      try {
        const response = await fetch('/api/social/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(post.data)
        });
        
        if (response.ok) {
          await removeFromIndexedDB('pending-posts', post.id);
          console.log('[SW] Post synced:', post.id);
        }
      } catch (error) {
        console.log('[SW] Post sync failed:', post.id, error);
      }
    }
  } catch (error) {
    console.log('[SW] Sync posts error:', error);
  }
}

// Synchronisation des likes en attente
async function syncLikes() {
  try {
    const pendingLikes = await getFromIndexedDB('pending-likes');
    
    for (const like of pendingLikes) {
      try {
        const response = await fetch(`/api/social/posts/${like.postId}/likes`, {
          method: like.action === 'like' ? 'POST' : 'DELETE'
        });
        
        if (response.ok) {
          await removeFromIndexedDB('pending-likes', like.id);
          console.log('[SW] Like synced:', like.id);
        }
      } catch (error) {
        console.log('[SW] Like sync failed:', like.id, error);
      }
    }
  } catch (error) {
    console.log('[SW] Sync likes error:', error);
  }
}

// Helpers IndexedDB (simplifié)
function getFromIndexedDB(storeName) {
  return new Promise((resolve) => {
    // Implementation simplifiée - à compléter avec une vraie DB
    resolve([]);
  });
}

function removeFromIndexedDB(storeName, id) {
  return Promise.resolve();
}

// Notification des mises à jour
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

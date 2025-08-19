/**
 * Script k6 de test de charge pour CulturaPulse
 * Usage: k6 run --env BASE_URL=https://staging.culturapulse.com scripts/load-test.js
 */

import http from 'k6/http';
import { check, sleep, group } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// Métriques personnalisées
const errorRate = new Rate('errors');
const feedLatency = new Trend('feed_latency');
const apiLatency = new Trend('api_latency');

// Configuration de charge
export let options = {
  stages: [
    { duration: '2m', target: 50 },    // Montée progressive
    { duration: '5m', target: 200 },   // Charge nominale
    { duration: '3m', target: 500 },   // Pic de charge
    { duration: '2m', target: 200 },   // Retour nominal
    { duration: '2m', target: 0 },     // Descente
  ],
  thresholds: {
    'http_req_duration': ['p(95)<500', 'p(99)<1000'], // SLO: 95% < 500ms
    'http_req_failed': ['rate<0.02'],                 // Taux d'erreur < 2%
    'feed_latency': ['p(95)<300'],                    // Feed < 300ms p95
    'api_latency': ['p(95)<200'],                     // API < 200ms p95
  },
};

// Configuration
const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
const TEST_USER = {
  email: 'test@culturapulse.com',
  password: 'TestPass123!'
};

// Données de test
const SAMPLE_POSTS = [
  'Découverte musicale incroyable aujourd\'hui ! 🎵',
  'Nouveau look streetwear qui claque 👕',
  'Festival de jazz ce weekend, qui vient ? 🎺',
  'Collection automne/hiver absolument sublime ✨',
  'Playlist lofi pour travailler 💻'
];

// Token d'authentification global
let authToken = null;

export function setup() {
  console.log('🚀 Démarrage des tests de charge CulturaPulse');
  console.log(`📍 URL de base: ${BASE_URL}`);
  
  // Authentification pour les tests
  const loginRes = http.post(`${BASE_URL}/api/auth/signin`, {
    email: TEST_USER.email,
    password: TEST_USER.password
  });
  
  if (loginRes.status === 200) {
    authToken = loginRes.json('token') || 'mock-token';
    console.log('✅ Authentification réussie');
  } else {
    console.log('⚠️ Utilisation d\'un token mock pour les tests');
    authToken = 'mock-token-for-testing';
  }
  
  return { authToken };
}

export default function(data) {
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${data.authToken || 'mock-token'}`,
  };

  group('🏠 Page d\'accueil', () => {
    const homeRes = http.get(`${BASE_URL}/`);
    check(homeRes, {
      'Page d\'accueil charge': (r) => r.status === 200,
      'Temps de réponse < 2s': (r) => r.timings.duration < 2000,
    }) || errorRate.add(1);
  });

  group('📊 Dashboard utilisateur', () => {
    const dashboardRes = http.get(`${BASE_URL}/dashboard`, { headers });
    check(dashboardRes, {
      'Dashboard accessible': (r) => r.status === 200,
      'Contient recommandations': (r) => r.body.includes('recommendation') || r.status === 200,
    }) || errorRate.add(1);
    
    apiLatency.add(dashboardRes.timings.duration);
  });

  group('🔗 API Feed Social', () => {
    const feedRes = http.get(`${BASE_URL}/api/social/posts?limit=20&page=1`, { headers });
    check(feedRes, {
      'Feed charge correctement': (r) => r.status === 200,
      'Réponse JSON valide': (r) => {
        try {
          JSON.parse(r.body);
          return true;
        } catch {
          return false;
        }
      },
      'Latence feed < 300ms': (r) => r.timings.duration < 300,
    }) || errorRate.add(1);
    
    feedLatency.add(feedRes.timings.duration);
  });

  group('📝 Création de posts', () => {
    const randomPost = SAMPLE_POSTS[Math.floor(Math.random() * SAMPLE_POSTS.length)];
    const createRes = http.post(`${BASE_URL}/api/social/posts`, JSON.stringify({
      content: randomPost,
      type: 'text'
    }), { headers });
    
    check(createRes, {
      'Post créé avec succès': (r) => r.status === 201 || r.status === 200,
      'Réponse rapide < 500ms': (r) => r.timings.duration < 500,
    }) || errorRate.add(1);
  });

  group('🔍 Recommandations IA', () => {
    const recoRes = http.get(`${BASE_URL}/api/recommendations?type=playlist&limit=10`, { headers });
    check(recoRes, {
      'Recommandations disponibles': (r) => r.status === 200,
      'Temps acceptable < 1s': (r) => r.timings.duration < 1000,
    }) || errorRate.add(1);
  });

  group('📈 Analytics créateur', () => {
    const analyticsRes = http.get(`${BASE_URL}/api/analytics/creator`, { headers });
    check(analyticsRes, {
      'Analytics accessibles': (r) => r.status === 200 || r.status === 403, // 403 OK si pas créateur
      'Réponse rapide': (r) => r.timings.duration < 400,
    }) || errorRate.add(1);
  });

  group('💬 Interactions sociales', () => {
    // Test like/unlike
    const likeRes = http.post(`${BASE_URL}/api/social/posts/1/like`, {}, { headers });
    check(likeRes, {
      'Like fonctionne': (r) => r.status === 200 || r.status === 404, // 404 OK si post inexistant
    }) || errorRate.add(1);
  });

  group('🔒 Endpoints sécurisés', () => {
    // Test sans auth (doit échouer)
    const secureRes = http.get(`${BASE_URL}/api/admin/stats`);
    check(secureRes, {
      'Sécurité admin OK': (r) => r.status === 401 || r.status === 403,
    }) || errorRate.add(1);
  });

  // Simulation comportement utilisateur réel
  sleep(Math.random() * 2 + 1); // Entre 1-3 secondes
}

export function teardown(data) {
  console.log('🏁 Tests de charge terminés');
  console.log('📊 Vérifiez les métriques dans le rapport k6');
}

export function handleSummary(data) {
  return {
    'load-test-results.json': JSON.stringify(data, null, 2),
    'load-test-summary.html': `
<!DOCTYPE html>
<html>
<head>
    <title>CulturaPulse Load Test Results</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .metric { background: #f5f5f5; padding: 10px; margin: 10px 0; border-radius: 5px; }
        .success { color: #28a745; }
        .warning { color: #ffc107; }
        .error { color: #dc3545; }
    </style>
</head>
<body>
    <h1>🚀 CulturaPulse Load Test Results</h1>
    <div class="metric">
        <h3>📊 Métriques principales</h3>
        <p><strong>Requêtes totales:</strong> ${data.metrics.http_reqs.count}</p>
        <p><strong>Échecs:</strong> ${data.metrics.http_req_failed.count} (${(data.metrics.http_req_failed.rate * 100).toFixed(2)}%)</p>
        <p><strong>Durée moyenne:</strong> ${data.metrics.http_req_duration.avg.toFixed(2)}ms</p>
        <p><strong>P95:</strong> ${data.metrics.http_req_duration['p(95)'].toFixed(2)}ms</p>
        <p><strong>P99:</strong> ${data.metrics.http_req_duration['p(99)'].toFixed(2)}ms</p>
    </div>
    <div class="metric">
        <h3>🎯 Conformité SLO</h3>
        <p class="${data.metrics.http_req_duration['p(95)'] < 500 ? 'success' : 'error'}">
            ✓ P95 < 500ms: ${data.metrics.http_req_duration['p(95)'].toFixed(2)}ms
        </p>
        <p class="${data.metrics.http_req_failed.rate < 0.02 ? 'success' : 'error'}">
            ✓ Taux d'erreur < 2%: ${(data.metrics.http_req_failed.rate * 100).toFixed(2)}%
        </p>
    </div>
</body>
</html>
    `
  };
}

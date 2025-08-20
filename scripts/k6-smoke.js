/**
 * CulturaPulse k6 smoke test
 * Runs a minimal set of checks against the simple test server.
 * Usage: k6 run --env BASE_URL=http://localhost:3000 scripts/k6-smoke.js
 */

import http from 'k6/http';
import { check, sleep, group } from 'k6';
import { Rate } from 'k6/metrics';

export const options = {
  vus: 5,
  duration: '30s',
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<800'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
const errorRate = new Rate('errors');

export default function () {
  group('Home', () => {
    const res = http.get(`${BASE_URL}/`);
    check(res, {
      'status 200': (r) => r.status === 200,
      'html returned': (r) => r.headers['Content-Type'] && r.headers['Content-Type'].includes('text/html'),
    }) || errorRate.add(1);
  });

  group('API ping', () => {
    const res = http.get(`${BASE_URL}/api/ping`);
    check(res, {
      'status 200': (r) => r.status === 200,
      'json ok': (r) => {
        try {
          const j = JSON.parse(r.body);
          return j.ping === 'pong';
        } catch {
          return false;
        }
      },
    }) || errorRate.add(1);
  });

  group('Music page', () => {
    const res = http.get(`${BASE_URL}/music`);
    check(res, { 'status 200': (r) => r.status === 200 }) || errorRate.add(1);
  });

  group('Fashion page', () => {
    const res = http.get(`${BASE_URL}/fashion`);
    check(res, { 'status 200': (r) => r.status === 200 }) || errorRate.add(1);
  });

  sleep(1);
}

export function handleSummary(data) {
  return {
    'smoke-results.json': JSON.stringify(data, null, 2),
    'smoke-summary.html': `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>CulturaPulse Smoke Test Results</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; }
    .metric { background: #f5f5f5; padding: 12px; margin: 10px 0; border-radius: 6px; }
    .ok { color: #2ea043; }
    .warn { color: #d29922; }
    .err { color: #cf222e; }
  </style>
</head>
<body>
  <h1>🚦 CulturaPulse Smoke Test</h1>
  <div class="metric">
    <h3>Résumé</h3>
    <p><strong>Requêtes:</strong> ${data.metrics.http_reqs.count}</p>
    <p><strong>Échecs:</strong> ${data.metrics.http_req_failed.count} (${(data.metrics.http_req_failed.rate * 100).toFixed(2)}%)</p>
    <p><strong>Durée moyenne:</strong> ${data.metrics.http_req_duration.avg.toFixed(2)} ms</p>
    <p><strong>P95:</strong> ${data.metrics.http_req_duration['p(95)'].toFixed(2)} ms</p>
  </div>
</body>
</html>
    `,
  };
}

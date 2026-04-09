#!/usr/bin/env node
// Health check probe for Docker / container orchestration
'use strict';

const HEALTH_URL = process.env.HEALTHCHECK_URL ?? 'http://localhost:3000/api/ping';
const TIMEOUT_MS = parseInt(process.env.HEALTHCHECK_TIMEOUT ?? '2000', 10);

async function check(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    return res.ok;
  } catch {
    clearTimeout(timer);
    return false;
  }
}

(async () => {
  if (await check(HEALTH_URL)) {
    process.exit(0);
  }
  // Fallback to /api/health
  if (await check('http://localhost:3000/api/health')) {
    process.exit(0);
  }
  process.exit(1);
})();

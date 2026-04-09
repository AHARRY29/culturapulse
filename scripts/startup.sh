#!/bin/sh
# CulturaPulse — Script de démarrage production
set -euo pipefail

echo "🚀 Démarrage de CulturaPulse v2.0..."

PORT=${PORT:-3000}
NODE_ENV=${NODE_ENV:-production}

# ── Vérification variables critiques ──────────────────
if [ -z "${DATABASE_URL:-}" ]; then
  echo "❌ DATABASE_URL est requis"
  exit 1
fi

if [ -z "${NEXTAUTH_SECRET:-}" ]; then
  echo "❌ NEXTAUTH_SECRET est requis"
  exit 1
fi

echo "✅ Variables d'environnement validées"

# ── Migrations Prisma (deploy only — jamais db push en prod) ──
echo "📦 Application des migrations Prisma..."
npx prisma migrate deploy
echo "✅ Migrations appliquées"

# ── Informations système ───────────────────────────────
node -e "
const os = require('os');
console.log('📊 Système:', process.version, '| Mémoire:', Math.round(os.freemem()/1024/1024)+'MB libre');
"

# ── Démarrage du serveur Next.js standalone ───────────
echo "🌐 Démarrage sur le port $PORT (mode: $NODE_ENV)..."
exec node server.js

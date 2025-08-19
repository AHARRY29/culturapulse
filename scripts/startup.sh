#!/bin/bash
# 🚀 Script de démarrage production pour CulturaPulse

set -euo pipefail

echo "🚀 Démarrage de CulturaPulse Production..."

# Variables d'environnement par défaut
NODE_ENV=${NODE_ENV:-production}
PORT=${PORT:-3000}
DATABASE_URL=${DATABASE_URL:-}
REDIS_URL=${REDIS_URL:-}

# Vérification des variables critiques
if [[ -z "$DATABASE_URL" ]]; then
    echo "❌ DATABASE_URL est requis"
    exit 1
fi

if [[ -z "$REDIS_URL" ]]; then
    echo "❌ REDIS_URL est requis"
    exit 1
fi

echo "✅ Variables d'environnement validées"

# Fonction de vérification de santé
check_health() {
    local service=$1
    local url=$2
    local max_attempts=30
    local attempt=1

    echo "🔍 Vérification de $service..."
    
    while [ $attempt -le $max_attempts ]; do
        if curl -f -s "$url" > /dev/null 2>&1; then
            echo "✅ $service est disponible"
            return 0
        fi
        
        echo "⏳ Tentative $attempt/$max_attempts pour $service..."
        sleep 2
        ((attempt++))
    done
    
    echo "❌ $service non disponible après $max_attempts tentatives"
    return 1
}

# Vérifier la connectivité PostgreSQL
echo "🗄️ Vérification de PostgreSQL..."
until npx prisma db push --accept-data-loss 2>/dev/null; do
    echo "⏳ Attente de PostgreSQL..."
    sleep 3
done
echo "✅ PostgreSQL connecté"

# Vérifier Redis
echo "⚡ Vérification de Redis..."
if command -v redis-cli &> /dev/null; then
    until redis-cli -u "$REDIS_URL" ping | grep -q PONG; do
        echo "⏳ Attente de Redis..."
        sleep 2
    done
    echo "✅ Redis connecté"
else
    echo "⚠️ redis-cli non disponible, skip de la vérification Redis"
fi

# Migration de base de données
echo "📦 Exécution des migrations Prisma..."
npx prisma migrate deploy
echo "✅ Migrations appliquées"

# Génération du client Prisma
echo "🔧 Génération du client Prisma..."
npx prisma generate
echo "✅ Client Prisma généré"

# Création des logs
mkdir -p /app/logs
touch /app/logs/app.log
touch /app/logs/error.log

echo "📝 Logs initialisés dans /app/logs/"

# Pre-warming du cache
echo "🔥 Pré-chargement du cache..."
if [[ -f "./scripts/cache-warmup.js" ]]; then
    timeout 30 node ./scripts/cache-warmup.js || echo "⚠️ Cache warmup timeout (normal)"
else
    echo "⚠️ Script de cache warmup non trouvé"
fi

# Vérification finale de l'environnement
echo "🔍 Vérifications finales..."
node -e "
const os = require('os');
console.log('📊 Informations système:');
console.log('  - Node.js:', process.version);
console.log('  - Platform:', os.platform());
console.log('  - Architecture:', os.arch());
console.log('  - Memory:', Math.round(os.totalmem() / 1024 / 1024), 'MB');
console.log('  - CPUs:', os.cpus().length);
console.log('  - Load avg:', os.loadavg());
"

# Démarrage de l'application
echo "🚀 Démarrage de l'application sur le port $PORT..."
echo "🌐 Mode: $NODE_ENV"
echo "⏰ Timestamp: $(date -Iseconds)"

# Exécution avec gestion des signaux
exec node server.js

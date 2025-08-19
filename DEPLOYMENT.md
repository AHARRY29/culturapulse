# 🚀 Guide de Déploiement CulturaPulse

Ce guide vous accompagne dans le déploiement de CulturaPulse en production.

## 📋 Prérequis

### Services Externes Requis

1. **Base de données PostgreSQL**
   - Version 12+ recommandée
   - Connexions SSL activées
   - Backup automatique configuré

2. **Cache Redis** (optionnel mais recommandé)
   - Version 6+ recommandée
   - Persistance activée
   - Clustering pour haute disponibilité

3. **Clés API**
   - OpenAI API Key (pour les recommandations IA)
   - Clés OAuth (Google, Discord, GitHub)
   - Clés analytics (Google Analytics, Hotjar)

## 🌐 Déploiement sur Vercel (Recommandé)

### 1. Préparation

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter à Vercel
vercel login
```

### 2. Configuration

```bash
# Initialiser le projet Vercel
vercel

# Configurer les variables d'environnement
vercel env add DATABASE_URL
vercel env add NEXTAUTH_SECRET
vercel env add OPENAI_API_KEY
# ... autres variables
```

### 3. Variables d'environnement essentielles

```bash
# Base de données
DATABASE_URL="postgresql://user:password@host:5432/culturapulse"

# Authentification
NEXTAUTH_URL="https://votre-domaine.vercel.app"
NEXTAUTH_SECRET="votre-secret-super-securise"

# OAuth Providers
GOOGLE_CLIENT_ID="votre-google-client-id"
GOOGLE_CLIENT_SECRET="votre-google-client-secret"
DISCORD_CLIENT_ID="votre-discord-client-id"
DISCORD_CLIENT_SECRET="votre-discord-client-secret"

# IA
OPENAI_API_KEY="sk-votre-cle-openai"

# Cache (optionnel)
REDIS_URL="redis://user:password@host:6379"

# Analytics
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"
NEXT_PUBLIC_HOTJAR_ID="XXXXXXX"

# Stockage
BLOB_READ_WRITE_TOKEN="vercel-blob-token"
```

### 4. Déploiement

```bash
# Déploiement automatique
vercel --prod

# Ou via Git (recommandé)
git push origin main
```

## 🐳 Déploiement avec Docker

### 1. Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the application
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

### 2. Docker Compose

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/culturapulse
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis

  db:
    image: postgres:15
    environment:
      POSTGRES_DB: culturapulse
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

### 3. Commandes Docker

```bash
# Build et démarrage
docker-compose up -d

# Logs
docker-compose logs -f app

# Arrêt
docker-compose down
```

## ☁️ Déploiement sur AWS

### 1. AWS Amplify

```bash
# Installer AWS CLI
npm install -g @aws-amplify/cli

# Initialiser
amplify init

# Ajouter hosting
amplify add hosting

# Déployer
amplify publish
```

### 2. AWS ECS avec Fargate

```yaml
# task-definition.json
{
  "family": "culturapulse",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "executionRoleArn": "arn:aws:iam::account:role/ecsTaskExecutionRole",
  "containerDefinitions": [
    {
      "name": "culturapulse",
      "image": "your-account.dkr.ecr.region.amazonaws.com/culturapulse:latest",
      "portMappings": [
        {
          "containerPort": 3000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        {
          "name": "NODE_ENV",
          "value": "production"
        }
      ],
      "secrets": [
        {
          "name": "DATABASE_URL",
          "valueFrom": "arn:aws:secretsmanager:region:account:secret:culturapulse/db"
        }
      ]
    }
  ]
}
```

## 🔧 Configuration Post-Déploiement

### 1. Initialisation de la base de données

```bash
# En production, exécuter une seule fois
npm run db:push
npm run setup:db
```

### 2. Vérification de santé

```bash
# Endpoint de santé
curl https://votre-domaine.com/api/health

# Réponse attendue
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "2.0.0",
  "database": "connected",
  "redis": "connected"
}
```

### 3. Monitoring

```bash
# Logs d'application
vercel logs

# Métriques de performance
# Accessible via Vercel Dashboard
```

## 📊 Optimisations de Production

### 1. Performance

```javascript
// next.config.js optimisations
module.exports = {
  // Compression
  compress: true,
  
  // Images
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
  },
  
  // Headers de cache
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=300, stale-while-revalidate=60'
          }
        ]
      }
    ]
  }
}
```

### 2. Sécurité

```javascript
// Headers de sécurité
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  }
]
```

## 🔍 Monitoring et Alertes

### 1. Uptime Monitoring

```javascript
// Utiliser des services comme:
// - Vercel Analytics (intégré)
// - Pingdom
// - UptimeRobot
// - DataDog
```

### 2. Error Tracking

```javascript
// Sentry configuration
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1,
});
```

### 3. Performance Monitoring

```javascript
// Web Vitals tracking
export function reportWebVitals(metric) {
  // Envoyer vers votre service d'analytics
  if (process.env.NODE_ENV === 'production') {
    // Google Analytics, Mixpanel, etc.
  }
}
```

## 🔄 CI/CD Pipeline

### 1. GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Type check
        run: npm run type-check
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 🚨 Rollback et Recovery

### 1. Rollback rapide

```bash
# Vercel - rollback vers déploiement précédent
vercel rollback

# Docker - utiliser tag précédent
docker-compose down
docker-compose up -d --force-recreate
```

### 2. Backup de base de données

```bash
# Backup automatique quotidien
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql

# Restauration
psql $DATABASE_URL < backup_20240101.sql
```

## 📞 Support et Maintenance

### Contacts d'urgence
- **DevOps** : devops@culturapulse.com
- **Support** : support@culturapulse.com
- **Slack** : #culturapulse-alerts

### Maintenance programmée
- **Backup DB** : Quotidien à 2h00 UTC
- **Mise à jour dépendances** : Hebdomadaire
- **Monitoring** : 24/7 avec alertes

---

**🎉 Félicitations ! CulturaPulse est maintenant déployé en production !**

Pour toute question ou problème, consultez notre [documentation complète](https://docs.culturapulse.com) ou contactez l'équipe support.

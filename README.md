# 🌍 CulturaPulse - Réseau Social Culturel Mondial

**CulturaPulse** est un réseau social révolutionnaire qui connecte les cultures du monde entier. Découvrez, partagez et explorez la musique, la mode, l'art et les traditions de plus de 195 pays avec des recommandations IA ultra-personnalisées.

## ✨ Fonctionnalités Principales

### 🌐 **Portée Mondiale**
- Support de 30+ langues avec détection automatique
- Contenu culturel de 195+ pays
- Adaptation culturelle intelligente
- Support RTL pour les langues arabes/hébraïques

### 🤖 **IA Avancée**
- Recommandations ultra-personnalisées avec OpenAI GPT-4
- Analyse comportementale en temps réel
- Machine Learning collaboratif
- Découverte cross-culturelle intelligente

### 🎨 **Expérience Utilisateur**
- Interface moderne et responsive
- Animations fluides avec Framer Motion
- Mode sombre/clair automatique
- Accessibilité WCAG 2.1 AA

### 🔒 **Sécurité & Conformité**
- Conformité RGPD complète
- Chiffrement end-to-end
- Authentification multi-facteurs
- Audit trail complet

### ⚡ **Performance**
- Cache Redis intelligent
- Optimisation d'images automatique
- Code splitting et lazy loading
- Web Vitals optimisés

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+
- npm ou yarn
- Base de données (PostgreSQL recommandé)
- Redis (optionnel mais recommandé)

### Installation

```bash
# Cloner le projet
git clone https://github.com/culturapulse/culturapulse.git
cd culturapulse

# Installer les dépendances
npm install

# Configurer l'environnement
cp .env.example .env.local
# Éditer .env.local avec vos clés API

# Initialiser la base de données
npm run setup:complete

# Démarrer en développement
npm run dev
```

### Configuration Rapide

1. **Base de données** : Configurez `DATABASE_URL` dans `.env.local`
2. **Authentification** : Ajoutez vos clés OAuth (Google, Discord, GitHub)
3. **IA** : Configurez `OPENAI_API_KEY` pour les recommandations
4. **Cache** : Configurez `REDIS_URL` (optionnel)

### Scripts Disponibles

```bash
npm run dev          # Développement
npm run build        # Build production
npm run start        # Démarrer en production
npm run setup:db     # Initialiser la DB avec données de démo
npm run db:studio    # Interface Prisma Studio
npm run lint         # Vérification du code
npm run type-check   # Vérification TypeScript
```

## 📁 Structure du Projet

```
src/
├── app/                 # App Router Next.js 14
│   ├── [locale]/       # Routes internationalisées
│   └── api/            # API Routes
├── components/         # Composants React
│   ├── ui/            # Composants UI réutilisables
│   ├── providers/     # Context Providers
│   └── features/      # Composants métier
├── lib/               # Utilitaires et configurations
│   ├── ai/           # Moteur de recommandations IA
│   ├── auth/         # Configuration NextAuth
│   ├── i18n/         # Internationalisation
│   ├── redis/        # Cache Redis
│   └── utils/        # Fonctions utilitaires
└── types/            # Définitions TypeScript
```

## 🌍 Internationalisation

CulturaPulse supporte nativement 30+ langues :

- **Européennes** : FR, EN, ES, DE, IT, PT, NL, SV, NO, DA, FI, PL, CS, HU, RO, BG, HR, SK, SL, ET, LV, LT, MT
- **Asiatiques** : ZH, JA, KO, HI, TH, VI, ID, MS
- **Autres** : AR, RU, TR, HE

### Ajouter une nouvelle langue

1. Ajouter le code langue dans `src/lib/i18n/config.ts`
2. Créer le fichier de traduction `messages/{locale}.json`
3. Tester avec `?locale={code}` dans l'URL

## 🤖 Intelligence Artificielle

### Moteur de Recommandations

- **Analyse comportementale** : Tracking des interactions utilisateur
- **Contexte culturel** : Adaptation selon la géolocalisation
- **Apprentissage collaboratif** : Recommandations basées sur des utilisateurs similaires
- **Découverte cross-culturelle** : Exposition à de nouvelles cultures

### Configuration IA

```typescript
// Exemple de configuration dans .env.local
OPENAI_API_KEY=sk-...
AI_MODEL=gpt-4
AI_MAX_TOKENS=4000
AI_TEMPERATURE=0.7
```

## 📊 Analytics & Performance

### Métriques Suivies

- **Engagement** : Temps passé, interactions, partages
- **Découverte** : Nouvelles cultures explorées
- **Performance** : Web Vitals, temps de chargement
- **Erreurs** : Monitoring en temps réel

### Intégrations

- Google Analytics 4
- Hotjar (heatmaps)
- Sentry (monitoring d'erreurs)
- Web Vitals (performance)

## 🔧 Technologies

### Frontend
- **Next.js 14** - App Router, Server Components
- **React 18** - Hooks, Suspense, Concurrent Features
- **TypeScript** - Type safety complet
- **Tailwind CSS** - Styling utilitaire
- **Framer Motion** - Animations fluides

### Backend
- **Next.js API Routes** - API RESTful
- **Prisma** - ORM type-safe
- **NextAuth.js** - Authentification
- **Redis** - Cache et sessions
- **OpenAI** - Recommandations IA

### Infrastructure
- **Vercel** - Déploiement et hosting
- **PostgreSQL** - Base de données principale
- **Redis Cloud** - Cache distribué
- **Vercel Blob** - Stockage de fichiers

## 🤝 Contribution

### Guide de Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/amazing-feature`)
3. Commit les changements (`git commit -m 'Add amazing feature'`)
4. Push vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrir une Pull Request

### Standards de Code

- **ESLint** : Configuration stricte
- **Prettier** : Formatage automatique
- **TypeScript** : Types stricts
- **Tests** : Jest + React Testing Library

### Commits Conventionnels

```
feat: nouvelle fonctionnalité
fix: correction de bug
docs: documentation
style: formatage
refactor: refactoring
test: tests
chore: maintenance
```

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 📞 Support

- **Email** : support@culturapulse.com
- **Discord** : [Rejoindre la communauté](https://discord.gg/culturapulse)
- **GitHub Issues** : [Signaler un problème](https://github.com/culturapulse/culturapulse/issues)
- **Documentation** : [docs.culturapulse.com](https://docs.culturapulse.com)

---

**Fait avec ❤️ par l'équipe CulturaPulse**

*Connectons les cultures, créons l'avenir.*
- Animations fluides avec Framer Motion
- Mode sombre/clair automatique
- PWA avec support offline

### 🛡️ **Sécurité & Conformité**
- Conformité RGPD complète
- Gestion des consentements
- Chiffrement des données
- Audit trail complet

### 📊 **Analytics Avancées**
- Métriques culturelles en temps réel
- Tracking respectueux de la vie privée
- Tableaux de bord interactifs
- Insights comportementaux

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+
- npm ou yarn

### Installation

1. **Cloner le projet**
```bash
git clone https://github.com/votre-org/culturapulse.git
cd culturapulse
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration de l'environnement**
```bash
cp .env.example .env.local
# Éditer .env.local avec vos clés API
```

4. **Base de données**
```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

5. **Démarrer en développement**
```bash
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture Technique

### Stack Principal
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Headless UI
- **Base de données**: PostgreSQL + Prisma ORM
- **Cache**: Redis avec clustering
- **IA**: OpenAI GPT-4, Anthropic Claude
- **Auth**: NextAuth.js multi-providers
- **i18n**: next-intl avec 30+ langues

### Services Externes
- **Stockage**: Vercel Blob / AWS S3
- **CDN**: Cloudflare
- **Analytics**: Google Analytics 4, Mixpanel
- **Monitoring**: Sentry, Datadog
- **Email**: SendGrid, Resend

## 📁 Structure du Projet

```
culturapulse/
├── src/
│   ├── app/                    # App Router Next.js
│   │   ├── [locale]/          # Routes internationalisées
│   │   └── api/               # API Routes
│   ├── components/            # Composants React
│   │   ├── features/          # Fonctionnalités spécifiques
│   │   ├── layout/            # Composants de mise en page
│   │   ├── providers/         # Context providers
│   │   └── ui/                # Composants UI réutilisables
│   ├── lib/                   # Utilitaires et services
│   │   ├── ai/                # Services IA
│   │   ├── analytics/         # Analytics avancées
│   │   ├── compliance/        # Conformité RGPD
│   │   ├── i18n/              # Internationalisation
│   │   └── performance/       # Optimisations
│   └── styles/                # Styles globaux
├── messages/                  # Fichiers de traduction
├── prisma/                    # Schéma et migrations DB
├── public/                    # Assets statiques
└── docs/                      # Documentation
```

## 🌍 Internationalisation

CulturaPulse supporte nativement 30+ langues :

**Européennes**: Français, Anglais, Espagnol, Allemand, Italien, Portugais, Néerlandais, Suédois, Norvégien, Danois, Finnois, Polonais, Tchèque, Hongrois, Roumain, Bulgare, Croate, Slovaque, Slovène, Estonien, Letton, Lituanien, Maltais

**Asiatiques**: Chinois, Japonais, Coréen, Hindi, Turc

**Autres**: Arabe, Russe

### Ajouter une nouvelle langue

1. Créer le fichier de traduction dans `messages/[locale].json`
2. Ajouter la locale dans `src/lib/i18n/config.ts`
3. Mettre à jour les métadonnées dans `src/app/[locale]/layout.tsx`

## 🤖 Intelligence Artificielle

### Moteur de Recommandations
- **Analyse comportementale**: Tracking des interactions utilisateur
- **NLP avancé**: Analyse sémantique des contenus
- **Computer Vision**: Reconnaissance d'images pour la mode/art
- **Collaborative Filtering**: Recommandations basées sur la communauté
- **Contextual AI**: Adaptation selon l'heure, saison, localisation

### APIs IA Utilisées
- **LLaMA 3.1 70B via Groq** (gratuit) pour les recommandations IA textuelles
- DALL-E pour la génération d'images
- Whisper pour la transcription audio
- Claude pour l'analyse de sentiment

## 📊 Analytics & Performance

### Métriques Clés
- **Engagement culturel**: Temps passé par catégorie
- **Découverte**: Nouveaux contenus explorés
- **Partage**: Interactions sociales
- **Rétention**: Fidélisation utilisateur

### Optimisations
- **Lazy loading** intelligent
- **Image optimization** automatique (WebP/AVIF)
- **Code splitting** avancé
- **Service Workers** pour le cache offline
- **CDN global** avec Cloudflare

## 🛡️ Sécurité & Conformité

### RGPD
- ✅ Consentement granulaire
- ✅ Droit à l'oubli
- ✅ Portabilité des données
- ✅ Audit trail complet
- ✅ Anonymisation automatique

### Sécurité
- ✅ Authentification multi-facteurs
- ✅ Chiffrement end-to-end
- ✅ Rate limiting intelligent
- ✅ Protection CSRF/XSS
- ✅ Headers de sécurité

## 🚀 Déploiement

### Environnements
- **Développement**: `npm run dev`
- **Test**: `npm run build && npm run start`
- **Production**: Vercel, Netlify, ou Docker

### Variables d'environnement requises
Voir `.env.example` pour la liste complète.

### Docker
```bash
docker build -t culturapulse .
docker run -p 3000:3000 culturapulse
```

## 🧪 Tests

```bash
# Tests unitaires
npm run test

# Tests d'intégration
npm run test:integration

# Tests E2E
npm run test:e2e

# Coverage
npm run test:coverage
```

## 📈 Monitoring

### Performance
- **Core Web Vitals** tracking automatique
- **Real User Monitoring** avec Sentry
- **APM** avec Datadog
- **Lighthouse CI** intégré

### Erreurs
- **Error tracking** avec Sentry
- **Logs centralisés** avec Winston
- **Alertes** automatiques

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/amazing-feature`)
3. Commit vos changements (`git commit -m 'Add amazing feature'`)
4. Push vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrir une Pull Request

### Guidelines
- Suivre les conventions TypeScript
- Ajouter des tests pour les nouvelles fonctionnalités
- Respecter les standards d'accessibilité WCAG 2.1
- Documenter les APIs

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🙏 Remerciements

- **OpenAI** pour les capacités IA
- **Vercel** pour l'hébergement
- **Prisma** pour l'ORM
- **Tailwind CSS** pour le design system
- **Next.js** pour le framework

## 📞 Support

- 📧 Email: support@culturapulse.com
- 💬 Discord: [CulturaPulse Community](https://discord.gg/culturapulse)
- 📖 Documentation: [docs.culturapulse.com](https://docs.culturapulse.com)
- 🐛 Issues: [GitHub Issues](https://github.com/votre-org/culturapulse/issues)

---

**CulturaPulse** - Connecter les cultures du monde 🌍✨

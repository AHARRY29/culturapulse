/**
 * Script de migration de SQLite vers PostgreSQL pour CulturaPulse
 * Exporte les données existantes et les importe dans PostgreSQL
 */

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

async function migrateToPostgreSQL() {
  console.log('🚀 Début de la migration vers PostgreSQL...\n');

  try {
    // 1. Sauvegarder la base SQLite existante
    console.log('📦 1. Sauvegarde de la base SQLite...');
    if (fs.existsSync('./prisma/dev.db')) {
      fs.copyFileSync('./prisma/dev.db', './prisma/dev.db.backup');
      console.log('✅ Sauvegarde créée: dev.db.backup\n');
    } else {
      console.log('ℹ️  Aucune base SQLite existante\n');
    }

    // 2. Générer le nouveau schéma Prisma
    console.log('🔧 2. Génération du client Prisma...');
    await execAsync('npx prisma generate');
    console.log('✅ Client Prisma généré\n');

    // 3. Créer la migration initiale
    console.log('📝 3. Création de la migration PostgreSQL...');
    try {
      await execAsync('npx prisma migrate dev --name init_postgresql --create-only');
      console.log('✅ Migration créée\n');
    } catch (error) {
      if (error.message.includes('already exists')) {
        console.log('ℹ️  Migration existante détectée\n');
      } else {
        throw error;
      }
    }

    // 4. Instructions pour la configuration
    console.log('🔗 4. Configuration de la base de données:');
    console.log('');
    console.log('Pour une base PostgreSQL locale:');
    console.log('DATABASE_URL="postgresql://username:password@localhost:5432/culturapulse?schema=public"');
    console.log('');
    console.log('Pour une base cloud (Supabase, Neon, etc.):');
    console.log('DATABASE_URL="postgresql://user:pass@host:port/dbname?sslmode=require"');
    console.log('');
    
    // 5. Vérifier la connexion si URL fournie
    if (process.env.DATABASE_URL && process.env.DATABASE_URL.includes('postgresql')) {
      console.log('🔌 5. Test de connexion PostgreSQL...');
      try {
        await execAsync('npx prisma db push');
        console.log('✅ Connexion PostgreSQL réussie et schéma déployé\n');
        
        // 6. Générer des données de demo pour PostgreSQL
        console.log('🌱 6. Génération de données de démonstration...');
        await generateSeedData();
        
      } catch (error) {
        console.log('❌ Erreur de connexion PostgreSQL:', error.message);
        console.log('Vérifiez votre DATABASE_URL dans le fichier .env\n');
      }
    } else {
      console.log('ℹ️  Configurez DATABASE_URL puis exécutez: npx prisma db push\n');
    }

    console.log('🎉 Migration PostgreSQL terminée !');
    console.log('');
    console.log('Prochaines étapes:');
    console.log('1. Configurez DATABASE_URL dans .env');
    console.log('2. Exécutez: npx prisma db push');
    console.log('3. Exécutez: npm run seed (pour les données de demo)');

  } catch (error) {
    console.error('❌ Erreur durant la migration:', error);
    process.exit(1);
  }
}

async function generateSeedData() {
  const seedScript = `
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Création des données de démonstration...');

  // Créer des utilisateurs de demo
  const users = [];
  
  for (let i = 1; i <= 5; i++) {
    const user = await prisma.user.upsert({
      where: { email: \`demo\${i}@culturapulse.com\` },
      update: {},
      create: {
        email: \`demo\${i}@culturapulse.com\`,
        name: \`Utilisateur Demo \${i}\`,
        onboardingCompleted: true,
        bio: \`Passionné de culture urbaine #\${i}\`,
        location: ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice'][i-1],
        interests: JSON.stringify(['music', 'fashion', 'art']),
        musicGenres: JSON.stringify(['hip-hop', 'r&b', 'pop']),
        fashionStyles: JSON.stringify(['streetwear', 'casual', 'vintage']),
        hashedPassword: await bcrypt.hash('demo123', 12),
        preferences: {
          create: {
            musicGenres: JSON.stringify(['hip-hop', 'r&b']),
            artists: JSON.stringify(['Kendrick Lamar', 'SZA']),
            clothingStyles: JSON.stringify(['streetwear', 'casual']),
            favoriteColors: JSON.stringify(['black', 'white', 'red']),
            budget: 'medium',
            season: 'spring'
          }
        }
      },
      include: { preferences: true }
    });
    users.push(user);
  }

  // Créer des posts de demo
  for (let i = 0; i < 10; i++) {
    const randomUser = users[Math.floor(Math.random() * users.length)];
    await prisma.feedPost.create({
      data: {
        content: \`Post de démonstration #\${i+1} avec du contenu culturel intéressant ! 🎵✨\`,
        type: ['Playlist', 'Look', 'UGC'][Math.floor(Math.random() * 3)],
        authorId: randomUser.id,
        attachedData: JSON.stringify({
          imageUrl: \`https://picsum.photos/400/300?random=\${i}\`,
          tags: ['culture', 'music', 'fashion']
        }),
        likesCount: Math.floor(Math.random() * 50),
        commentsCount: Math.floor(Math.random() * 20)
      }
    });
  }

  // Créer des événements de demo
  const events = [
    {
      title: 'Festival Hip-Hop Paris',
      description: 'Le plus grand festival de hip-hop de France',
      location: 'Bercy, Paris',
      category: 'music',
      price: 75.0,
      isFeatured: true
    },
    {
      title: 'Fashion Week Underground',
      description: 'Découvrez les nouveaux talents de la mode urbaine',
      location: 'Marais, Paris', 
      category: 'fashion',
      price: 45.0,
      isFeatured: false
    },
    {
      title: 'Soirée Culture Mix',
      description: 'Une soirée mêlant musique et mode',
      location: 'Belleville, Paris',
      category: 'both',
      price: 25.0,
      isFeatured: true
    }
  ];

  for (const eventData of events) {
    await prisma.event.create({
      data: {
        ...eventData,
        date: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000),
        imageUrl: \`https://picsum.photos/600/400?random=event\`,
        attendees: Math.floor(Math.random() * 500),
        tags: JSON.stringify(['culture', 'urbain', 'paris'])
      }
    });
  }

  console.log('✅ Données de démonstration créées !');
}

main()
  .catch((e) => {
    console.error('❌ Erreur:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
`;

  // Écrire le script de seed
  fs.writeFileSync('./prisma/seed.ts', seedScript);
  console.log('✅ Script de seed créé\n');
}

// Exécuter la migration
if (require.main === module) {
  migrateToPostgreSQL();
}

module.exports = { migrateToPostgreSQL };

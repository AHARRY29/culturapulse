// @ts-nocheck
import { PrismaClient } from '@prisma/client';

// Configuration et initialisation de la base de données pour Worldwide Cultural Heritage
export class DatabaseSetup {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  // Vérifier la connexion à la base de données
  async checkConnection(): Promise<boolean> {
    try {
      await this.prisma.$connect();
      console.log('✅ Connexion à la base de données réussie');
      return true;
    } catch (error) {
      console.error('❌ Erreur de connexion à la base de données:', error);
      return false;
    }
  }

  // Initialiser les données de base
  async seedDatabase(): Promise<void> {
    try {
      console.log('🌱 Initialisation des données de base...');

      // Créer des utilisateurs de démonstration
      const demoUser = await this.prisma.user.upsert({
        where: { email: 'demo@culturapulse.com' },
        update: {},
        create: {
          email: 'demo@culturapulse.com',
          name: 'Utilisateur Démo',
          image: '/avatars/demo-user.jpg',
          role: 'user'
        }
      });

      // Créer des préférences par défaut pour l'utilisateur démo
      await this.prisma.userPreferences.upsert({
        where: { userId: demoUser.id },
        update: {},
        create: {
          userId: demoUser.id,
          musicGenres: JSON.stringify(['pop', 'rock', 'jazz', 'world']),
          artists: JSON.stringify(['Burna Boy', 'Daft Punk', 'Anoushka Shankar']),
          clothingStyles: JSON.stringify(['casual', 'elegant', 'streetwear']),
          favoriteColors: JSON.stringify(['blue', 'green', 'purple']),
          budget: 'moyen',
          season: 'automne'
        }
      });

      // Créer quelques posts de démonstration
      const demoPosts = [
        {
          content: 'Découverte incroyable de la musique afrobeat nigériane ! 🎵 #culture #musique',
          type: 'text' as const,
          authorId: demoUser.id,
          tags: JSON.stringify(['afrobeat', 'nigeria', 'musique'])
        },
        {
          content: 'Les textiles wax africains dans la mode contemporaine - une fusion parfaite ! ✨',
          type: 'text' as const,
          authorId: demoUser.id,
          tags: JSON.stringify(['mode', 'afrique', 'textile'])
        },
        {
          content: 'Art urbain méditerranéen à Barcelone - quand les cultures se rencontrent 🎨',
          type: 'text' as const,
          authorId: demoUser.id,
          tags: JSON.stringify(['art', 'barcelone', 'street-art'])
        }
      ];

      for (const post of demoPosts) {
        await this.prisma.feedPost.create({
          data: post
        });
      }

      // Créer des événements de démonstration
      const demoEvents = [
        {
          title: 'Festival de Musique Mondiale',
          description: 'Découvrez les sons du monde entier dans ce festival unique',
          date: new Date('2024-09-15'),
          location: 'Paris, France',
          category: 'music',
          imageUrl: '/events/world-music-festival.jpg'
        },
        {
          title: 'Exposition Mode Durable',
          description: 'L\'avenir de la mode éthique et durable',
          date: new Date('2024-10-01'),
          location: 'Milan, Italie',
          category: 'fashion',
          imageUrl: '/events/sustainable-fashion.jpg'
        }
      ];

      for (const event of demoEvents) {
        await this.prisma.event.create({
          data: event
        });
      }

      console.log('✅ Données de base initialisées avec succès');

    } catch (error) {
      console.error('❌ Erreur lors de l\'initialisation des données:', error);
      throw error;
    }
  }

  // Nettoyer la base de données (développement uniquement)
  async cleanDatabase(): Promise<void> {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Nettoyage de la base de données interdit en production');
    }

    try {
      console.log('🧹 Nettoyage de la base de données...');

      // Supprimer dans l'ordre des dépendances
      await this.prisma.feedPostLike.deleteMany();
      await this.prisma.feedPostComment.deleteMany();
      await this.prisma.feedPost.deleteMany();
      await this.prisma.userPreferences.deleteMany();
      await this.prisma.playlistCache.deleteMany();
      await this.prisma.lookCache.deleteMany();
      await this.prisma.savedEvent.deleteMany();
      await this.prisma.event.deleteMany();
      await this.prisma.account.deleteMany();
      await this.prisma.session.deleteMany();
      await this.prisma.user.deleteMany();

      console.log('✅ Base de données nettoyée');

    } catch (error) {
      console.error('❌ Erreur lors du nettoyage:', error);
      throw error;
    }
  }

  // Vérifier l'intégrité des données
  async checkDataIntegrity(): Promise<{
    users: number;
    posts: number;
    events: number;
    preferences: number;
  }> {
    try {
      const counts = {
        users: await this.prisma.user.count(),
        posts: await this.prisma.feedPost.count(),
        events: await this.prisma.event.count(),
        preferences: await this.prisma.userPreferences.count()
      };

      console.log('📊 État de la base de données:', counts);
      return counts;

    } catch (error) {
      console.error('❌ Erreur lors de la vérification:', error);
      throw error;
    }
  }

  // Fermer la connexion
  async disconnect(): Promise<void> {
    await this.prisma.$disconnect();
  }
}

// Fonction utilitaire pour l'initialisation complète
export async function initializeDatabase(): Promise<void> {
  const setup = new DatabaseSetup();
  
  try {
    // Vérifier la connexion
    const connected = await setup.checkConnection();
    if (!connected) {
      throw new Error('Impossible de se connecter à la base de données');
    }

    // Vérifier l'état actuel
    const counts = await setup.checkDataIntegrity();
    
    // Initialiser les données si nécessaire
    if (counts.users === 0) {
      await setup.seedDatabase();
      console.log('🎉 Base de données initialisée avec succès !');
    } else {
      console.log('ℹ️ Base de données déjà initialisée');
    }

  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error);
    throw error;
  } finally {
    await setup.disconnect();
  }
}

export default DatabaseSetup;

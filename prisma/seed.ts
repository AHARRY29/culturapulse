import { PrismaClient } from '../src/generated/prisma';

// Étendre PrismaClient pour accéder aux modèles avec la première lettre en majuscule
type PrismaClientWithModels = PrismaClient & {
  Event: any;
};

const prisma = new PrismaClient() as PrismaClientWithModels;

async function main() {
  // Suppression des événements existants pour éviter les duplications
  await prisma.Event.deleteMany({});
  
  console.log('Suppression des événements existants effectuée');
  
  // Création des événements de démonstration
  const events = [
    {
      title: 'Urban Fashion Week',
      description: 'Découvrez les dernières tendances streetwear lors de cet événement exclusif avec des créateurs émergents et établis.',
      date: new Date('2025-07-15T18:00:00'),
      location: 'Paris, France',
      imageUrl: '/images/events/fashion-week.jpg',
      category: 'fashion',
      attendees: 245,
      price: 25,
      isFeatured: true,
      tags: ['streetwear', 'fashion', 'creators']
    },
    {
      title: 'Hip-Hop Underground',
      description: 'Une soirée dédiée à la culture hip-hop avec des artistes locaux et internationaux. Ambiance garantie !',
      date: new Date('2025-06-28T22:00:00'),
      location: 'Lyon, France',
      imageUrl: '/images/events/hiphop-underground.jpg',
      category: 'music',
      attendees: 187,
      price: 15,
      isFeatured: false,
      tags: ['hiphop', 'underground', 'liveshow']
    },
    {
      title: 'Sneakers Convention',
      description: 'Le plus grand rassemblement de passionnés de sneakers en France. Achats, ventes, échanges et customisation.',
      date: new Date('2025-08-10T10:00:00'),
      location: 'Marseille, France',
      imageUrl: '/images/events/sneakers-convention.jpg',
      category: 'fashion',
      attendees: 520,
      price: 10,
      isFeatured: true,
      tags: ['sneakers', 'streetwear', 'collection']
    },
    {
      title: 'UrbanPulse x Beats',
      description: 'Un événement exclusif qui combine mode et musique. Défilés au rythme des meilleurs DJ de la scène électro.',
      date: new Date('2025-07-05T20:00:00'),
      location: 'Bordeaux, France',
      imageUrl: '/images/events/urbanpulse-beats.jpg',
      category: 'both',
      attendees: 350,
      price: 30,
      isFeatured: true,
      tags: ['exclusive', 'fashion', 'electronic']
    },
    {
      title: 'Street Art & Vibes',
      description: 'Une journée dédiée au street art avec performances live, ateliers et showcase musical en soirée.',
      date: new Date('2025-06-20T14:00:00'),
      location: 'Lille, France',
      imageUrl: '/images/events/street-art.jpg',
      category: 'both',
      attendees: 275,
      price: 0, // Gratuit
      isFeatured: false,
      tags: ['streetart', 'workshop', 'culture']
    },
    {
      title: 'Vinyl Market',
      description: 'Marché aux vinyles avec des centaines de disques rares et collectors. DJs sets toute la journée.',
      date: new Date('2025-08-22T11:00:00'),
      location: 'Nantes, France',
      imageUrl: '/images/events/vinyl-market.jpg',
      category: 'music',
      attendees: 410,
      price: 5,
      isFeatured: false,
      tags: ['vinyl', 'djset', 'collectors']
    }
  ];
  
  // Insertion des événements dans la base de données
  for (const event of events) {
    await prisma.Event.create({
      data: event
    });
  }
  
  console.log(`${events.length} événements créés avec succès !`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

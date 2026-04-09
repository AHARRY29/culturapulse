import { PrismaClient } from '@prisma/client';
import { hash } from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  await prisma.event.deleteMany({});
  await prisma.feedPost.deleteMany({});
  console.log('✓ Base de données nettoyée');

  // ── Événements (dates 2026-2027) ──────────────────────────────────────────
  const events = [
    {
      title: 'Urban Fashion Week — Paris',
      description: 'Découvrez les dernières tendances streetwear avec des créateurs émergents et établis du monde entier. Défilés, expositions et rencontres exclusives.',
      date: new Date('2026-06-15T18:00:00'),
      location: 'Paris, France',
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format',
      category: 'fashion',
      attendees: 245,
      price: 25,
      isFeatured: true,
      tags: JSON.stringify(['streetwear', 'fashion', 'creators']),
    },
    {
      title: 'Hip-Hop Underground Night',
      description: 'Une soirée dédiée à la culture hip-hop avec des artistes locaux et internationaux. Son, lumières et ambiance garantis.',
      date: new Date('2026-05-28T22:00:00'),
      location: 'Lyon, France',
      imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&auto=format',
      category: 'music',
      attendees: 187,
      price: 15,
      isFeatured: false,
      tags: JSON.stringify(['hiphop', 'underground', 'liveshow']),
    },
    {
      title: 'Sneakers Convention 2026',
      description: 'Le plus grand rassemblement de passionnés de sneakers en France. Achats, ventes, échanges et sessions de customisation.',
      date: new Date('2026-08-10T10:00:00'),
      location: 'Marseille, France',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format',
      category: 'fashion',
      attendees: 520,
      price: 10,
      isFeatured: true,
      tags: JSON.stringify(['sneakers', 'streetwear', 'collection']),
    },
    {
      title: 'Worldwide Cultural Heritage x Beats',
      description: 'Un événement exclusif qui combine mode et musique. Défilés au rythme des meilleurs DJs de la scène électro internationale.',
      date: new Date('2026-07-05T20:00:00'),
      location: 'Bordeaux, France',
      imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format',
      category: 'both',
      attendees: 350,
      price: 30,
      isFeatured: true,
      tags: JSON.stringify(['exclusive', 'fashion', 'electronic']),
    },
    {
      title: 'Street Art & Vibes',
      description: 'Une journée dédiée au street art avec performances live, ateliers créatifs et showcase musical en soirée. Entrée libre.',
      date: new Date('2026-06-20T14:00:00'),
      location: 'Lille, France',
      imageUrl: 'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=800&auto=format',
      category: 'both',
      attendees: 275,
      price: 0,
      isFeatured: false,
      tags: JSON.stringify(['streetart', 'workshop', 'culture']),
    },
    {
      title: 'Vinyl Market & DJ Sets',
      description: 'Marché aux vinyles avec des centaines de disques rares et collectors. DJs sets toute la journée dans une atmosphère unique.',
      date: new Date('2026-09-22T11:00:00'),
      location: 'Nantes, France',
      imageUrl: 'https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?w=800&auto=format',
      category: 'music',
      attendees: 410,
      price: 5,
      isFeatured: false,
      tags: JSON.stringify(['vinyl', 'djset', 'collectors']),
    },
    {
      title: 'Festival Afrobeats Paris',
      description: 'Trois jours de concerts, expositions et gastronomie afro. Les plus grands artistes du continent sur une scène unique.',
      date: new Date('2026-07-18T16:00:00'),
      location: 'Paris, France',
      imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&auto=format',
      category: 'music',
      attendees: 1200,
      price: 45,
      isFeatured: true,
      tags: JSON.stringify(['afrobeats', 'festival', 'africa', 'concert']),
    },
    {
      title: 'Exposition Batik & Wax Contemporain',
      description: 'Une plongée dans les textiles africains revisités par des créateurs de la nouvelle génération. Pièces en vente.',
      date: new Date('2026-10-05T10:00:00'),
      location: 'Paris, France',
      imageUrl: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&auto=format',
      category: 'fashion',
      attendees: 160,
      price: 12,
      isFeatured: false,
      tags: JSON.stringify(['batik', 'wax', 'africa', 'textiles']),
    },
  ];

  for (const event of events) {
    await prisma.event.create({ data: event });
  }
  console.log(`✓ ${events.length} événements créés`);

  // ── Utilisateurs de démo ──────────────────────────────────────────────────
  const demoPassword = await hash('Demo1234!', 12);
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@worldwide-cultural-heritage.com' },
    update: { hashedPassword: demoPassword },
    create: {
      email: 'demo@worldwide-cultural-heritage.com',
      name: 'Alex Demo',
      hashedPassword: demoPassword,
      image: 'https://ui-avatars.com/api/?name=Alex+Demo&background=6d28d9&color=fff&size=128',
      onboardingCompleted: true,
      bio: 'Passionné de musique et de mode urbaine 🎵👟',
      location: 'Paris, France',
      interests: JSON.stringify(['hip-hop', 'streetwear', 'sneakers', 'electro']),
      musicGenres: JSON.stringify(['hip-hop', 'electro', 'r&b']),
      fashionStyles: JSON.stringify(['streetwear', 'urban', 'casual']),
      followersCount: 142,
      followingCount: 87,
    },
  });

  const sofia = await prisma.user.upsert({
    where: { email: 'sofia@worldwide-cultural-heritage.com' },
    update: {},
    create: {
      email: 'sofia@worldwide-cultural-heritage.com',
      name: 'Sofia M.',
      image: 'https://ui-avatars.com/api/?name=Sofia+M&background=be185d&color=fff&size=128',
      onboardingCompleted: true,
      bio: 'Créatrice de contenu mode & culture 🌟',
      location: 'Lyon, France',
      followersCount: 2340,
      followingCount: 201,
    },
  });

  const marcus = await prisma.user.upsert({
    where: { email: 'marcus@worldwide-cultural-heritage.com' },
    update: {},
    create: {
      email: 'marcus@worldwide-cultural-heritage.com',
      name: 'Marcus B.',
      image: 'https://ui-avatars.com/api/?name=Marcus+B&background=059669&color=fff&size=128',
      onboardingCompleted: true,
      bio: 'DJ & producteur 🎧 | Bordeaux vibes',
      location: 'Bordeaux, France',
      followersCount: 891,
      followingCount: 334,
    },
  });

  console.log('✓ 3 utilisateurs de démo créés');

  // ── Posts du feed social ──────────────────────────────────────────────────
  const posts = [
    {
      authorId: sofia.id,
      content:
        '🔥 Ma playlist du moment pour les sessions streetwear — un mix parfait entre Kendrick, Tyler et Pharrell. Le son qui donne envie de sortir les pièces rares 👟✨\n\n#Streetwear #Playlist #Worldwide Cultural Heritage',
      type: 'Playlist',
      likesCount: 47,
      commentsCount: 8,
    },
    {
      authorId: marcus.id,
      content:
        'Je viens de terminer un nouveau set pour la soirée Worldwide Cultural Heritage x Beats à Bordeaux 🎛️ Afro house + hip-hop classique, venez nombreux le 5 juillet !\n\n#DJSet #Bordeaux #AfroHouse',
      type: 'UGC',
      likesCount: 89,
      commentsCount: 15,
    },
    {
      authorId: demoUser.id,
      content:
        "Look du jour 🧢 Nike Air Force 1 x veste oversized vintage + cargo pants. Le combo confort/style que j'adore pour les journées créatives.\n\n#OOTD #Streetwear #Vintage",
      type: 'Look',
      likesCount: 34,
      commentsCount: 5,
    },
    {
      authorId: sofia.id,
      content:
        "Retour sur l'Urban Fashion Week de Paris 🌟 Les créateurs émergents ont vraiment assuré cette année. Thread avec mes looks préférés ⬇️\n\n#FashionWeek #Paris #Streetwear",
      type: 'UGC',
      likesCount: 156,
      commentsCount: 23,
    },
    {
      authorId: marcus.id,
      content:
        '🎵 Nouvelle recommandation IA de Worldwide Cultural Heritage : "Afrobeats x Drill" — l\'algorithme m\'a tout compris. 10/10 pour la pertinence !\n\n#IA #Afrobeats #Music',
      type: 'Playlist',
      likesCount: 62,
      commentsCount: 11,
    },
    {
      authorId: demoUser.id,
      content:
        'Le Festival Afrobeats Paris 2026 s\'annonce 🔥 Billets pris, hôtel réservé. Qui d\'autre sera là-bas ? DM me !\n\n#FestivalAfrobeats #Paris2026 #Worldwide Cultural Heritage',
      type: 'UGC',
      likesCount: 28,
      commentsCount: 7,
    },
  ];

  for (const post of posts) {
    await prisma.feedPost.create({ data: post });
  }
  console.log(`✓ ${posts.length} posts du feed créés`);

  console.log('\n🎉 Base de données de démo prête !');
  console.log(`   → ${events.length} événements (2026-2027)`);
  console.log(`   → 3 utilisateurs de démo`);
  console.log(`   → ${posts.length} posts social`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

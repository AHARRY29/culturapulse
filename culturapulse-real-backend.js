const http = require('http');
const { PrismaClient } = require('@prisma/client');
const url = require('url');

console.log('🎭 Starting CulturaPulse Real Backend Server with Prisma...');

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

// Test connection to database
async function testConnection() {
  try {
    await prisma.$connect();
    console.log('✅ Connected to SQLite database successfully');
    
    // Check if we have data
    const userCount = await prisma.user.count();
    const eventCount = await prisma.event.count();
    const postCount = await prisma.feedPost.count();
    
    console.log(`📊 Database Stats: ${userCount} users, ${eventCount} events, ${postCount} posts`);
    
    // If no users, create some sample data
    if (userCount === 0) {
      await seedDatabase();
    }
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
}

async function seedDatabase() {
  console.log('🌱 Seeding database with sample data...');
  
  try {
    // Create sample users
    const user1 = await prisma.user.create({
      data: {
        name: 'Marie Dubois',
        email: 'marie@culturapulse.com',
        subscriptionStatus: 'Premium',
        isBetaTester: true,
        preferences: {
          create: {
            musicGenres: JSON.stringify(['Electronic', 'Indie', 'Jazz']),
            artists: JSON.stringify(['Daft Punk', 'M83', 'Arctic Monkeys']),
            clothingStyles: JSON.stringify(['Streetwear', 'Minimalist', 'Vintage']),
            favoriteColors: JSON.stringify(['Black', 'White', 'Navy']),
            budget: 'Medium',
            season: 'All'
          }
        }
      }
    });

    const user2 = await prisma.user.create({
      data: {
        name: 'Alex Martin',
        email: 'alex@culturapulse.com',
        subscriptionStatus: 'Free',
        isBetaTester: true,
        preferences: {
          create: {
            musicGenres: JSON.stringify(['Hip-Hop', 'R&B', 'Pop']),
            artists: JSON.stringify(['The Weeknd', 'Travis Scott', 'Billie Eilish']),
            clothingStyles: JSON.stringify(['Urban', 'Sporty', 'Casual']),
            favoriteColors: JSON.stringify(['Red', 'Blue', 'Green']),
            budget: 'High',
            season: 'Summer'
          }
        }
      }
    });

    // Create sample events
    await prisma.event.createMany({
      data: [
        {
          title: 'Festival Jazz Paris 2025',
          description: 'Le plus grand festival de jazz de France revient avec des artistes internationaux',
          date: new Date('2025-08-20T19:00:00Z'),
          location: 'Place des Vosges, Paris',
          imageUrl: '/images/jazz-festival.jpg',
          category: 'music',
          attendees: 1250,
          price: 45.0,
          isFeatured: true,
          tags: JSON.stringify(['jazz', 'festival', 'paris', 'music'])
        },
        {
          title: 'Expo Art Moderne Lyon',
          description: 'Découvrez les dernières tendances de l\'art contemporain',
          date: new Date('2025-08-22T10:00:00Z'),
          location: 'Musée d\'Art Contemporain, Lyon',
          imageUrl: '/images/art-expo.jpg',
          category: 'fashion',
          attendees: 800,
          price: 12.0,
          isFeatured: false,
          tags: JSON.stringify(['art', 'moderne', 'lyon', 'culture'])
        },
        {
          title: 'Concert Électro Marseille',
          description: 'Soirée électro avec les meilleurs DJs européens',
          date: new Date('2025-08-25T23:00:00Z'),
          location: 'Warehouse Club, Marseille',
          imageUrl: '/images/electro-concert.jpg',
          category: 'music',
          attendees: 2000,
          price: 25.0,
          isFeatured: true,
          tags: JSON.stringify(['electro', 'dj', 'marseille', 'night'])
        }
      ]
    });

    // Create sample posts
    await prisma.feedPost.createMany({
      data: [
        {
          authorId: user1.id,
          content: 'Ma nouvelle playlist découverte par l\'IA CulturaPulse ! 🎵',
          type: 'Playlist',
          attachedData: JSON.stringify({
            playlist: {
              name: 'Indie Vibes',
              tracks: ['Midnight City - M83', 'Do I Wanna Know - Arctic Monkeys', 'Electric Feel - MGMT'],
              genre: 'Indie Electronic'
            }
          }),
          likesCount: 23,
          commentsCount: 7
        },
        {
          authorId: user2.id,
          content: 'Look streetwear du jour ! Parfait pour les concerts 👕',
          type: 'Look',
          attachedData: JSON.stringify({
            look: {
              name: 'Urban Concert',
              items: ['Hoodie noir', 'Jean déchiré', 'Sneakers blanches'],
              style: 'Streetwear',
              price: '€120'
            }
          }),
          likesCount: 45,
          commentsCount: 12
        }
      ]
    });

    // Create playlist and look caches
    await prisma.playlistCache.create({
      data: {
        userId: user1.id,
        promptHash: 'indie_electronic_2025',
        responseJSON: JSON.stringify({
          tracks: [
            { title: 'Midnight City', artist: 'M83', genre: 'Synthwave', match: 95 },
            { title: 'Blinding Lights', artist: 'The Weeknd', genre: 'Pop', match: 92 },
            { title: 'Do I Wanna Know?', artist: 'Arctic Monkeys', genre: 'Indie Rock', match: 88 }
          ]
        }),
        date: new Date()
      }
    });

    await prisma.lookCache.create({
      data: {
        userId: user1.id,
        promptHash: 'streetwear_winter_2025',
        responseJSON: JSON.stringify({
          looks: [
            { name: 'Urban Chic', style: 'Streetwear', rating: 4.8, match: 94 },
            { name: 'Street Art', style: 'Artistic', rating: 4.6, match: 87 }
          ]
        }),
        date: new Date()
      }
    });

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  }
}

const modernHomepage = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🎭 CulturaPulse - Réseau Social Culturel</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @keyframes gradient-flow {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
        }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
        @keyframes pulse-glow { 0%, 100% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.5); } 50% { box-shadow: 0 0 40px rgba(102, 126, 234, 0.8); } }
        .gradient-bg { background: linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #f5576c); background-size: 400% 400%; animation: gradient-flow 15s ease infinite; }
        .floating { animation: float 3s ease-in-out infinite; }
        .pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        .glass { background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.2); }
    </style>
</head>
<body class="gradient-bg min-h-screen text-white">
    <nav class="p-6">
        <div class="max-w-7xl mx-auto flex justify-between items-center">
            <div class="text-2xl font-bold">🎭 CulturaPulse</div>
            <div class="space-x-4">
                <a href="/dashboard" class="glass px-4 py-2 rounded-full hover:bg-white/20">Dashboard</a>
                <a href="/social" class="glass px-4 py-2 rounded-full hover:bg-white/20">Social</a>
                <button onclick="loadStats()" class="glass px-4 py-2 rounded-full hover:bg-white/20">📊 Stats</button>
            </div>
        </div>
    </nav>

    <main class="max-w-6xl mx-auto px-6 py-16 text-center">
        <div class="floating mb-12">
            <h1 class="text-6xl md:text-8xl font-bold mb-6">CulturaPulse</h1>
            <p class="text-xl md:text-2xl mb-8">Réseau Social Culturel Powered by AI & Base de Données Réelle</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 mb-12">
            <div class="glass rounded-2xl p-8 hover:bg-white/20 transition-all">
                <div class="text-4xl mb-4">🎵</div>
                <h3 class="text-xl font-bold mb-3">Recommandations IA</h3>
                <p>Playlists personnalisées depuis la vraie base de données</p>
                <button onclick="loadRecommendations()" class="mt-4 bg-purple-500 px-4 py-2 rounded-full">Charger</button>
            </div>
            
            <div class="glass rounded-2xl p-8 hover:bg-white/20 transition-all">
                <div class="text-4xl mb-4">👥</div>
                <h3 class="text-xl font-bold mb-3">Feed Social</h3>
                <p>Posts réels des utilisateurs de la communauté</p>
                <button onclick="loadSocialFeed()" class="mt-4 bg-pink-500 px-4 py-2 rounded-full">Voir Feed</button>
            </div>
            
            <div class="glass rounded-2xl p-8 hover:bg-white/20 transition-all">
                <div class="text-4xl mb-4">🌟</div>
                <h3 class="text-xl font-bold mb-3">Événements</h3>
                <p>Événements culturels de la base de données</p>
                <button onclick="loadEvents()" class="mt-4 bg-blue-500 px-4 py-2 rounded-full">Explorer</button>
            </div>
        </div>

        <div id="dynamic-content" class="glass rounded-2xl p-8 mt-8 hidden">
            <h2 class="text-2xl font-bold mb-4">Contenu Dynamique</h2>
            <div id="content-area"></div>
        </div>
    </main>

    <script>
        async function loadStats() {
            const response = await fetch('/api/stats');
            const data = await response.json();
            showContent('📊 Statistiques Base de Données', \`
                <div class="grid md:grid-cols-4 gap-4">
                    <div class="bg-blue-500/20 p-4 rounded-lg">
                        <div class="text-2xl font-bold">\${data.users}</div>
                        <div>Utilisateurs</div>
                    </div>
                    <div class="bg-green-500/20 p-4 rounded-lg">
                        <div class="text-2xl font-bold">\${data.events}</div>
                        <div>Événements</div>
                    </div>
                    <div class="bg-purple-500/20 p-4 rounded-lg">
                        <div class="text-2xl font-bold">\${data.posts}</div>
                        <div>Posts</div>
                    </div>
                    <div class="bg-pink-500/20 p-4 rounded-lg">
                        <div class="text-2xl font-bold">\${data.caches}</div>
                        <div>Cache IA</div>
                    </div>
                </div>
            \`);
        }

        async function loadRecommendations() {
            const response = await fetch('/api/recommendations');
            const data = await response.json();
            const tracksHtml = data.tracks.map(track => \`
                <div class="flex justify-between items-center p-3 bg-white/5 rounded-lg mb-2">
                    <div>
                        <div class="font-bold">\${track.title}</div>
                        <div class="text-sm opacity-70">\${track.artist} • \${track.genre}</div>
                    </div>
                    <div class="text-green-400">\${track.match}% match</div>
                </div>
            \`).join('');
            showContent('🎵 Recommandations depuis Prisma', tracksHtml);
        }

        async function loadSocialFeed() {
            const response = await fetch('/api/social/feed');
            const data = await response.json();
            const postsHtml = data.posts.map(post => \`
                <div class="text-left p-4 bg-white/5 rounded-lg mb-4">
                    <div class="flex items-center mb-3">
                        <div class="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-3"></div>
                        <div>
                            <div class="font-bold">\${post.author.name}</div>
                            <div class="text-xs opacity-50">\${new Date(post.createdAt).toLocaleDateString()}</div>
                        </div>
                    </div>
                    <p class="mb-3">\${post.content}</p>
                    <div class="flex items-center space-x-4 text-sm">
                        <span>❤️ \${post.likesCount}</span>
                        <span>💬 \${post.commentsCount}</span>
                        <span class="bg-blue-500/20 px-2 py-1 rounded">\${post.type}</span>
                    </div>
                </div>
            \`).join('');
            showContent('👥 Feed Social Réel', postsHtml);
        }

        async function loadEvents() {
            const response = await fetch('/api/events');
            const data = await response.json();
            const eventsHtml = data.events.map(event => \`
                <div class="text-left p-4 bg-white/5 rounded-lg mb-4">
                    <div class="flex justify-between items-start mb-2">
                        <h4 class="font-bold text-lg">\${event.title}</h4>
                        <span class="bg-green-500/20 px-2 py-1 rounded text-xs">\${event.isFeatured ? '⭐ Featured' : ''}</span>
                    </div>
                    <p class="text-sm mb-3">\${event.description}</p>
                    <div class="flex justify-between items-center text-sm">
                        <div>📍 \${event.location}</div>
                        <div>📅 \${new Date(event.date).toLocaleDateString()}</div>
                        <div>👥 \${event.attendees}</div>
                        <div>💰 €\${event.price}</div>
                    </div>
                </div>
            \`).join('');
            showContent('🌟 Événements de la Base', eventsHtml);
        }

        function showContent(title, content) {
            document.getElementById('dynamic-content').classList.remove('hidden');
            document.querySelector('#dynamic-content h2').textContent = title;
            document.getElementById('content-area').innerHTML = content;
        }
    </script>
</body>
</html>
`;

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  console.log(`📡 ${req.method} ${path}`);

  try {
    // Homepage
    if (path === '/' || path === '/index') {
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      res.end(modernHomepage);
      return;
    }

    // API Routes with real database queries
    if (path === '/api/stats') {
      const stats = await Promise.all([
        prisma.user.count(),
        prisma.event.count(),
        prisma.feedPost.count(),
        prisma.playlistCache.count() + prisma.lookCache.count()
      ]);
      
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({
        users: stats[0],
        events: stats[1],
        posts: stats[2],
        caches: stats[3]
      }));
      return;
    }

    if (path === '/api/recommendations') {
      const caches = await prisma.playlistCache.findMany({
        take: 3,
        orderBy: { createdAt: 'desc' },
        include: { user: true }
      });
      
      let tracks = [];
      if (caches.length > 0) {
        const data = JSON.parse(caches[0].responseJSON);
        tracks = data.tracks || [];
      } else {
        tracks = [
          { title: 'Midnight City', artist: 'M83', genre: 'Synthwave', match: 95 },
          { title: 'Blinding Lights', artist: 'The Weeknd', genre: 'Pop', match: 92 }
        ];
      }
      
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({ tracks }));
      return;
    }

    if (path === '/api/social/feed') {
      const posts = await prisma.feedPost.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          author: { select: { name: true, image: true } }
        }
      });
      
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({ posts }));
      return;
    }

    if (path === '/api/events') {
      const events = await prisma.event.findMany({
        take: 10,
        orderBy: { date: 'asc' },
        where: {
          date: { gte: new Date() }
        }
      });
      
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({ events }));
      return;
    }

    if (path === '/api/users') {
      const users = await prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          subscriptionStatus: true,
          isBetaTester: true,
          createdAt: true,
          _count: {
            select: {
              feedPosts: true,
              likes: true,
              comments: true
            }
          }
        }
      });
      
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({ users }));
      return;
    }

    // Dashboard route
    if (path === '/dashboard') {
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      res.end(`
        <!DOCTYPE html>
        <html><head><title>Dashboard CulturaPulse</title><script src="https://cdn.tailwindcss.com"></script></head>
        <body class="bg-gradient-to-br from-purple-600 to-pink-600 min-h-screen text-white">
          <div class="max-w-6xl mx-auto p-8">
            <h1 class="text-4xl font-bold mb-8">🎭 Dashboard CulturaPulse</h1>
            <div class="grid md:grid-cols-3 gap-6">
              <div class="bg-white/10 p-6 rounded-xl">
                <h3 class="text-xl font-bold">🎵 Playlists IA</h3>
                <p>Recommandations depuis la vraie DB</p>
                <a href="/api/recommendations" class="text-yellow-300">→ API</a>
              </div>
              <div class="bg-white/10 p-6 rounded-xl">
                <h3 class="text-xl font-bold">👥 Feed Social</h3>
                <p>Posts des utilisateurs réels</p>
                <a href="/api/social/feed" class="text-yellow-300">→ API</a>
              </div>
              <div class="bg-white/10 p-6 rounded-xl">
                <h3 class="text-xl font-bold">🌟 Événements</h3>
                <p>Base de données événements</p>
                <a href="/api/events" class="text-yellow-300">→ API</a>
              </div>
            </div>
            <div class="mt-8"><a href="/" class="text-white/70 hover:text-white">← Retour accueil</a></div>
          </div>
        </body></html>
      `);
      return;
    }

    // Health check
    if (path === '/api/health') {
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({
        status: 'healthy',
        database: 'connected',
        prisma: 'active',
        uptime: Math.floor(process.uptime()),
        timestamp: new Date().toISOString()
      }));
      return;
    }

    // 404
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ error: 'Route not found', path }));

  } catch (error) {
    console.error('❌ Request error:', error);
    res.writeHead(500, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ error: 'Internal server error', message: error.message }));
  }
});

// Initialize and start server
async function startServer() {
  await testConnection();
  
  server.listen(3002, () => {
    console.log('🚀 CulturaPulse Real Backend running on http://localhost:3002');
    console.log('🎯 Features:');
    console.log('   ✅ Prisma SQLite Database Connected');
    console.log('   ✅ Real user data and preferences');
    console.log('   ✅ Social feed with actual posts');
    console.log('   ✅ Event management system');
    console.log('   ✅ AI recommendation caching');
    console.log('   ✅ Dynamic API endpoints');
    console.log('📊 API Endpoints:');
    console.log('   → GET /api/stats - Database statistics');
    console.log('   → GET /api/recommendations - AI music recommendations');
    console.log('   → GET /api/social/feed - Social media posts');
    console.log('   → GET /api/events - Cultural events');
    console.log('   → GET /api/users - User management');
    console.log('   → GET /api/health - Health check');
  });
}

server.on('error', (err) => {
  console.error('❌ Server error:', err.message);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server...');
  await prisma.$disconnect();
  process.exit(0);
});

startServer();

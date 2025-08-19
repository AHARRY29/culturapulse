const http = require('http');

console.log('🎭 Starting CulturaPulse Working Backend...');

// Mock data to simulate database
const mockData = {
  users: [
    {
      id: 1,
      name: 'Marie Dubois',
      email: 'marie@culturapulse.com',
      subscriptionStatus: 'Premium',
      isBetaTester: true,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      name: 'Alex Martin', 
      email: 'alex@culturapulse.com',
      subscriptionStatus: 'Free',
      isBetaTester: true,
      createdAt: new Date().toISOString()
    }
  ],
  events: [
    {
      id: 1,
      title: 'Festival Jazz Paris 2025',
      description: 'Le plus grand festival de jazz de France revient avec des artistes internationaux',
      date: '2025-08-20T19:00:00Z',
      location: 'Place des Vosges, Paris',
      category: 'music',
      attendees: 1250,
      price: 45.0,
      isFeatured: true
    },
    {
      id: 2,
      title: 'Expo Art Moderne Lyon',
      description: 'Découvrez les dernières tendances de l\'art contemporain',
      date: '2025-08-22T10:00:00Z',
      location: 'Musée d\'Art Contemporain, Lyon',
      category: 'fashion',
      attendees: 800,
      price: 12.0,
      isFeatured: false
    },
    {
      id: 3,
      title: 'Concert Électro Marseille',
      description: 'Soirée électro avec les meilleurs DJs européens',
      date: '2025-08-25T23:00:00Z',
      location: 'Warehouse Club, Marseille',
      category: 'music',
      attendees: 2000,
      price: 25.0,
      isFeatured: true
    }
  ],
  posts: [
    {
      id: 1,
      author: { name: 'Marie Dubois' },
      content: 'Ma nouvelle playlist découverte par l\'IA CulturaPulse ! 🎵',
      type: 'Playlist',
      likesCount: 23,
      commentsCount: 7,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      author: { name: 'Alex Martin' },
      content: 'Look streetwear du jour ! Parfait pour les concerts 👕',
      type: 'Look',
      likesCount: 45,
      commentsCount: 12,
      createdAt: new Date().toISOString()
    }
  ],
  recommendations: {
    tracks: [
      { title: 'Midnight City', artist: 'M83', genre: 'Synthwave', match: 95 },
      { title: 'Blinding Lights', artist: 'The Weeknd', genre: 'Pop', match: 92 },
      { title: 'Do I Wanna Know?', artist: 'Arctic Monkeys', genre: 'Indie Rock', match: 88 },
      { title: 'Electric Feel', artist: 'MGMT', genre: 'Indie Electronic', match: 85 }
    ]
  }
};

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
            <p class="text-xl md:text-2xl mb-8">Réseau Social Culturel - Serveur Backend Fonctionnel</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 mb-12">
            <div class="glass rounded-2xl p-8 hover:bg-white/20 transition-all">
                <div class="text-4xl mb-4">🎵</div>
                <h3 class="text-xl font-bold mb-3">Recommandations IA</h3>
                <p>Playlists personnalisées avec données simulées</p>
                <button onclick="loadRecommendations()" class="mt-4 bg-purple-500 px-4 py-2 rounded-full hover:bg-purple-600 transition-colors">Charger</button>
            </div>
            
            <div class="glass rounded-2xl p-8 hover:bg-white/20 transition-all">
                <div class="text-4xl mb-4">👥</div>
                <h3 class="text-xl font-bold mb-3">Feed Social</h3>
                <p>Posts des utilisateurs de la communauté</p>
                <button onclick="loadSocialFeed()" class="mt-4 bg-pink-500 px-4 py-2 rounded-full hover:bg-pink-600 transition-colors">Voir Feed</button>
            </div>
            
            <div class="glass rounded-2xl p-8 hover:bg-white/20 transition-all">
                <div class="text-4xl mb-4">🌟</div>
                <h3 class="text-xl font-bold mb-3">Événements</h3>
                <p>Événements culturels disponibles</p>
                <button onclick="loadEvents()" class="mt-4 bg-blue-500 px-4 py-2 rounded-full hover:bg-blue-600 transition-colors">Explorer</button>
            </div>
        </div>

        <div id="dynamic-content" class="glass rounded-2xl p-8 mt-8 hidden">
            <h2 class="text-2xl font-bold mb-4">Contenu Dynamique</h2>
            <div id="content-area"></div>
        </div>
        
        <div class="glass rounded-2xl p-6 mt-8">
            <h3 class="text-xl font-bold mb-4">⚡ Status Backend</h3>
            <div class="grid md:grid-cols-4 gap-4">
                <div class="bg-green-500/20 p-4 rounded-lg">
                    <div class="font-bold">✅ Serveur</div>
                    <div class="text-sm">Port 3003</div>
                </div>
                <div class="bg-blue-500/20 p-4 rounded-lg">
                    <div class="font-bold">📊 API</div>
                    <div class="text-sm">6 endpoints</div>
                </div>
                <div class="bg-purple-500/20 p-4 rounded-lg">
                    <div class="font-bold">🗄️ Données</div>
                    <div class="text-sm">Simulées</div>
                </div>
                <div class="bg-pink-500/20 p-4 rounded-lg">
                    <div class="font-bold">🚀 Prêt</div>
                    <div class="text-sm">Intégration</div>
                </div>
            </div>
        </div>
    </main>

    <script>
        async function loadStats() {
            const response = await fetch('/api/stats');
            const data = await response.json();
            showContent('📊 Statistiques Backend', \`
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
                        <div class="text-2xl font-bold">\${data.recommendations}</div>
                        <div>Recommandations</div>
                    </div>
                </div>
                <div class="mt-6 text-center text-green-400">
                    ✅ Backend fonctionnel avec données simulées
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
            showContent('🎵 Recommandations IA Simulées', tracksHtml);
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
            showContent('👥 Feed Social Simulé', postsHtml);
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
            showContent('🌟 Événements Simulés', eventsHtml);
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

const server = http.createServer((req, res) => {
  const url = req.url;
  
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  console.log(`📡 ${req.method} ${url}`);

  try {
    // Homepage
    if (url === '/' || url === '/index') {
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      res.end(modernHomepage);
      return;
    }

    // API Stats
    if (url === '/api/stats') {
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({
        users: mockData.users.length,
        events: mockData.events.length,
        posts: mockData.posts.length,
        recommendations: mockData.recommendations.tracks.length
      }));
      return;
    }

    // API Recommendations
    if (url === '/api/recommendations') {
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify(mockData.recommendations));
      return;
    }

    // API Social Feed
    if (url === '/api/social/feed') {
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({ posts: mockData.posts }));
      return;
    }

    // API Events
    if (url === '/api/events') {
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({ events: mockData.events }));
      return;
    }

    // API Users
    if (url === '/api/users') {
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({ users: mockData.users }));
      return;
    }

    // Dashboard
    if (url === '/dashboard') {
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      res.end(`
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <title>🎭 Dashboard CulturaPulse</title>
            <script src="https://cdn.tailwindcss.com"></script>
        </head>
        <body class="bg-gradient-to-br from-purple-600 via-blue-600 to-pink-600 min-h-screen text-white">
            <div class="max-w-6xl mx-auto p-8">
                <div class="flex justify-between items-center mb-8">
                    <h1 class="text-4xl font-bold">🎭 Dashboard CulturaPulse</h1>
                    <a href="/" class="bg-white/10 px-4 py-2 rounded-full hover:bg-white/20">← Accueil</a>
                </div>
                
                <div class="grid md:grid-cols-3 gap-6 mb-8">
                    <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
                        <h3 class="text-xl font-bold mb-3">🎵 Playlists IA</h3>
                        <p class="mb-4">Recommandations musicales personnalisées</p>
                        <div class="text-2xl font-bold text-purple-300">${mockData.recommendations.tracks.length} tracks</div>
                        <a href="/api/recommendations" class="text-yellow-300 text-sm">→ API Endpoint</a>
                    </div>
                    
                    <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
                        <h3 class="text-xl font-bold mb-3">👥 Feed Social</h3>
                        <p class="mb-4">Posts des utilisateurs actifs</p>
                        <div class="text-2xl font-bold text-pink-300">${mockData.posts.length} posts</div>
                        <a href="/api/social/feed" class="text-yellow-300 text-sm">→ API Endpoint</a>
                    </div>
                    
                    <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
                        <h3 class="text-xl font-bold mb-3">🌟 Événements</h3>
                        <p class="mb-4">Événements culturels à venir</p>
                        <div class="text-2xl font-bold text-blue-300">${mockData.events.length} events</div>
                        <a href="/api/events" class="text-yellow-300 text-sm">→ API Endpoint</a>
                    </div>
                </div>
                
                <div class="bg-white/5 backdrop-blur-lg rounded-2xl p-6">
                    <h3 class="text-xl font-bold mb-4">📊 Statistiques Rapides</h3>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div>
                            <h4 class="font-bold mb-2">👤 Utilisateurs</h4>
                            ${mockData.users.map(user => `
                                <div class="text-sm p-2 bg-white/5 rounded mb-2">
                                    <div class="font-semibold">${user.name}</div>
                                    <div class="opacity-70">${user.subscriptionStatus} • Beta: ${user.isBetaTester ? '✅' : '❌'}</div>
                                </div>
                            `).join('')}
                        </div>
                        <div>
                            <h4 class="font-bold mb-2">🎯 Endpoints API</h4>
                            <div class="space-y-1 text-sm">
                                <div>✅ <code>/api/stats</code></div>
                                <div>✅ <code>/api/recommendations</code></div>
                                <div>✅ <code>/api/social/feed</code></div>
                                <div>✅ <code>/api/events</code></div>
                                <div>✅ <code>/api/users</code></div>
                                <div>✅ <code>/api/health</code></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </body>
        </html>
      `);
      return;
    }

    // Health check
    if (url === '/api/health') {
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({
        status: 'healthy',
        backend: 'working',
        data: 'simulated',
        uptime: Math.floor(process.uptime()),
        timestamp: new Date().toISOString()
      }));
      return;
    }

    // 404
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ error: 'Route not found', path: url }));

  } catch (error) {
    console.error('❌ Request error:', error);
    res.writeHead(500, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ error: 'Internal server error', message: error.message }));
  }
});

server.listen(3003, () => {
  console.log('🚀 CulturaPulse Working Backend running on http://localhost:3003');
  console.log('🎯 Features:');
  console.log('   ✅ Modern UI with glassmorphism and animations');
  console.log('   ✅ Simulated data for development');
  console.log('   ✅ Interactive dashboard with real-time stats');
  console.log('   ✅ Complete API endpoints structure');
  console.log('   ✅ Ready for database integration');
  console.log('📊 API Endpoints:');
  console.log('   → GET /api/stats - Backend statistics');
  console.log('   → GET /api/recommendations - AI music recommendations');
  console.log('   → GET /api/social/feed - Social media posts');
  console.log('   → GET /api/events - Cultural events');
  console.log('   → GET /api/users - User management');
  console.log('   → GET /api/health - Health check');
  console.log('💡 Next: Integrate real Prisma database');
});

server.on('error', (err) => {
  console.error('❌ Server error:', err.message);
});

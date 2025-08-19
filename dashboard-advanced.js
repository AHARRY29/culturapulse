const http = require('http');

console.log('🎭 Starting CulturaPulse Advanced Dashboard Server...');

const advancedDashboard = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - CulturaPulse</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
    <style>
        @keyframes gradient-shift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 5px rgba(102, 126, 234, 0.5); }
            50% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.8); }
        }
        
        .gradient-bg {
            background: linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #f5576c);
            background-size: 400% 400%;
            animation: gradient-shift 15s ease infinite;
        }
        
        .floating { animation: float 3s ease-in-out infinite; }
        .pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        
        .glass-card {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .hover-lift:hover {
            transform: translateY(-5px) scale(1.02);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
    </style>
</head>
<body class="gradient-bg min-h-screen text-white">
    <!-- Header Navigation -->
    <header class="p-6">
        <div class="max-w-7xl mx-auto flex justify-between items-center">
            <div class="flex items-center space-x-4">
                <div class="text-3xl">🎭</div>
                <h1 class="text-2xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                    CulturaPulse Dashboard
                </h1>
            </div>
            <div class="flex items-center space-x-4">
                <div class="glass-card px-4 py-2 rounded-full text-sm">
                    <span class="opacity-70">Bienvenue,</span> <span class="font-bold">User</span>
                </div>
                <a href="/" class="glass-card px-4 py-2 rounded-full hover:bg-white/20 transition-all">
                    ← Accueil
                </a>
            </div>
        </div>
    </header>

    <main class="max-w-7xl mx-auto px-6 pb-12">
        <!-- Stats Overview -->
        <section class="grid md:grid-cols-4 gap-6 mb-12">
            <div class="glass-card rounded-2xl p-6 hover-lift transition-all duration-300">
                <div class="flex items-center justify-between mb-4">
                    <div class="text-2xl">🎵</div>
                    <div class="text-emerald-300 text-sm font-bold">+12%</div>
                </div>
                <h3 class="text-lg font-bold mb-2">Playlists Découvertes</h3>
                <p class="text-3xl font-bold">47</p>
                <p class="text-sm opacity-70 mt-2">Cette semaine</p>
            </div>
            
            <div class="glass-card rounded-2xl p-6 hover-lift transition-all duration-300">
                <div class="flex items-center justify-between mb-4">
                    <div class="text-2xl">👕</div>
                    <div class="text-blue-300 text-sm font-bold">+8%</div>
                </div>
                <h3 class="text-lg font-bold mb-2">Looks Stylés</h3>
                <p class="text-3xl font-bold">23</p>
                <p class="text-sm opacity-70 mt-2">Sauvegardés</p>
            </div>
            
            <div class="glass-card rounded-2xl p-6 hover-lift transition-all duration-300">
                <div class="flex items-center justify-between mb-4">
                    <div class="text-2xl">🌟</div>
                    <div class="text-purple-300 text-sm font-bold">+15%</div>
                </div>
                <h3 class="text-lg font-bold mb-2">Événements</h3>
                <p class="text-3xl font-bold">12</p>
                <p class="text-sm opacity-70 mt-2">À venir</p>
            </div>
            
            <div class="glass-card rounded-2xl p-6 hover-lift transition-all duration-300">
                <div class="flex items-center justify-between mb-4">
                    <div class="text-2xl">⭐</div>
                    <div class="text-yellow-300 text-sm font-bold">Level UP!</div>
                </div>
                <h3 class="text-lg font-bold mb-2">Score Culture</h3>
                <p class="text-3xl font-bold">890</p>
                <p class="text-sm opacity-70 mt-2">Points XP</p>
            </div>
        </section>

        <!-- Main Content Grid -->
        <div class="grid lg:grid-cols-3 gap-8">
            <!-- Left Column -->
            <div class="lg:col-span-2 space-y-8">
                <!-- Recommandations Musicales -->
                <section class="glass-card rounded-2xl p-8">
                    <div class="flex items-center justify-between mb-6">
                        <h2 class="text-2xl font-bold flex items-center">
                            <span class="mr-3">🎵</span> Playlist du Jour
                        </h2>
                        <button class="pulse-glow bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-full text-sm font-bold hover:from-purple-600 hover:to-pink-600 transition-all">
                            Générer Nouvelle
                        </button>
                    </div>
                    
                    <div class="space-y-4">
                        <div class="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all cursor-pointer">
                            <div class="w-12 h-12 bg-gradient-to-br from-pink-400 to-red-500 rounded-lg flex items-center justify-center text-lg">🎶</div>
                            <div class="flex-1">
                                <h4 class="font-bold">Midnight City</h4>
                                <p class="text-sm opacity-70">M83 • Synthwave</p>
                            </div>
                            <div class="text-emerald-400 text-sm">95% match</div>
                        </div>
                        
                        <div class="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all cursor-pointer">
                            <div class="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-lg">🎵</div>
                            <div class="flex-1">
                                <h4 class="font-bold">Blinding Lights</h4>
                                <p class="text-sm opacity-70">The Weeknd • Pop</p>
                            </div>
                            <div class="text-emerald-400 text-sm">92% match</div>
                        </div>
                        
                        <div class="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all cursor-pointer">
                            <div class="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center text-lg">🎸</div>
                            <div class="flex-1">
                                <h4 class="font-bold">Do I Wanna Know?</h4>
                                <p class="text-sm opacity-70">Arctic Monkeys • Indie Rock</p>
                            </div>
                            <div class="text-emerald-400 text-sm">88% match</div>
                        </div>
                    </div>
                </section>

                <!-- Looks Streetwear -->
                <section class="glass-card rounded-2xl p-8">
                    <div class="flex items-center justify-between mb-6">
                        <h2 class="text-2xl font-bold flex items-center">
                            <span class="mr-3">👕</span> Looks du Jour
                        </h2>
                        <button class="bg-white/10 px-4 py-2 rounded-full text-sm hover:bg-white/20 transition-all">
                            Voir Tous
                        </button>
                    </div>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="group cursor-pointer">
                            <div class="w-full h-48 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl mb-4 flex items-center justify-center text-4xl group-hover:scale-105 transition-transform">
                                👔
                            </div>
                            <h4 class="font-bold mb-2">Urban Chic</h4>
                            <p class="text-sm opacity-70">Style décontracté-élégant pour les sorties en ville</p>
                            <div class="flex items-center justify-between mt-3">
                                <span class="text-yellow-400 text-sm">⭐ 4.8/5</span>
                                <span class="text-emerald-400 text-sm">94% match</span>
                            </div>
                        </div>
                        
                        <div class="group cursor-pointer">
                            <div class="w-full h-48 bg-gradient-to-br from-purple-400 to-blue-500 rounded-xl mb-4 flex items-center justify-center text-4xl group-hover:scale-105 transition-transform">
                                🧥
                            </div>
                            <h4 class="font-bold mb-2">Street Art</h4>
                            <p class="text-sm opacity-70">Look artistique avec touches de couleur</p>
                            <div class="flex items-center justify-between mt-3">
                                <span class="text-yellow-400 text-sm">⭐ 4.6/5</span>
                                <span class="text-emerald-400 text-sm">87% match</span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <!-- Right Column -->
            <div class="space-y-8">
                <!-- Événements Culturels -->
                <section class="glass-card rounded-2xl p-8">
                    <h2 class="text-2xl font-bold mb-6 flex items-center">
                        <span class="mr-3">🌟</span> Événements Près de Vous
                    </h2>
                    
                    <div class="space-y-4">
                        <div class="p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-500/30">
                            <div class="text-xs text-blue-300 mb-1">20 AUG</div>
                            <h4 class="font-bold mb-2">Festival Jazz Paris</h4>
                            <p class="text-sm opacity-70 mb-3">Place des Vosges • 19h00</p>
                            <button class="w-full bg-blue-500/30 py-2 rounded-lg text-sm font-bold hover:bg-blue-500/50 transition-all">
                                S'inscrire
                            </button>
                        </div>
                        
                        <div class="p-4 bg-gradient-to-r from-pink-500/20 to-red-500/20 rounded-xl border border-pink-500/30">
                            <div class="text-xs text-pink-300 mb-1">22 AUG</div>
                            <h4 class="font-bold mb-2">Expo Art Moderne</h4>
                            <p class="text-sm opacity-70 mb-3">Musée d'Art • Toute la journée</p>
                            <button class="w-full bg-pink-500/30 py-2 rounded-lg text-sm font-bold hover:bg-pink-500/50 transition-all">
                                Réserver
                            </button>
                        </div>
                        
                        <div class="p-4 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-xl border border-green-500/30">
                            <div class="text-xs text-green-300 mb-1">25 AUG</div>
                            <h4 class="font-bold mb-2">Concert Électro</h4>
                            <p class="text-sm opacity-70 mb-3">Warehouse Club • 23h00</p>
                            <button class="w-full bg-green-500/30 py-2 rounded-lg text-sm font-bold hover:bg-green-500/50 transition-all">
                                Billets
                            </button>
                        </div>
                    </div>
                </section>

                <!-- Activité Sociale -->
                <section class="glass-card rounded-2xl p-8">
                    <h2 class="text-2xl font-bold mb-6 flex items-center">
                        <span class="mr-3">👥</span> Activité Sociale
                    </h2>
                    
                    <div class="space-y-4">
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 bg-gradient-to-br from-pink-400 to-red-500 rounded-full flex items-center justify-center text-sm">👤</div>
                            <div class="flex-1">
                                <p class="text-sm"><strong>Marie</strong> a aimé votre playlist</p>
                                <p class="text-xs opacity-50">Il y a 2h</p>
                            </div>
                        </div>
                        
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-sm">👤</div>
                            <div class="flex-1">
                                <p class="text-sm"><strong>Alex</strong> a commenté votre look</p>
                                <p class="text-xs opacity-50">Il y a 4h</p>
                            </div>
                        </div>
                        
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-sm">👤</div>
                            <div class="flex-1">
                                <p class="text-sm"><strong>Sophie</strong> vous suit maintenant</p>
                                <p class="text-xs opacity-50">Il y a 6h</p>
                            </div>
                        </div>
                    </div>
                    
                    <button class="w-full mt-4 bg-white/10 py-3 rounded-xl font-bold hover:bg-white/20 transition-all">
                        Voir Toute l'Activité
                    </button>
                </section>

                <!-- Quick Actions -->
                <section class="glass-card rounded-2xl p-8">
                    <h2 class="text-2xl font-bold mb-6 flex items-center">
                        <span class="mr-3">⚡</span> Actions Rapides
                    </h2>
                    
                    <div class="space-y-3">
                        <button class="w-full bg-gradient-to-r from-purple-500 to-pink-500 py-3 rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all">
                            🎵 Nouvelle Playlist
                        </button>
                        
                        <button class="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-3 rounded-xl font-bold hover:from-blue-600 hover:to-purple-600 transition-all">
                            👕 Styliser Look
                        </button>
                        
                        <button class="w-full bg-gradient-to-r from-green-500 to-blue-500 py-3 rounded-xl font-bold hover:from-green-600 hover:to-blue-600 transition-all">
                            📅 Planifier Sortie
                        </button>
                        
                        <button class="w-full bg-white/10 py-3 rounded-xl font-bold hover:bg-white/20 transition-all">
                            ⚙️ Préférences IA
                        </button>
                    </div>
                </section>
            </div>
        </div>
    </main>
    
    <!-- Floating Action Button -->
    <div class="fixed bottom-8 right-8">
        <button class="floating w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl shadow-lg hover:shadow-2xl transition-all">
            💬
        </button>
    </div>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  console.log(`📡 ${req.method} ${req.url}`);
  
  if (req.url === '/' || req.url === '/dashboard') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(advancedDashboard);
  }
  else if (req.url === '/api/ping') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ping: 'pong', server: 'CulturaPulse Advanced', time: Date.now()}));
  }
  else if (req.url === '/api/dashboard/data') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      stats: {
        playlists: 47,
        looks: 23,
        events: 12,
        score: 890
      },
      recommendations: {
        music: [
          {id: 1, title: "Midnight City", artist: "M83", genre: "Synthwave", match: 95},
          {id: 2, title: "Blinding Lights", artist: "The Weeknd", genre: "Pop", match: 92},
          {id: 3, title: "Do I Wanna Know?", artist: "Arctic Monkeys", genre: "Indie Rock", match: 88}
        ],
        looks: [
          {id: 1, name: "Urban Chic", style: "Décontracté-élégant", rating: 4.8, match: 94},
          {id: 2, name: "Street Art", style: "Artistique coloré", rating: 4.6, match: 87}
        ]
      },
      events: [
        {id: 1, title: "Festival Jazz Paris", date: "2025-08-20", venue: "Place des Vosges", time: "19h00"},
        {id: 2, title: "Expo Art Moderne", date: "2025-08-22", venue: "Musée d'Art", time: "Toute la journée"},
        {id: 3, title: "Concert Électro", date: "2025-08-25", venue: "Warehouse Club", time: "23h00"}
      ],
      activity: [
        {user: "Marie", action: "aimé votre playlist", time: "2h"},
        {user: "Alex", action: "commenté votre look", time: "4h"},
        {user: "Sophie", action: "vous suit maintenant", time: "6h"}
      ]
    }));
  }
  else {
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({error: 'Not found'}));
  }
});

server.listen(3001, () => {
  console.log('🎭 CulturaPulse Advanced Dashboard running on http://localhost:3001');
  console.log('📊 Features:');
  console.log('   ✓ Stats Overview avec métriques');
  console.log('   ✓ Recommandations IA (Musique + Looks)');
  console.log('   ✓ Événements culturels locaux');
  console.log('   ✓ Activité sociale en temps réel');
  console.log('   ✓ Actions rapides');
  console.log('   ✓ Design glassmorphism avancé');
});

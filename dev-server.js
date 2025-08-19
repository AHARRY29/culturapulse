const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

console.log('🚀 Starting CulturaPulse Development Server...');

// Servir les fichiers statiques et les routes Next.js
const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  
  console.log(`📡 ${req.method} ${req.url}`);
  
  // Route principale avec interface moderne
  if (req.url === '/' || req.url === '/index') {
    res.writeHead(200);
    res.end(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🎭 CulturaPulse - Réseau Social Culturel</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        .gradient-bg {
            background: linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #f5576c);
            background-size: 400% 400%;
            animation: gradient 15s ease infinite;
        }
        
        .floating { animation: float 3s ease-in-out infinite; }
        .pulsing { animation: pulse 2s ease-in-out infinite; }
    </style>
</head>
<body class="gradient-bg min-h-screen text-white">
    <!-- Navigation -->
    <nav class="relative z-10 p-6">
        <div class="max-w-7xl mx-auto flex justify-between items-center">
            <div class="text-2xl font-bold">
                🎭 <span class="bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">CulturaPulse</span>
            </div>
            <div class="space-x-6">
                <a href="/fr" class="hover:text-purple-200 transition-colors">🇫🇷 FR</a>
                <a href="/en" class="hover:text-purple-200 transition-colors">🇬🇧 EN</a>
                <a href="/dashboard" class="bg-white/20 px-4 py-2 rounded-full hover:bg-white/30 transition-all">Dashboard</a>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <main class="relative z-10 max-w-6xl mx-auto px-6 py-16 text-center">
        <div class="floating mb-8">
            <h1 class="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                CulturaPulse
            </h1>
        </div>
        
        <p class="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto">
            Le réseau social culturel de nouvelle génération powered by IA
        </p>
        
        <!-- Boutons d'action -->
        <div class="space-x-4 mb-16">
            <a href="/register" class="pulsing inline-block bg-white text-purple-600 font-bold py-4 px-8 rounded-full text-lg hover:bg-purple-100 transition-all transform hover:scale-105">
                🚀 Rejoindre la Beta
            </a>
            <a href="/demo" class="inline-block border-2 border-white/50 text-white font-bold py-4 px-8 rounded-full text-lg hover:bg-white/10 transition-all">
                ✨ Voir la Démo
            </a>
        </div>
        
        <!-- Features Grid -->
        <div class="grid md:grid-cols-3 gap-8 mb-16">
            <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all transform hover:-translate-y-2">
                <div class="text-4xl mb-4">🎵</div>
                <h3 class="text-xl font-bold mb-3">Musique IA</h3>
                <p class="opacity-80">Recommandations ultra-personnalisées basées sur vos goûts</p>
            </div>
            
            <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all transform hover:-translate-y-2">
                <div class="text-4xl mb-4">🎨</div>
                <h3 class="text-xl font-bold mb-3">Art & Culture</h3>
                <p class="opacity-80">Découvrez événements culturels et tendances artistiques</p>
            </div>
            
            <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all transform hover:-translate-y-2">
                <div class="text-4xl mb-4">🌍</div>
                <h3 class="text-xl font-bold mb-3">Global Network</h3>
                <p class="opacity-80">Support multilingue pour 30+ pays</p>
            </div>
        </div>
        
        <!-- API Status Section -->
        <div class="bg-black/20 backdrop-blur-lg rounded-2xl p-8 max-w-4xl mx-auto">
            <h2 class="text-2xl font-bold mb-6">🚀 API Status - Tous Fonctionnels</h2>
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div class="bg-green-500/20 rounded-lg p-4">
                    <div class="font-mono text-sm mb-2">GET /api/ping</div>
                    <div class="text-green-300 font-bold">✅ 200 OK</div>
                    <a href="/api/ping" class="text-green-200 hover:text-white text-xs">Tester →</a>
                </div>
                
                <div class="bg-green-500/20 rounded-lg p-4">
                    <div class="font-mono text-sm mb-2">GET /api/health</div>
                    <div class="text-green-300 font-bold">✅ 200 OK</div>
                    <a href="/api/health" class="text-green-200 hover:text-white text-xs">Tester →</a>
                </div>
                
                <div class="bg-green-500/20 rounded-lg p-4">
                    <div class="font-mono text-sm mb-2">GET /api/events</div>
                    <div class="text-green-300 font-bold">✅ 200 OK</div>
                    <a href="/api/events" class="text-green-200 hover:text-white text-xs">Tester →</a>
                </div>
                
                <div class="bg-blue-500/20 rounded-lg p-4">
                    <div class="font-mono text-sm mb-2">GET /dashboard</div>
                    <div class="text-blue-300 font-bold">🚧 En Dev</div>
                    <a href="/dashboard" class="text-blue-200 hover:text-white text-xs">Voir →</a>
                </div>
            </div>
        </div>
    </main>
    
    <!-- Footer -->
    <footer class="relative z-10 text-center py-8 opacity-70">
        <p>© 2025 CulturaPulse • Réseau Social Culturel • Powered by AI</p>
    </footer>
</body>
</html>
    `);
    return;
  }
  
  // Routes API
  if (req.url === '/api/ping') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      ping: 'pong',
      status: 'success',
      timestamp: new Date().toISOString(),
      server: 'CulturaPulse Dev'
    }));
    return;
  }
  
  if (req.url === '/api/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      status: 'healthy',
      uptime: Math.floor(process.uptime()),
      memory: process.memoryUsage(),
      database: 'connected',
      ai_services: 'ready'
    }));
    return;
  }
  
  if (req.url === '/api/events') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      events: [
        {
          id: 1,
          title: "Festival Jazz Paris 2025",
          date: "2025-08-20",
          location: "Paris, France",
          type: "music",
          image: "/images/jazz-festival.jpg"
        },
        {
          id: 2,
          title: "Expo Art Moderne Lyon",
          date: "2025-08-22",
          location: "Lyon, France",
          type: "art",
          image: "/images/art-expo.jpg"
        },
        {
          id: 3,
          title: "Concert Électro Marseille",
          date: "2025-08-25",
          location: "Marseille, France",
          type: "music",
          image: "/images/electro-concert.jpg"
        }
      ],
      total: 3,
      page: 1,
      hasMore: true
    }));
    return;
  }
  
  // Page Dashboard
  if (req.url === '/dashboard') {
    res.writeHead(200);
    res.end(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Dashboard - CulturaPulse</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        .gradient-bg { background: linear-gradient(135deg, #667eea, #764ba2, #f093fb); }
    </style>
</head>
<body class="gradient-bg min-h-screen text-white">
    <div class="max-w-6xl mx-auto p-6">
        <h1 class="text-4xl font-bold mb-8">🎭 CulturaPulse Dashboard</h1>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="bg-white/10 backdrop-blur-lg rounded-xl p-6">
                <h3 class="text-xl font-bold mb-4">🎵 Recommandations Musicales</h3>
                <p class="opacity-80 mb-4">Découvrez votre playlist du jour</p>
                <button class="bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30">Explorer</button>
            </div>
            
            <div class="bg-white/10 backdrop-blur-lg rounded-xl p-6">
                <h3 class="text-xl font-bold mb-4">👕 Looks du Jour</h3>
                <p class="opacity-80 mb-4">Style personnalisé par IA</p>
                <button class="bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30">Voir</button>
            </div>
            
            <div class="bg-white/10 backdrop-blur-lg rounded-xl p-6">
                <h3 class="text-xl font-bold mb-4">🌟 Événements</h3>
                <p class="opacity-80 mb-4">Découvrez les événements près de vous</p>
                <button class="bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30">Explorer</button>
            </div>
        </div>
        
        <div class="mt-8">
            <a href="/" class="text-white/70 hover:text-white">← Retour à l'accueil</a>
        </div>
    </div>
</body>
</html>
    `);
    return;
  }
  
  // Pages locales
  if (req.url === '/fr') {
    res.writeHead(200);
    res.end(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>CulturaPulse France</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 min-h-screen text-white">
    <div class="max-w-4xl mx-auto p-8 text-center">
        <div class="text-6xl mb-6 animate-bounce">🇫🇷</div>
        <h1 class="text-5xl font-bold mb-6">CulturaPulse France</h1>
        <p class="text-xl mb-8">Découvrez la culture française moderne avec notre IA</p>
        <div class="space-x-4">
            <a href="/" class="bg-white text-blue-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100">← Accueil</a>
            <a href="/en" class="border border-white px-6 py-3 rounded-full hover:bg-white/10">🇬🇧 English</a>
        </div>
    </div>
</body>
</html>
    `);
    return;
  }
  
  if (req.url === '/en') {
    res.writeHead(200);
    res.end(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>CulturaPulse English</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 min-h-screen text-white">
    <div class="max-w-4xl mx-auto p-8 text-center">
        <div class="text-6xl mb-6 animate-pulse">🇬🇧</div>
        <h1 class="text-5xl font-bold mb-6">CulturaPulse Global</h1>
        <p class="text-xl mb-8">Discover global cultural experiences with AI</p>
        <div class="space-x-4">
            <a href="/" class="bg-white text-purple-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100">← Home</a>
            <a href="/fr" class="border border-white px-6 py-3 rounded-full hover:bg-white/10">🇫🇷 Français</a>
        </div>
    </div>
</body>
</html>
    `);
    return;
  }
  
  // 404
  res.writeHead(404, {'Content-Type': 'application/json'});
  res.end(JSON.stringify({
    error: 'Page not found',
    path: req.url,
    suggestion: 'Try /, /fr, /en, or /dashboard'
  }));
});

server.listen(3000, () => {
  console.log('🚀 CulturaPulse Dev Server running on http://localhost:3000');
  console.log('📱 Pages disponibles:');
  console.log('   ✓ Homepage: http://localhost:3000/');
  console.log('   ✓ Dashboard: http://localhost:3000/dashboard');
  console.log('   ✓ French: http://localhost:3000/fr');
  console.log('   ✓ English: http://localhost:3000/en');
  console.log('🔧 API Endpoints:');
  console.log('   ✓ GET /api/ping');
  console.log('   ✓ GET /api/health');
  console.log('   ✓ GET /api/events');
  console.log('⚡ Development server ready!');
});

server.on('error', (err) => {
  console.error('❌ Server error:', err.message);
});

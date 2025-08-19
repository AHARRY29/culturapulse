const http = require('http');

console.log('Starting CulturaPulse server...');

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);
  
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  if (req.url === '/') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
<!DOCTYPE html>
<html>
<head>
    <title>CulturaPulse</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-br from-purple-600 to-pink-600 min-h-screen text-white">
    <div class="max-w-4xl mx-auto p-8 text-center">
        <h1 class="text-6xl font-bold mb-6">🎭 CulturaPulse</h1>
        <p class="text-2xl mb-8">Réseau Social Culturel</p>
        
        <div class="grid md:grid-cols-2 gap-6">
            <div class="bg-white/10 p-6 rounded-xl">
                <h2 class="text-2xl font-bold mb-4">🎵 Musique</h2>
                <p class="mb-4">Playlists personnalisées par IA</p>
                <a href="/music" class="bg-purple-500 px-6 py-3 rounded-full">Explorer</a>
            </div>
            
            <div class="bg-white/10 p-6 rounded-xl">
                <h2 class="text-2xl font-bold mb-4">👕 Mode</h2>
                <p class="mb-4">Looks streetwear sur mesure</p>
                <a href="/fashion" class="bg-pink-500 px-6 py-3 rounded-full">Styliser</a>
            </div>
        </div>
        
        <div class="mt-8 bg-black/20 p-6 rounded-xl">
            <p>Serveur: ✅ Actif • Port: 3000 • API: Fonctionnelle</p>
        </div>
    </div>
</body>
</html>
    `);
  } 
  else if (req.url === '/music') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
<!DOCTYPE html>
<html>
<head><title>Musique</title><script src="https://cdn.tailwindcss.com"></script></head>
<body class="bg-gradient-to-br from-blue-600 to-purple-600 min-h-screen text-white p-8">
    <div class="max-w-4xl mx-auto">
        <h1 class="text-4xl font-bold mb-8">🎵 Recommandations Musicales</h1>
        
        <div class="space-y-4">
            <div class="bg-white/10 p-6 rounded-xl flex justify-between items-center">
                <div>
                    <h3 class="font-bold">Midnight City</h3>
                    <p class="text-sm opacity-70">M83 • Synthwave</p>
                </div>
                <span class="bg-green-500/20 px-4 py-2 rounded-full">95% match</span>
            </div>
            
            <div class="bg-white/10 p-6 rounded-xl flex justify-between items-center">
                <div>
                    <h3 class="font-bold">Blinding Lights</h3>
                    <p class="text-sm opacity-70">The Weeknd • Pop</p>
                </div>
                <span class="bg-green-500/20 px-4 py-2 rounded-full">92% match</span>
            </div>
        </div>
        
        <div class="mt-8">
            <a href="/" class="text-white/70 hover:text-white">← Retour</a>
        </div>
    </div>
</body>
</html>
    `);
  }
  else if (req.url === '/fashion') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
<!DOCTYPE html>
<html>
<head><title>Mode</title><script src="https://cdn.tailwindcss.com"></script></head>
<body class="bg-gradient-to-br from-pink-600 to-red-600 min-h-screen text-white p-8">
    <div class="max-w-4xl mx-auto">
        <h1 class="text-4xl font-bold mb-8">👕 Looks du Jour</h1>
        
        <div class="grid md:grid-cols-2 gap-6">
            <div class="bg-white/10 p-6 rounded-xl">
                <div class="w-full h-40 bg-orange-500 rounded-lg mb-4 flex items-center justify-center text-4xl">👔</div>
                <h3 class="font-bold mb-2">Urban Chic</h3>
                <p class="text-sm mb-4">Style décontracté-élégant</p>
                <div class="flex justify-between text-sm">
                    <span class="bg-yellow-500/20 px-2 py-1 rounded">⭐ 4.8</span>
                    <span class="bg-green-500/20 px-2 py-1 rounded">94% match</span>
                </div>
            </div>
            
            <div class="bg-white/10 p-6 rounded-xl">
                <div class="w-full h-40 bg-purple-500 rounded-lg mb-4 flex items-center justify-center text-4xl">🧥</div>
                <h3 class="font-bold mb-2">Street Art</h3>
                <p class="text-sm mb-4">Look artistique coloré</p>
                <div class="flex justify-between text-sm">
                    <span class="bg-yellow-500/20 px-2 py-1 rounded">⭐ 4.6</span>
                    <span class="bg-green-500/20 px-2 py-1 rounded">87% match</span>
                </div>
            </div>
        </div>
        
        <div class="mt-8">
            <a href="/" class="text-white/70 hover:text-white">← Retour</a>
        </div>
    </div>
</body>
</html>
    `);
  }
  else if (req.url === '/api/ping') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end('{"status":"OK","message":"CulturaPulse API active"}');
  }
  else {
    res.writeHead(404, {'Content-Type': 'text/html'});
    res.end('<h1>404 - Page non trouvée</h1>');
  }
});

server.listen(3000, () => {
  console.log('✅ CulturaPulse running on http://localhost:3000');
});

server.on('error', (err) => {
  console.error('Error:', err.message);
});
  console.log('Available endpoints:');
  console.log('  - GET /api/ping');
  console.log('  - GET /api/health');
  console.log('  - GET /api/events');
  console.log('  - GET /fr');
  console.log('  - GET /en');
  
  // Test automatique
  setTimeout(() => testEndpoints(), 1000);
});

function testEndpoints() {
  console.log('\n🧪 Testing endpoints...\n');
  
  const endpoints = [
    'http://localhost:3000/api/ping',
    'http://localhost:3000/api/health', 
    'http://localhost:3000/api/events',
    'http://localhost:3000/fr',
    'http://localhost:3000/en'
  ];
  
  endpoints.forEach((url, index) => {
    setTimeout(() => {
      http.get(url, (res) => {
        console.log(`✅ ${url}: ${res.statusCode}`);
      }).on('error', (err) => {
        console.log(`❌ ${url}: ${err.message}`);
      });
    }, index * 200);
  });
}

process.on('SIGINT', () => {
  console.log('\n🛑 Stopping server...');
  server.close();
  process.exit(0);
});

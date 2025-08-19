const http = require('http');

console.log('🔧 Starting CulturaPulse server step by step...');

const server = http.createServer((req, res) => {
  console.log(`📡 ${req.method} ${req.url}`);
  
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  if (req.url === '/') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🎭 CulturaPulse</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-br from-purple-600 via-blue-600 to-pink-600 min-h-screen text-white">
    <div class="max-w-4xl mx-auto p-8 text-center">
        <h1 class="text-6xl font-bold mb-6 animate-pulse">🎭 CulturaPulse</h1>
        <p class="text-2xl mb-12">Réseau Social Culturel - Serveur Fonctionnel</p>
        
        <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
                <h2 class="text-2xl font-bold mb-4">🎵 Musique</h2>
                <p class="mb-4">Découvrez vos playlists personnalisées</p>
                <a href="/music" class="bg-purple-500 px-6 py-3 rounded-full font-bold hover:bg-purple-600">Explorer</a>
            </div>
            
            <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
                <h2 class="text-2xl font-bold mb-4">👕 Mode</h2>
                <p class="mb-4">Looks streetwear personnalisés par IA</p>
                <a href="/fashion" class="bg-pink-500 px-6 py-3 rounded-full font-bold hover:bg-pink-600">Styliser</a>
            </div>
        </div>
        
        <div class="mt-12 bg-black/20 backdrop-blur-lg rounded-2xl p-6">
            <h3 class="text-xl font-bold mb-4">⚡ Status Serveur</h3>
            <div class="grid md:grid-cols-3 gap-4">
                <div class="bg-green-500/20 p-4 rounded-lg">
                    <div class="font-bold">✅ Serveur</div>
                    <div class="text-sm">Actif</div>
                </div>
                <div class="bg-blue-500/20 p-4 rounded-lg">
                    <div class="font-bold">🌐 Port</div>
                    <div class="text-sm">3000</div>
                </div>
                <div class="bg-purple-500/20 p-4 rounded-lg">
                    <div class="font-bold">⏰ Temps</div>
                    <div class="text-sm">${new Date().toLocaleTimeString()}</div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
    `);
  } 
  else if (req.url === '/music') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>🎵 Musique - CulturaPulse</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-br from-blue-600 to-purple-600 min-h-screen text-white">
    <div class="max-w-4xl mx-auto p-8">
        <h1 class="text-4xl font-bold mb-8">🎵 Vos Recommandations Musicales</h1>
        
        <div class="space-y-4">
            <div class="bg-white/10 p-6 rounded-xl flex items-center justify-between">
                <div>
                    <h3 class="font-bold text-lg">Midnight City</h3>
                    <p class="text-sm opacity-70">M83 • Synthwave</p>
                </div>
                <div class="bg-green-500/20 px-4 py-2 rounded-full">95% match</div>
            </div>
            
            <div class="bg-white/10 p-6 rounded-xl flex items-center justify-between">
                <div>
                    <h3 class="font-bold text-lg">Blinding Lights</h3>
                    <p class="text-sm opacity-70">The Weeknd • Pop</p>
                </div>
                <div class="bg-green-500/20 px-4 py-2 rounded-full">92% match</div>
            </div>
            
            <div class="bg-white/10 p-6 rounded-xl flex items-center justify-between">
                <div>
                    <h3 class="font-bold text-lg">Do I Wanna Know?</h3>
                    <p class="text-sm opacity-70">Arctic Monkeys • Indie Rock</p>
                </div>
                <div class="bg-green-500/20 px-4 py-2 rounded-full">88% match</div>
            </div>
        </div>
        
        <div class="mt-8">
            <a href="/" class="text-white/70 hover:text-white">← Retour à l'accueil</a>
        </div>
    </div>
</body>
</html>
    `);
  }
  else if (req.url === '/fashion') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>👕 Mode - CulturaPulse</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-br from-pink-600 to-red-600 min-h-screen text-white">
    <div class="max-w-4xl mx-auto p-8">
        <h1 class="text-4xl font-bold mb-8">👕 Vos Looks du Jour</h1>
        
        <div class="grid md:grid-cols-2 gap-6">
            <div class="bg-white/10 p-6 rounded-xl">
                <div class="w-full h-48 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg mb-4 flex items-center justify-center text-4xl">
                    👔
                </div>
                <h3 class="font-bold text-lg mb-2">Urban Chic</h3>
                <p class="text-sm mb-4">Style décontracté-élégant pour la ville</p>
                <div class="flex justify-between">
                    <span class="bg-yellow-500/20 px-3 py-1 rounded">⭐ 4.8/5</span>
                    <span class="bg-green-500/20 px-3 py-1 rounded">94% match</span>
                </div>
            </div>
            
            <div class="bg-white/10 p-6 rounded-xl">
                <div class="w-full h-48 bg-gradient-to-br from-purple-400 to-blue-500 rounded-lg mb-4 flex items-center justify-center text-4xl">
                    🧥
                </div>
                <h3 class="font-bold text-lg mb-2">Street Art</h3>
                <p class="text-sm mb-4">Look artistique avec touches de couleur</p>
                <div class="flex justify-between">
                    <span class="bg-yellow-500/20 px-3 py-1 rounded">⭐ 4.6/5</span>
                    <span class="bg-green-500/20 px-3 py-1 rounded">87% match</span>
                </div>
            </div>
        </div>
        
        <div class="mt-8">
            <a href="/" class="text-white/70 hover:text-white">← Retour à l'accueil</a>
        </div>
    </div>
</body>
</html>
    `);
  }
  else if (req.url === '/api/ping') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ping: 'pong', status: 'OK', time: Date.now()}));
  }
  else {
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({error: 'Not found'}));
  }
});

server.listen(3000, () => {
  console.log('✅ CulturaPulse server running on http://localhost:3000');
});

server.on('error', (err) => {
  console.error('❌ Error:', err.message);
});

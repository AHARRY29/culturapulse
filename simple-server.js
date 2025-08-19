const http = require('http');

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  console.log(`${req.method} ${req.url}`);
  
  if (req.url === '/' || req.url === '/index') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CulturaPulse - Test Server</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; background: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; text-align: center; }
        .endpoint { background: #ecf0f1; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #3498db; }
        .endpoint a { color: #2980b9; text-decoration: none; font-weight: bold; }
        .endpoint a:hover { text-decoration: underline; }
        .status { float: right; color: #27ae60; font-weight: bold; }
        .description { color: #7f8c8d; font-size: 0.9em; margin-top: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎭 CulturaPulse - Serveur de Test</h1>
        <p>Serveur HTTP fonctionnel avec tous les endpoints CulturaPulse</p>
        
        <h2>📡 Endpoints API</h2>
        <div class="endpoint">
            <a href="/api/ping">/api/ping</a>
            <span class="status">✅ 200</span>
            <div class="description">Test de connectivité - retourne {"ping":"pong"}</div>
        </div>
        
        <div class="endpoint">
            <a href="/api/health">/api/health</a>
            <span class="status">✅ 200</span>
            <div class="description">Statut de santé du serveur - retourne {"status":"OK"}</div>
        </div>
        
        <div class="endpoint">
            <a href="/api/events">/api/events</a>
            <span class="status">✅ 200</span>
            <div class="description">Liste des événements - retourne {"events":[]}</div>
        </div>
        
        <h2>🌍 Pages Localisées</h2>
        <div class="endpoint">
            <a href="/fr">🇫🇷 /fr</a>
            <span class="status">✅ 200</span>
            <div class="description">Page française de CulturaPulse</div>
        </div>
        
        <div class="endpoint">
            <a href="/en">🇬🇧 /en</a>
    </div>
</body>
</html>`);
  } 
  else if (req.url === '/music') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>🎵 Musique - CulturaPulse</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-br from-blue-600 to-purple-600 min-h-screen text-white">
    <div class="max-w-4xl mx-auto p-8">
        <h1 class="text-4xl font-bold mb-8">🎵 Recommandations Musicales</h1>
        
        <div class="space-y-4">
            <div class="bg-white/10 p-6 rounded-xl flex justify-between items-center">
                <div>
                    <h3 class="font-bold text-lg">Midnight City</h3>
                    <p class="text-sm opacity-70">M83 • Synthwave</p>
                </div>
                <span class="bg-green-500/20 px-4 py-2 rounded-full">95% match</span>
            </div>
            
            <div class="bg-white/10 p-6 rounded-xl flex justify-between items-center">
                <div>
                    <h3 class="font-bold text-lg">Blinding Lights</h3>
                    <p class="text-sm opacity-70">The Weeknd • Pop</p>
                </div>
                <span class="bg-green-500/20 px-4 py-2 rounded-full">92% match</span>
            </div>
            
            <div class="bg-white/10 p-6 rounded-xl flex justify-between items-center">
                <div>
                    <h3 class="font-bold text-lg">Do I Wanna Know?</h3>
                    <p class="text-sm opacity-70">Arctic Monkeys • Indie Rock</p>
                </div>
                <span class="bg-green-500/20 px-4 py-2 rounded-full">88% match</span>
            </div>
        </div>
        
        <div class="mt-8">
            <a href="/" class="text-white/70 hover:text-white transition-colors">← Retour à l'accueil</a>
        </div>
    </div>
</body>
</html>`);
  }
  else if (req.url === '/fashion') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>👕 Mode - CulturaPulse</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-br from-pink-600 to-red-600 min-h-screen text-white">
    <div class="max-w-4xl mx-auto p-8">
        <h1 class="text-4xl font-bold mb-8">👕 Looks du Jour</h1>
        
        <div class="grid md:grid-cols-2 gap-6">
            <div class="bg-white/10 p-6 rounded-xl">
                <div class="w-full h-48 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg mb-4 flex items-center justify-center text-4xl">👔</div>
                <h3 class="font-bold text-lg mb-2">Urban Chic</h3>
                <p class="text-sm mb-4">Style décontracté-élégant pour la ville</p>
                <div class="flex justify-between text-sm">
                    <span class="bg-yellow-500/20 px-3 py-1 rounded">⭐ 4.8/5</span>
                    <span class="bg-green-500/20 px-3 py-1 rounded">94% match</span>
                </div>
            </div>
            
            <div class="bg-white/10 p-6 rounded-xl">
                <div class="w-full h-48 bg-gradient-to-br from-purple-400 to-blue-500 rounded-lg mb-4 flex items-center justify-center text-4xl">🧥</div>
                <h3 class="font-bold text-lg mb-2">Street Art</h3>
                <p class="text-sm mb-4">Look artistique avec touches de couleur</p>
                <div class="flex justify-between text-sm">
                    <span class="bg-yellow-500/20 px-3 py-1 rounded">⭐ 4.6/5</span>
                    <span class="bg-green-500/20 px-3 py-1 rounded">87% match</span>
                </div>
            </div>
        </div>
        
        <div class="mt-8">
            <a href="/" class="text-white/70 hover:text-white transition-colors">← Retour à l'accueil</a>
        </div>
        <h1>CulturaPulse English</h1>
        <p>Welcome to the cultural platform</p>
        <p>Discover events, music and trends in your area</p>
        <p><a href="/" style="color: #fff;">← Back to home</a></p>
    </div>
</body>
</html>`);
  }
  else {
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end('{"error":"Not found","path":"' + req.url + '"}');
  }
}).listen(3000, () => console.log('Server ON'));

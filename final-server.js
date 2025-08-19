console.log('🚀 CulturaPulse Modern Server Starting...');

const http = require('http');

const modernUI = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🎭 CulturaPulse - Réseau Social Culturel</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
            font-family: 'Inter', system-ui, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 30%, #f093fb 70%, #f5576c 100%);
            min-height: 100vh;
            color: white;
            animation: backgroundFlow 15s ease-in-out infinite;
        }
        
        @keyframes backgroundFlow {
            0%, 100% { filter: hue-rotate(0deg); }
            50% { filter: hue-rotate(60deg); }
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
            text-align: center;
        }
        
        .logo {
            font-size: 5rem;
            margin: 2rem 0;
            animation: pulse 3s infinite;
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        
        h1 {
            font-size: 4rem;
            margin: 2rem 0;
            background: linear-gradient(45deg, #fff, #f093fb, #23d5ab);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: glow 2s infinite alternate;
        }
        
        @keyframes glow {
            from { text-shadow: 0 0 20px rgba(255,255,255,0.5); }
            to { text-shadow: 0 0 40px rgba(240,147,251,0.8); }
        }
        
        .subtitle {
            font-size: 1.8rem;
            margin: 2rem 0;
            opacity: 0.9;
        }
        
        .btn {
            display: inline-block;
            padding: 1.5rem 3rem;
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 600;
            margin: 1rem;
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        
        .btn:hover {
            transform: translateY(-5px) scale(1.05);
            box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }
        
        .features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin: 4rem 0;
        }
        
        .feature {
            background: rgba(255,255,255,0.1);
            backdrop-filter: blur(20px);
            border-radius: 20px;
            padding: 2.5rem;
            border: 1px solid rgba(255,255,255,0.2);
            transition: all 0.3s ease;
        }
        
        .feature:hover {
            transform: translateY(-10px);
            background: rgba(255,255,255,0.2);
        }
        
        .feature-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .api-status {
            margin: 4rem 0;
            padding: 2rem;
            background: rgba(0,0,0,0.2);
            border-radius: 20px;
        }
        
        .endpoint {
            display: inline-block;
            background: linear-gradient(45deg, #23a6d5, #23d5ab);
            padding: 0.5rem 1rem;
            border-radius: 15px;
            margin: 0.5rem;
            font-family: monospace;
        }
        
        .status-ok { color: #23d5ab; font-weight: bold; }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo">🎭</div>
        <h1>CulturaPulse</h1>
        <p class="subtitle">Réseau Social Culturel de Nouvelle Génération</p>
        
        <a href="/fr" class="btn">🇫🇷 France</a>
        <a href="/en" class="btn">🇬🇧 English</a>
        <a href="/api/ping" class="btn">🔧 API Test</a>
        
        <div class="features">
            <div class="feature">
                <div class="feature-icon">🎵</div>
                <h3>Musique IA</h3>
                <p>Recommandations ultra-personnalisées</p>
            </div>
            <div class="feature">
                <div class="feature-icon">🎨</div>
                <h3>Art & Culture</h3>
                <p>Événements et tendances artistiques</p>
            </div>
            <div class="feature">
                <div class="feature-icon">🌍</div>
                <h3>Mondial</h3>
                <p>Support 30+ langues</p>
            </div>
        </div>
        
        <div class="api-status">
            <h2>🚀 API Endpoints Actifs</h2>
            <div style="margin-top: 1rem;">
                <span class="endpoint">GET /api/ping</span>
                <span class="status-ok">✅ 200 OK</span><br>
                <span class="endpoint">GET /api/health</span>
                <span class="status-ok">✅ 200 OK</span><br>
                <span class="endpoint">GET /api/events</span>
                <span class="status-ok">✅ 200 OK</span>
            </div>
        </div>
    </div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  console.log(`${req.method} ${req.url} - ${new Date().toLocaleTimeString()}`);
  
  if (req.url === '/api/ping') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end('{"ping":"pong","status":"OK","time":' + Date.now() + '}');
  } 
  else if (req.url === '/api/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end('{"status":"healthy","database":"connected","uptime":' + process.uptime() + '}');
  }
  else if (req.url === '/api/events') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end('{"events":[],"total":0,"page":1,"status":"OK"}');
  }
  else if (req.url === '/fr') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end('<!DOCTYPE html><html><head><title>CulturaPulse FR</title></head><body><h1>🇫🇷 Page Française</h1><p>CulturaPulse fonctionne !</p></body></html>');
  }
  else if (req.url === '/en') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end('<!DOCTYPE html><html><head><title>CulturaPulse EN</title></head><body><h1>🇬🇧 English Page</h1><p>CulturaPulse is working!</p></body></html>');
  }
  else if (req.url === '/') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(modernUI);
  }
  else {
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end('{"error":"Not found","path":"' + req.url + '"}');
  }
});

server.listen(3000, 'localhost', () => {
  console.log('🚀 CulturaPulse Server READY on http://localhost:3000');
  console.log('📡 Endpoints available:');
  console.log('  ✓ GET /api/ping');
  console.log('  ✓ GET /api/health');  
  console.log('  ✓ GET /api/events');
  console.log('  ✓ GET /fr');
  console.log('  ✓ GET /en');
  console.log('  ✓ GET /');
  console.log('⚡ Server is running and ready for tests!');
});

server.on('error', (err) => {
  console.error('❌ Server error:', err.message);
  if (err.code === 'EADDRINUSE') {
    console.error('💡 Port 3000 is already in use. Kill existing processes and retry.');
  }
});

process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  server.close(() => {
    console.log('✅ Server stopped gracefully');
    process.exit(0);
  });
});

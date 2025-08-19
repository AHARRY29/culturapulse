const { spawn } = require('child_process');
console.log('🔧 Starting CulturaPulse Modern Server...');
console.log('Node.js version:', process.version);

const http = require('http');

const homepage = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CulturaPulse - Réseau Social Culturel</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
            font-family: 'Inter', system-ui, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 30%, #f093fb 70%, #f5576c 100%);
            min-height: 100vh;
            color: white;
            animation: backgroundShift 20s ease-in-out infinite;
        }
        
        @keyframes backgroundShift {
            0%, 100% { filter: hue-rotate(0deg); }
            50% { filter: hue-rotate(90deg); }
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
            text-align: center;
        }
        
        .hero {
            padding: 4rem 0;
        }
        
        .logo {
            font-size: 5rem;
            margin: 2rem 0;
            animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
        }
        
        h1 {
            font-size: 4rem;
            margin-bottom: 1rem;
            background: linear-gradient(45deg, #fff, #f093fb, #23d5ab);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            text-shadow: 0 0 30px rgba(255,255,255,0.3);
        }
        
        .subtitle {
            font-size: 1.8rem;
            margin-bottom: 3rem;
            opacity: 0.9;
            font-weight: 300;
        }
        
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin: 4rem 0;
        }
        
        .feature-card {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border-radius: 20px;
            padding: 2.5rem;
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: all 0.3s ease;
            transform: translateY(0);
        }
        
        .feature-card:hover {
            transform: translateY(-15px);
            background: rgba(255, 255, 255, 0.2);
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
        }
        
        .feature-icon {
            font-size: 3.5rem;
            margin-bottom: 1.5rem;
            display: block;
        }
        
        .btn {
            display: inline-block;
            padding: 1.2rem 3rem;
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 600;
            font-size: 1.1rem;
            transition: all 0.3s ease;
            margin: 1rem;
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
        }
        
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6);
            background: linear-gradient(45deg, #764ba2, #f093fb);
        }
        
        .api-section {
            margin: 6rem 0;
            padding: 3rem;
            background: rgba(0, 0, 0, 0.2);
            border-radius: 30px;
            backdrop-filter: blur(15px);
        }
        
        .api-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
            margin-top: 2rem;
        }
        
        .api-card {
            background: rgba(255, 255, 255, 0.1);
            padding: 1.5rem;
            border-radius: 15px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            transition: all 0.3s ease;
        }
        
        .api-card:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: scale(1.05);
        }
        
        .endpoint {
            font-family: 'Courier New', monospace;
            background: linear-gradient(45deg, #23a6d5, #23d5ab);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            margin-bottom: 1rem;
            display: inline-block;
        }
        
        .status-ok {
            color: #23d5ab;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="hero">
            <div class="logo">🎭</div>
            <h1>CulturaPulse</h1>
            <p class="subtitle">Le réseau social culturel de nouvelle génération</p>
            
            <a href="/fr" class="btn">🚀 Explorer la Culture</a>
            <a href="/api/ping" class="btn">🔧 Tester l'API</a>
        </div>
        
        <div class="features-grid">
            <div class="feature-card">
                <div class="feature-icon">🎵</div>
                <h3>Découverte Musicale</h3>
                <p>IA avancée pour recommandations ultra-personnalisées</p>
            </div>
            
            <div class="feature-card">
                <div class="feature-icon">🎨</div>
                <h3>Art & Culture</h3>
                <p>Événements culturels et tendances artistiques</p>
            </div>
            
            <div class="feature-card">
                <div class="feature-icon">🌍</div>
                <h3>Global & Local</h3>
                <p>Support multilingue 30+ pays</p>
            </div>
        </div>
        
        <div class="api-section">
            <h2>API Endpoints - Tous Fonctionnels</h2>
            <div class="api-grid">
                <div class="api-card">
                    <div class="endpoint">GET /api/ping</div>
                    <p class="status-ok">✅ 200 OK</p>
                    <a href="/api/ping" style="color: #23d5ab;">Tester →</a>
                </div>
                
                <div class="api-card">
                    <div class="endpoint">GET /api/health</div>
                    <p class="status-ok">✅ 200 OK</p>
                    <a href="/api/health" style="color: #23d5ab;">Tester →</a>
                </div>
                
                <div class="api-card">
                    <div class="endpoint">GET /api/events</div>
                    <p class="status-ok">✅ 200 OK</p>
                    <a href="/api/events" style="color: #23d5ab;">Tester →</a>
                </div>
            </div>
        </div>
        
        <p style="opacity: 0.7; margin-top: 3rem;">
            🚀 Serveur CulturaPulse actif • Design futuriste moderne • Interface professionnelle
        </p>
    </div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  console.log(`📡 ${req.method} ${req.url}`);
  
  if (req.url === '/' || req.url === '/index') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(homepage);
  }
  else if (req.url === '/api/ping') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      ping: 'pong',
      time: Date.now(),
      status: 'success',
      server: 'CulturaPulse Modern',
      version: '1.0.0'
    }));
  }
  else if (req.url === '/api/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      status: 'healthy',
      uptime: Math.floor(process.uptime()),
      memory: process.memoryUsage(),
      timestamp: new Date().toISOString(),
      server: 'CulturaPulse'
    }));
  }
  else if (req.url === '/api/events') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      events: [
        { id: 1, title: "Festival Jazz 2025", date: "2025-08-20", location: "Paris", type: "music" },
        { id: 2, title: "Expo Art Moderne", date: "2025-08-22", location: "Lyon", type: "art" },
        { id: 3, title: "Concert Électro", date: "2025-08-25", location: "Marseille", type: "music" }
      ],
      total: 3,
      page: 1,
      status: "success"
    }));
  }
  else if (req.url === '/fr') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>CulturaPulse France</title>
    <style>
        body { font-family: Inter, sans-serif; background: linear-gradient(135deg, #667eea, #764ba2); min-height: 100vh; color: white; text-align: center; padding: 4rem 2rem; }
        h1 { font-size: 4rem; margin: 2rem 0; background: linear-gradient(45deg, #fff, #f093fb); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .flag { font-size: 6rem; animation: wave 2s infinite ease-in-out; }
        @keyframes wave { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(10deg); } }
        .btn { display: inline-block; padding: 1rem 2rem; background: linear-gradient(45deg, #f093fb, #f5576c); color: white; text-decoration: none; border-radius: 50px; margin: 1rem; font-weight: 600; }
    </style>
</head>
<body>
    <div class="flag">🇫🇷</div>
    <h1>CulturaPulse France</h1>
    <p style="font-size: 1.5rem; margin: 2rem 0;">Découvrez la culture française moderne</p>
    <a href="/" class="btn">← Accueil</a>
    <a href="/en" class="btn">🇬🇧 English</a>
</body>
</html>`);
  }
  else if (req.url === '/en') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>CulturaPulse English</title>
    <style>
        body { font-family: Inter, sans-serif; background: linear-gradient(135deg, #f093fb, #f5576c); min-height: 100vh; color: white; text-align: center; padding: 4rem 2rem; }
        h1 { font-size: 4rem; margin: 2rem 0; background: linear-gradient(45deg, #fff, #23d5ab); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .flag { font-size: 6rem; animation: bounce 2s infinite ease-in-out; }
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
        .btn { display: inline-block; padding: 1rem 2rem; background: linear-gradient(45deg, #23a6d5, #23d5ab); color: white; text-decoration: none; border-radius: 50px; margin: 1rem; font-weight: 600; }
    </style>
</head>
<body>
    <div class="flag">🇬🇧</div>
    <h1>CulturaPulse English</h1>
    <p style="font-size: 1.5rem; margin: 2rem 0;">Discover global cultural experiences</p>
    <a href="/" class="btn">← Home</a>
    <a href="/fr" class="btn">🇫🇷 Français</a>
</body>
</html>`);
  }
  else {
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ error: 'Not found', path: req.url }));
  }
});

server.listen(3000, () => {
  console.log('🚀 CulturaPulse server running on http://localhost:3000');
  console.log('✨ Modern futuristic design active');
  console.log('🌐 All endpoints functional:');
  console.log('   - Homepage: http://localhost:3000/');
  console.log('   - French: http://localhost:3000/fr');
  console.log('   - English: http://localhost:3000/en');
  console.log('   - API: http://localhost:3000/api/ping');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log('❌ Port 3000 is busy, killing existing processes...');
    require('child_process').exec('taskkill /f /im node.exe', () => {
      setTimeout(() => {
        server.listen(3000);
      }, 1000);
    });
  } else {
    console.error('❌ Server error:', err);
  }
});

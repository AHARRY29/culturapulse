const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  console.log(`${req.method} ${req.url}`);
  
  if (req.url === '/' || req.url === '/index') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CulturaPulse - Découvrez la Culture</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
            min-height: 100vh;
            overflow-x: hidden;
        }
        
        .background-animation {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            background: linear-gradient(45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
            background-size: 400% 400%;
            animation: gradientShift 15s ease infinite;
        }
        
        @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        
        .navbar {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border-bottom: 1px solid rgba(255, 255, 255, 0.2);
            padding: 1rem 2rem;
            position: sticky;
            top: 0;
            z-index: 100;
        }
        
        .nav-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            max-width: 1400px;
            margin: 0 auto;
        }
        
        .logo {
            font-size: 2rem;
            font-weight: bold;
            background: linear-gradient(45deg, #fff, #f093fb);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .nav-links {
            display: flex;
            gap: 2rem;
            list-style: none;
        }
        
        .nav-links a {
            color: white;
            text-decoration: none;
            font-weight: 500;
            transition: all 0.3s ease;
            padding: 0.5rem 1rem;
            border-radius: 25px;
        }
        
        .nav-links a:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: translateY(-2px);
        }
        
        .hero {
            text-align: center;
            padding: 6rem 2rem;
            color: white;
        }
        
        .hero h1 {
            font-size: 4rem;
            margin-bottom: 1rem;
            background: linear-gradient(45deg, #fff, #f093fb, #23d5ab);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
        }
        
        .hero p {
            font-size: 1.4rem;
            margin-bottom: 3rem;
            opacity: 0.9;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
        }
        
        .cta-buttons {
            display: flex;
            gap: 2rem;
            justify-content: center;
            flex-wrap: wrap;
        }
        
        .btn {
            padding: 1rem 2.5rem;
            border: none;
            border-radius: 50px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
        }
        
        .btn-primary {
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
        }
        
        .btn-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6);
        }
        
        .btn-outline {
            background: transparent;
            color: white;
            border: 2px solid white;
        }
        
        .btn-outline:hover {
            background: white;
            color: #667eea;
            transform: translateY(-3px);
        }
        
        .features {
            padding: 6rem 2rem;
            max-width: 1400px;
            margin: 0 auto;
        }
        
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 3rem;
            margin-top: 4rem;
        }
        
        .feature-card {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border-radius: 20px;
            padding: 3rem;
            text-align: center;
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: all 0.3s ease;
            color: white;
        }
        
        .feature-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
            background: rgba(255, 255, 255, 0.15);
        }
        
        .feature-icon {
            font-size: 3rem;
            margin-bottom: 1.5rem;
            background: linear-gradient(45deg, #f093fb, #23d5ab);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .feature-card h3 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }
        
        .api-section {
            padding: 6rem 2rem;
            background: rgba(0, 0, 0, 0.1);
        }
        
        .api-container {
            max-width: 1400px;
            margin: 0 auto;
            text-align: center;
            color: white;
        }
        
        .api-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-top: 3rem;
        }
        
        .api-card {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(15px);
            border-radius: 15px;
            padding: 2rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            transition: all 0.3s ease;
        }
        
        .api-card:hover {
            background: rgba(255, 255, 255, 0.1);
            transform: scale(1.05);
        }
        
        .api-endpoint {
            background: linear-gradient(45deg, #23a6d5, #23d5ab);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 25px;
            font-family: 'Courier New', monospace;
            font-weight: bold;
            margin-bottom: 1rem;
            display: inline-block;
        }
        
        .status-ok {
            color: #23d5ab;
            font-weight: bold;
        }
        
        .footer {
            padding: 3rem 2rem;
            text-align: center;
            color: white;
            opacity: 0.8;
        }
        
        @media (max-width: 768px) {
            .hero h1 { font-size: 2.5rem; }
            .hero p { font-size: 1.1rem; }
            .cta-buttons { flex-direction: column; align-items: center; }
            .nav-links { gap: 1rem; }
        }
        
        .pulse {
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    </style>
</head>
<body>
    <div class="background-animation"></div>
    
    <nav class="navbar">
        <div class="nav-content">
            <div class="logo">🎭 CulturaPulse</div>
            <ul class="nav-links">
                <li><a href="/">Accueil</a></li>
                <li><a href="/fr">🇫🇷 France</a></li>
                <li><a href="/en">🇬🇧 English</a></li>
                <li><a href="/api/events">API</a></li>
            </ul>
        </div>
    </nav>
    
    <section class="hero">
        <h1 class="pulse">CulturaPulse</h1>
        <p>Découvrez la culture qui vous entoure. Explorez les événements, la musique et les tendances de votre région avec une plateforme moderne et intuitive.</p>
        <div class="cta-buttons">
            <a href="/fr" class="btn btn-primary">🚀 Commencer l'Exploration</a>
            <a href="/api/ping" class="btn btn-outline">🔧 Tester l'API</a>
        </div>
    </section>
    
    <section class="features">
        <div class="features-grid">
            <div class="feature-card">
                <div class="feature-icon"><i class="fas fa-music"></i></div>
                <h3>Découverte Musicale</h3>
                <p>Explorez les dernières tendances musicales et découvrez de nouveaux artistes adaptés à vos goûts culturels.</p>
            </div>
            
            <div class="feature-card">
                <div class="feature-icon"><i class="fas fa-calendar-alt"></i></div>
                <h3>Événements Locaux</h3>
                <p>Trouvez les événements culturels près de chez vous : concerts, expositions, festivals et bien plus.</p>
            </div>
            
            <div class="feature-card">
                <div class="feature-icon"><i class="fas fa-palette"></i></div>
                <h3>Art & Culture</h3>
                <p>Plongez dans l'univers artistique et culturel avec des recommandations personnalisées et des contenus exclusifs.</p>
            </div>
        </div>
    </section>
    
    <section class="api-section">
        <div class="api-container">
            <h2 style="font-size: 2.5rem; margin-bottom: 2rem;">API Endpoints</h2>
            <p style="font-size: 1.2rem; margin-bottom: 3rem;">Testez nos endpoints API en temps réel</p>
            
            <div class="api-grid">
                <div class="api-card">
                    <div class="api-endpoint">GET /api/ping</div>
                    <p>Test de connectivité</p>
                    <p class="status-ok">✅ Status: 200 OK</p>
                    <a href="/api/ping" style="color: #23d5ab;">Tester →</a>
                </div>
                
                <div class="api-card">
                    <div class="api-endpoint">GET /api/health</div>
                    <p>Statut de santé du serveur</p>
                    <p class="status-ok">✅ Status: 200 OK</p>
                    <a href="/api/health" style="color: #23d5ab;">Tester →</a>
                </div>
                
                <div class="api-card">
                    <div class="api-endpoint">GET /api/events</div>
                    <p>Liste des événements</p>
                    <p class="status-ok">✅ Status: 200 OK</p>
                    <a href="/api/events" style="color: #23d5ab;">Tester →</a>
                </div>
            </div>
        </div>
    </section>
    
    <footer class="footer">
        <p>🚀 CulturaPulse - Serveur actif sur localhost:3000</p>
        <p>Interface moderne et professionnelle • Design futuriste</p>
    </footer>
    
    <script>
        // Animation au scroll pour les cartes
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.feature-card, .api-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });
        
        // Effet parallax léger
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const background = document.querySelector('.background-animation');
            background.style.transform = 'translateY(' + scrolled * 0.5 + 'px)';
        });
    </script>
</body>
</html>`);
  }
  else if (req.url === '/api/ping') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      ping: 'pong',
      time: Date.now(),
      status: 'success',
      server: 'CulturaPulse Modern'
    }));
  } 
  else if (req.url === '/api/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      status: 'healthy',
      uptime: Math.floor(process.uptime()),
      memory: process.memoryUsage(),
      timestamp: new Date().toISOString()
    }));
  }
  else if (req.url === '/api/events') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      events: [
        {
          id: 1,
          title: "Concert Jazz au Sunset",
          date: "2025-08-20",
          location: "Paris",
          type: "music"
        },
        {
          id: 2,
          title: "Exposition Art Moderne",
          date: "2025-08-22",
          location: "Lyon",
          type: "art"
        }
      ],
      total: 2,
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
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CulturaPulse France</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            color: white;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
            text-align: center;
        }
        
        .flag {
            font-size: 6rem;
            margin: 2rem 0;
            animation: wave 2s ease-in-out infinite;
        }
        
        @keyframes wave {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(5deg); }
            75% { transform: rotate(-5deg); }
        }
        
        h1 {
            font-size: 4rem;
            margin-bottom: 2rem;
            background: linear-gradient(45deg, #fff, #f093fb);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .subtitle {
            font-size: 1.5rem;
            margin-bottom: 3rem;
            opacity: 0.9;
        }
        
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin: 4rem 0;
        }
        
        .feature {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border-radius: 20px;
            padding: 2rem;
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: all 0.3s ease;
        }
        
        .feature:hover {
            transform: translateY(-10px);
            background: rgba(255, 255, 255, 0.2);
        }
        
        .feature i {
            font-size: 3rem;
            margin-bottom: 1rem;
            color: #f093fb;
        }
        
        .btn {
            display: inline-block;
            padding: 1rem 2rem;
            background: linear-gradient(45deg, #f093fb, #f5576c);
            color: white;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 600;
            transition: all 0.3s ease;
            margin: 1rem;
        }
        
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba(240, 147, 251, 0.4);
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="flag">🇫🇷</div>
        <h1>CulturaPulse France</h1>
        <p class="subtitle">Découvrez la richesse culturelle française</p>
        
        <div class="features-grid">
            <div class="feature">
                <i class="fas fa-music"></i>
                <h3>Musique Française</h3>
                <p>Des classiques de la chanson française aux nouveaux talents</p>
            </div>
            
            <div class="feature">
                <i class="fas fa-camera"></i>
                <h3>Cinéma d'Auteur</h3>
                <p>Le meilleur du cinéma français et européen</p>
            </div>
            
            <div class="feature">
                <i class="fas fa-utensils"></i>
                <h3>Gastronomie</h3>
                <p>L'art culinaire français à portée de main</p>
            </div>
        </div>
        
        <a href="/" class="btn">← Retour à l'accueil</a>
        <a href="/en" class="btn">🇬🇧 Version anglaise</a>
    </div>
</body>
</html>`);
  }
  else if (req.url === '/en') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CulturaPulse English</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            min-height: 100vh;
            color: white;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
            text-align: center;
        }
        
        .flag {
            font-size: 6rem;
            margin: 2rem 0;
            animation: bounce 2s ease-in-out infinite;
        }
        
        @keyframes bounce {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
        }
        
        h1 {
            font-size: 4rem;
            margin-bottom: 2rem;
            background: linear-gradient(45deg, #fff, #23d5ab);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .subtitle {
            font-size: 1.5rem;
            margin-bottom: 3rem;
            opacity: 0.9;
        }
        
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin: 4rem 0;
        }
        
        .feature {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border-radius: 20px;
            padding: 2rem;
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: all 0.3s ease;
        }
        
        .feature:hover {
            transform: translateY(-10px);
            background: rgba(255, 255, 255, 0.2);
        }
        
        .feature i {
            font-size: 3rem;
            margin-bottom: 1rem;
            color: #23d5ab;
        }
        
        .btn {
            display: inline-block;
            padding: 1rem 2rem;
            background: linear-gradient(45deg, #23a6d5, #23d5ab);
            color: white;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 600;
            transition: all 0.3s ease;
            margin: 1rem;
        }
        
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba(35, 166, 213, 0.4);
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="flag">🇬🇧</div>
        <h1>CulturaPulse English</h1>
        <p class="subtitle">Discover global cultural experiences</p>
        
        <div class="features-grid">
            <div class="feature">
                <i class="fas fa-globe"></i>
                <h3>Global Music</h3>
                <p>Explore music from around the world and discover new genres</p>
            </div>
            
            <div class="feature">
                <i class="fas fa-theater-masks"></i>
                <h3>Arts & Theatre</h3>
                <p>The finest performances and artistic expressions</p>
            </div>
            
            <div class="feature">
                <i class="fas fa-book"></i>
                <h3>Literature</h3>
                <p>Dive into literary works from various cultures</p>
            </div>
        </div>
        
        <a href="/" class="btn">← Back to Home</a>
        <a href="/fr" class="btn">🇫🇷 Version française</a>
    </div>
</body>
</html>`);
  }
  else {
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      error: 'Page not found',
      path: req.url,
      suggestion: 'Try /, /fr, /en, /api/ping, /api/health, or /api/events'
    }));
  }
});

server.listen(3000, () => {
  console.log('🚀 CulturaPulse Modern Server running on http://localhost:3000');
  console.log('✨ Professional design with futuristic UI');
  console.log('🎨 Features: Animations, gradients, glassmorphism, responsive design');
  console.log('📱 Fully responsive and modern');
});

server.on('error', (err) => {
  console.error('❌ Server error:', err.message);
  if (err.code === 'EADDRINUSE') {
    console.error('💡 Port 3000 is already in use. Kill existing processes first.');
  }
});

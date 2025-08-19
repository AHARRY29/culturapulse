const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;

// Types MIME
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.woff': 'application/font-woff',
  '.ttf': 'application/font-ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'application/font-otf',
  '.wasm': 'application/wasm'
};

// Page HTML simple avec toutes les fonctionnalités
const mainHTML = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CulturaPulse - Réseau Social Culturel</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            --secondary-gradient: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4);
            --accent-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #ff6b6b 100%);
            --glass-bg: rgba(255, 255, 255, 0.1);
            --glass-border: rgba(255, 255, 255, 0.2);
            --text-primary: rgba(255, 255, 255, 0.95);
            --text-secondary: rgba(255, 255, 255, 0.8);
            --text-accent: #ffd700;
            --shadow-light: 0 8px 32px rgba(0, 0, 0, 0.1);
            --shadow-heavy: 0 15px 35px rgba(0, 0, 0, 0.2);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', sans-serif;
            background: var(--primary-gradient);
            background-size: 400% 400%;
            animation: gradientShift 15s ease infinite;
            color: white;
            min-height: 100vh;
            position: relative;
            overflow-x: hidden;
        }

        @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }

        body::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(255, 107, 107, 0.3) 0%, transparent 50%);
            z-index: -1;
            animation: floatOrbs 20s ease-in-out infinite;
        }

        @keyframes floatOrbs {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-20px) rotate(120deg); }
            66% { transform: translateY(10px) rotate(240deg); }
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            position: relative;
            z-index: 1;
        }
        
        .header {
            text-align: center;
            padding: 80px 0;
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            border-radius: 30px;
            margin-bottom: 40px;
            border: 1px solid var(--glass-border);
            box-shadow: var(--shadow-light);
            position: relative;
            overflow: hidden;
        }

        .header::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: var(--secondary-gradient);
            opacity: 0.1;
            animation: rotate 20s linear infinite;
            z-index: -1;
        }

        @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        .logo {
            font-size: 4rem;
            font-weight: 800;
            margin-bottom: 20px;
            background: var(--secondary-gradient);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));
            animation: logoGlow 3s ease-in-out infinite alternate;
        }

        @keyframes logoGlow {
            0% { transform: scale(1); }
            100% { transform: scale(1.05); }
        }
        
        .tagline {
            font-size: 1.4rem;
            font-weight: 400;
            color: var(--text-secondary);
            letter-spacing: 0.5px;
        }
        
        .nav {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 25px;
            margin: 50px 0;
            perspective: 1000px;
        }
        
        .nav-card {
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            padding: 35px 25px;
            border-radius: 20px;
            text-align: center;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            border: 1px solid var(--glass-border);
            box-shadow: var(--shadow-light);
            position: relative;
            overflow: hidden;
            transform-style: preserve-3d;
        }

        .nav-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: all 0.5s;
        }
        
        .nav-card:hover {
            transform: translateY(-15px) rotateX(5deg) rotateY(5deg);
            background: rgba(255,255,255,0.15);
            box-shadow: var(--shadow-heavy);
            border-color: rgba(255,255,255,0.3);
        }

        .nav-card:hover::before {
            left: 100%;
        }

        .nav-card:nth-child(odd) {
            animation: floatCard 6s ease-in-out infinite;
        }

        .nav-card:nth-child(even) {
            animation: floatCard 6s ease-in-out infinite reverse;
        }

        @keyframes floatCard {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        .nav-card h3 {
            font-size: 1.6rem;
            font-weight: 600;
            margin-bottom: 15px;
            color: var(--text-primary);
            text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        
        .nav-card p {
            color: var(--text-secondary);
            font-size: 0.95rem;
            line-height: 1.5;
            font-weight: 400;
        }
        
        .content {
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            padding: 50px 40px;
            border-radius: 25px;
            margin: 40px 0;
            border: 1px solid var(--glass-border);
            box-shadow: var(--shadow-light);
            position: relative;
            overflow: hidden;
        }

        .content::after {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: var(--secondary-gradient);
            border-radius: 25px;
            z-index: -1;
            opacity: 0.1;
        }
        
        .feature-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 30px;
            margin: 50px 0;
        }
        
        .feature {
            background: rgba(0,0,0,0.3);
            backdrop-filter: blur(15px);
            padding: 35px 25px;
            border-radius: 20px;
            text-align: center;
            border: 1px solid rgba(255,255,255,0.1);
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .feature::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: var(--secondary-gradient);
        }

        .feature:hover {
            transform: translateY(-5px);
            background: rgba(0,0,0,0.4);
            box-shadow: 0 15px 30px rgba(0,0,0,0.2);
        }
        
        .feature h4 {
            font-size: 1.4rem;
            font-weight: 600;
            margin-bottom: 15px;
            color: var(--text-accent);
            text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 25px;
            margin: 50px 0;
        }
        
        .stat {
            text-align: center;
            padding: 30px 20px;
            background: rgba(0,0,0,0.4);
            backdrop-filter: blur(15px);
            border-radius: 20px;
            border: 1px solid var(--glass-border);
            position: relative;
            overflow: hidden;
            transition: all 0.3s ease;
        }

        .stat::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--accent-gradient);
            opacity: 0;
            transition: all 0.3s ease;
        }

        .stat:hover::before {
            opacity: 0.1;
        }

        .stat:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: var(--shadow-heavy);
        }
        
        .stat-number {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--text-accent);
            margin-bottom: 8px;
            text-shadow: 0 2px 4px rgba(0,0,0,0.3);
            position: relative;
            z-index: 1;
        }
        
        .btn {
            display: inline-block;
            padding: 18px 35px;
            background: var(--secondary-gradient);
            background-size: 200% 200%;
            color: white;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 600;
            font-size: 0.95rem;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            margin: 10px;
            border: 2px solid transparent;
            position: relative;
            overflow: hidden;
            letter-spacing: 0.5px;
            animation: gradientMove 3s ease infinite;
        }

        @keyframes gradientMove {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
        }
        
        .btn:hover {
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 15px 35px rgba(0,0,0,0.4);
            border-color: rgba(255,255,255,0.3);
        }

        .btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
            transition: all 0.5s;
        }

        .btn:hover::before {
            left: 100%;
        }
        
        .page {
            display: none;
        }
        
        .page.active {
            display: block;
        }
        
        .back-btn {
            position: fixed;
            top: 25px;
            left: 25px;
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            color: white;
            border: 1px solid var(--glass-border);
            padding: 12px 24px;
            border-radius: 30px;
            cursor: pointer;
            font-size: 16px;
            font-weight: 500;
            transition: all 0.3s ease;
            box-shadow: var(--shadow-light);
            z-index: 1000;
        }
        
        .back-btn:hover {
            background: rgba(255,255,255,0.2);
            transform: translateY(-2px);
            box-shadow: var(--shadow-heavy);
        }

        /* Floating shapes animation */
        .floating-shapes {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            overflow: hidden;
        }

        .shape {
            position: absolute;
            background: rgba(255,255,255,0.1);
            border-radius: 50%;
            animation: floatShape 20s infinite linear;
        }

        .shape:nth-child(1) {
            width: 80px;
            height: 80px;
            left: 10%;
            animation-delay: 0s;
        }

        .shape:nth-child(2) {
            width: 60px;
            height: 60px;
            left: 80%;
            animation-delay: 5s;
        }

        .shape:nth-child(3) {
            width: 100px;
            height: 100px;
            left: 50%;
            animation-delay: 10s;
        }

        @keyframes floatShape {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10%, 90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }

        /* Success notification avancée */
        .success-notification {
            position: fixed;
            top: 30px;
            right: 30px;
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            color: white;
            padding: 20px 30px;
            border-radius: 15px;
            border: 1px solid var(--glass-border);
            box-shadow: var(--shadow-heavy);
            z-index: 1000;
            transform: translateX(400px);
            transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            position: relative;
            overflow: hidden;
        }

        .success-notification::after {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: conic-gradient(from 0deg, transparent, rgba(255, 255, 255, 0.1), transparent);
            animation: scanEffect 2s linear infinite;
            z-index: -1;
        }

        @keyframes scanEffect {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .success-notification.show {
            transform: translateX(0);
            animation: notificationGlow 3s ease-in-out infinite alternate;
        }

        @keyframes notificationGlow {
            0% { box-shadow: var(--shadow-heavy), 0 0 20px rgba(255, 215, 0, 0.3); }
            100% { box-shadow: var(--shadow-heavy), 0 0 40px rgba(255, 215, 0, 0.6); }
        }

        .success-notification::before {
            content: '✨';
            margin-right: 10px;
            font-size: 1.2rem;
            animation: sparkle 1.5s ease-in-out infinite;
        }

        @keyframes sparkle {
            0%, 100% { transform: scale(1) rotate(0deg); }
            50% { transform: scale(1.2) rotate(180deg); }
        }

        /* Effets de rayons lumineux */
        .light-rays {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            overflow: hidden;
        }

        .ray {
            position: absolute;
            width: 2px;
            height: 100%;
            background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.1), transparent);
            animation: moveRay 8s linear infinite;
        }

        .ray:nth-child(1) { left: 10%; animation-delay: 0s; }
        .ray:nth-child(2) { left: 25%; animation-delay: 2s; }
        .ray:nth-child(3) { left: 40%; animation-delay: 4s; }
        .ray:nth-child(4) { left: 60%; animation-delay: 6s; }
        .ray:nth-child(5) { left: 80%; animation-delay: 1s; }

        @keyframes moveRay {
            0% { transform: translateY(-100%) scaleY(0); opacity: 0; }
            20% { opacity: 0.5; }
            50% { transform: translateY(0) scaleY(1); opacity: 1; }
             80% { opacity: 0.5; }
            100% { transform: translateY(100%) scaleY(0); opacity: 0; }
        }

        /* Morphing avancé pour les cartes */
        .nav-card {
            position: relative;
        }

        .nav-card::after {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: var(--secondary-gradient);
            border-radius: 22px;
            z-index: -1;
            opacity: 0;
            transition: all 0.3s ease;
        }

        .nav-card:hover::after {
            opacity: 0.3;
            animation: cardMorph 2s ease-in-out infinite;
        }

        @keyframes cardMorph {
            0%, 100% { border-radius: 22px; transform: scale(1); }
            25% { border-radius: 30px 10px 30px 10px; transform: scale(1.02); }
            50% { border-radius: 10px 30px 10px 30px; transform: scale(0.98); }
            75% { border-radius: 40px 5px 40px 5px; transform: scale(1.01); }
        }

        /* Distorsion de l'arrière-plan */
        body::after {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: 
                radial-gradient(circle at 20% 20%, rgba(255, 107, 107, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(78, 205, 196, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 40% 60%, rgba(69, 183, 209, 0.1) 0%, transparent 50%);
            z-index: -2;
            animation: distortBackground 20s ease-in-out infinite;
        }

        @keyframes distortBackground {
            0%, 100% { 
                transform: scale(1) rotate(0deg);
                filter: blur(0px);
            }
            25% { 
                transform: scale(1.05) rotate(1deg);
                filter: blur(1px);
            }
            50% { 
                transform: scale(0.95) rotate(-1deg);
                filter: blur(2px);
            }
            75% { 
                transform: scale(1.02) rotate(0.5deg);
                filter: blur(1px);
            }
        }
        
        /* Animations pour les étoiles */
        @keyframes starFall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        /* Mode sombre dynamique */
        .dark-theme {
            filter: invert(1) hue-rotate(180deg);
        }
        
        .dark-theme img, .dark-theme video, .dark-theme canvas {
            filter: invert(1) hue-rotate(180deg);
        }
    </style>
</head>
<body>
    <button class="back-btn" onclick="showPage('home')" id="backBtn" style="display: none;">← Accueil</button>
    
    <!-- Page d'accueil -->
    <div id="home" class="page active">
        <div class="container">
            <div class="header">
                <div class="logo">🎭 CulturaPulse</div>
                <div class="tagline">Votre réseau social culturel avec IA</div>
            </div>
            
            <div class="nav">
                <div class="nav-card" onclick="showPage('dashboard')">
                    <h3>📊 Dashboard</h3>
                    <p>Tableau de bord personnalisé avec vos statistiques</p>
                </div>
                <div class="nav-card" onclick="showPage('profile')">
                    <h3>👤 Profil</h3>
                    <p>Gérez votre profil et vos préférences</p>
                </div>
                <div class="nav-card" onclick="showPage('social')">
                    <h3>👥 Social</h3>
                    <p>Feed communautaire et interactions</p>
                </div>
                <div class="nav-card" onclick="showPage('music')">
                    <h3>🎵 Musique</h3>
                    <p>Playlists personnalisées et découvertes</p>
                </div>
                <div class="nav-card" onclick="showPage('fashion')">
                    <h3>👗 Mode</h3>
                    <p>Tendances fashion et styles personnalisés</p>
                </div>
                <div class="nav-card" onclick="showPage('events')">
                    <h3>🎪 Événements</h3>
                    <p>Découvrez et participez aux événements</p>
                </div>
                <div class="nav-card" onclick="showPage('analytics')">
                    <h3>📈 Analytics</h3>
                    <p>Statistiques détaillées et insights</p>
                </div>
                <div class="nav-card" onclick="showPage('settings')">
                    <h3>⚙️ Paramètres</h3>
                    <p>Configuration de votre compte</p>
                </div>
                <div class="nav-card" onclick="window.open('/api-demo', '_blank')" style="background: var(--secondary-gradient); opacity: 0.9;">
                    <h3>🚀 API Demo</h3>
                    <p>Démonstration technique des endpoints</p>
                </div>
            </div>
            
            <div class="content">
                <h2>🚀 Fonctionnalités Principales</h2>
                <div class="feature-grid">
                    <div class="feature">
                        <h4>🤖 IA Personnalisée</h4>
                        <p>Recommandations musicales et fashion adaptées à vos goûts</p>
                    </div>
                    <div class="feature">
                        <h4>🌍 Communauté Globale</h4>
                        <p>Connectez-vous avec des passionnés du monde entier</p>
                    </div>
                    <div class="feature">
                        <h4>📱 Interface Moderne</h4>
                        <p>Design responsive et expérience utilisateur optimale</p>
                    </div>
                    <div class="feature">
                        <h4>🔒 Sécurité Avancée</h4>
                        <p>Vos données sont protégées avec les dernières technologies</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Page Dashboard -->
    <div id="dashboard" class="page">
        <div class="container">
            <div class="header">
                <div class="logo">📊 Dashboard</div>
                <div class="tagline">Votre tableau de bord personnalisé</div>
            </div>
            
            <div class="stats">
                <div class="stat">
                    <div class="stat-number">1,247</div>
                    <div>Utilisateurs actifs</div>
                </div>
                <div class="stat">
                    <div class="stat-number">89</div>
                    <div>Playlists créées</div>
                </div>
                <div class="stat">
                    <div class="stat-number">156</div>
                    <div>Looks partagés</div>
                </div>
                <div class="stat">
                    <div class="stat-number">23</div>
                    <div>Événements suivis</div>
                </div>
            </div>
            
            <div class="content">
                <h2>📈 Activité Récente</h2>
                <p>• Nouvelle playlist "Summer Vibes 2024" créée</p>
                <p>• 5 nouveaux followers cette semaine</p>
                <p>• Look "Street Style" a reçu 127 likes</p>
                <p>• Événement "Fashion Week Paris" commence demain</p>
            </div>
        </div>
    </div>
    
    <!-- Page Profile -->
    <div id="profile" class="page">
        <div class="container">
            <div class="header">
                <div class="logo">👤 Mon Profil</div>
                <div class="tagline">Gérez vos informations personnelles</div>
            </div>
            
            <div class="content">
                <h2>📝 Informations Personnelles</h2>
                <p><strong>Nom:</strong> Utilisateur Demo</p>
                <p><strong>Email:</strong> demo@culturapulse.com</p>
                <p><strong>Membre depuis:</strong> Janvier 2024</p>
                <p><strong>Niveau:</strong> Culture Explorer</p>
                
                <h2 style="margin-top: 30px;">🎯 Préférences</h2>
                <p>• Genres musicaux: Electronic, Hip-Hop, Jazz</p>
                <p>• Styles fashion: Streetwear, Minimalist</p>
                <p>• Événements: Concerts, Expositions d'art</p>
            </div>
        </div>
    </div>
    
    <!-- Page Social -->
    <div id="social" class="page">
        <div class="container">
            <div class="header">
                <div class="logo">👥 Feed Social</div>
                <div class="tagline">Connectez-vous avec la communauté</div>
            </div>
            
            <div class="content">
                <h2>📱 Publications Récentes</h2>
                <div style="margin: 20px 0; padding: 20px; background: rgba(0,0,0,0.2); border-radius: 10px;">
                    <strong>@marie_style</strong> a partagé un nouveau look
                    <p style="margin: 10px 0;">Look minimaliste parfait pour l'automne 🍂</p>
                    <small>❤️ 89 likes • 💬 12 commentaires</small>
                </div>
                
                <div style="margin: 20px 0; padding: 20px; background: rgba(0,0,0,0.2); border-radius: 10px;">
                    <strong>@dj_alex</strong> a créé une nouvelle playlist
                    <p style="margin: 10px 0;">Playlist "Underground Beats" - 2h de pure énergie 🎵</p>
                    <small>❤️ 156 likes • 💬 23 commentaires</small>
                </div>
                
                <div style="margin: 20px 0; padding: 20px; background: rgba(0,0,0,0.2); border-radius: 10px;">
                    <strong>@event_master</strong> organise un événement
                    <p style="margin: 10px 0;">Soirée Fashion & Music au Louvre - Samedi 20h</p>
                    <small>❤️ 234 likes • 💬 45 commentaires</small>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Page Music -->
    <div id="music" class="page">
        <div class="container">
            <div class="header">
                <div class="logo">🎵 Musique</div>
                <div class="tagline">Découvrez et créez vos playlists</div>
            </div>
            
            <div class="content">
                <h2>🎧 Playlists Recommandées</h2>
                <div class="feature-grid">
                    <div class="feature">
                        <h4>🔥 Tendances Actuelles</h4>
                        <p>Les hits du moment sélectionnés par notre IA</p>
                        <a href="#" class="btn">▶️ Écouter</a>
                    </div>
                    <div class="feature">
                        <h4>🌙 Chill Vibes</h4>
                        <p>Parfait pour se détendre après une longue journée</p>
                        <a href="#" class="btn">▶️ Écouter</a>
                    </div>
                    <div class="feature">
                        <h4>💪 Workout Energy</h4>
                        <p>Boostez vos séances de sport avec ces beats</p>
                        <a href="#" class="btn">▶️ Écouter</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Page Fashion -->
    <div id="fashion" class="page">
        <div class="container">
            <div class="header">
                <div class="logo">👗 Mode</div>
                <div class="tagline">Tendances et styles personnalisés</div>
            </div>
            
            <div class="content">
                <h2>✨ Looks Tendance</h2>
                <div class="feature-grid">
                    <div class="feature">
                        <h4>🏙️ Street Style</h4>
                        <p>Le look urbain qui fait sensation en ville</p>
                        <a href="#" class="btn">👀 Voir</a>
                    </div>
                    <div class="feature">
                        <h4>💎 Élégance Moderne</h4>
                        <p>Sophistication et modernité pour toutes occasions</p>
                        <a href="#" class="btn">👀 Voir</a>
                    </div>
                    <div class="feature">
                        <h4>🌿 Éco-Responsable</h4>
                        <p>Mode durable et consciente de l'environnement</p>
                        <a href="#" class="btn">👀 Voir</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Page Events -->
    <div id="events" class="page">
        <div class="container">
            <div class="header">
                <div class="logo">🎪 Événements</div>
                <div class="tagline">Découvrez les événements culturels</div>
            </div>
            
            <div class="content">
                <h2>📅 Événements à Venir</h2>
                <div class="feature-grid">
                    <div class="feature">
                        <h4>🎨 Exposition d'Art Moderne</h4>
                        <p>Musée d'Art Contemporain - Du 15 au 30 Mars</p>
                        <a href="#" class="btn">🎫 Réserver</a>
                    </div>
                    <div class="feature">
                        <h4>🎵 Festival de Musique</h4>
                        <p>Parc de la Villette - Weekend du 22-23 Mars</p>
                        <a href="#" class="btn">🎫 Réserver</a>
                    </div>
                    <div class="feature">
                        <h4>👗 Fashion Week</h4>
                        <p>Grand Palais - Semaine du 1er au 7 Avril</p>
                        <a href="#" class="btn">🎫 Réserver</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Page Analytics -->
    <div id="analytics" class="page">
        <div class="container">
            <div class="header">
                <div class="logo">📈 Analytics</div>
                <div class="tagline">Statistiques et insights détaillés</div>
            </div>
            
            <div class="stats">
                <div class="stat">
                    <div class="stat-number">95%</div>
                    <div>Taux d'engagement</div>
                </div>
                <div class="stat">
                    <div class="stat-number">2.8M</div>
                    <div>Portée totale</div>
                </div>
                <div class="stat">
                    <div class="stat-number">89</div>
                    <div>Pays actifs</div>
                </div>
                <div class="stat">
                    <div class="stat-number">23 min</div>
                    <div>Temps moyen</div>
                </div>
            </div>
            
            <div class="content">
                <h2>📊 Tendances Culturelles</h2>
                <p>• <strong>Afrobeats Fusion:</strong> +95% de popularité</p>
                <p>• <strong>Mode Durable:</strong> +88% d'engagement</p>
                <p>• <strong>Art Numérique:</strong> +76% de participation</p>
                <p>• <strong>Échanges Culturels:</strong> +82% d'interactions</p>
            </div>
        </div>
    </div>
    
    <!-- Page Settings -->
    <div id="settings" class="page">
        <div class="container">
            <div class="header">
                <div class="logo">⚙️ Paramètres</div>
                <div class="tagline">Configurez votre expérience</div>
            </div>
            
            <div class="content">
                <h2>🔧 Préférences</h2>
                <p>✅ Notifications push activées</p>
                <p>✅ Recommandations IA activées</p>
                <p>✅ Profil public</p>
                <p>🔒 Mode privé désactivé</p>
                
                <h2 style="margin-top: 30px;">🌐 Langue et Région</h2>
                <p>• Langue: Français</p>
                <p>• Région: Europe</p>
                <p>• Fuseau horaire: UTC+1</p>
                
                <h2 style="margin-top: 30px;">🎨 Apparence</h2>
                <p>• Thème: Automatique</p>
                <p>• Mode sombre: Activé</p>
                <p>• Animations: Activées</p>
            </div>
        </div>
    </div>

    <script>
        function showPage(pageId) {
            // Animation de sortie pour la page active
            const currentPage = document.querySelector('.page.active');
            if (currentPage && currentPage.id !== pageId) {
                currentPage.style.transform = 'translateX(-100px)';
                currentPage.style.opacity = '0';
                currentPage.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                
                setTimeout(() => {
                    currentPage.classList.remove('active');
                    currentPage.style.transform = '';
                    currentPage.style.opacity = '';
                }, 400);
            }
            
            // Animation d'entrée pour la nouvelle page
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                setTimeout(() => {
                    targetPage.style.transform = 'translateX(100px)';
                    targetPage.style.opacity = '0';
                    targetPage.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                    targetPage.classList.add('active');
                    
                    // Animation d'apparition
                    setTimeout(() => {
                        targetPage.style.transform = 'translateX(0)';
                        targetPage.style.opacity = '1';
                        
                        // Ajouter des effets de particules
                        createPageTransitionEffect();
                    }, 50);
                }, currentPage && currentPage.id !== pageId ? 200 : 0);
            }
            
            // Gérer le bouton retour avec animation
            const backBtn = document.getElementById('backBtn');
            if (pageId === 'home') {
                backBtn.style.transform = 'translateX(-50px)';
                backBtn.style.opacity = '0';
                setTimeout(() => {
                    backBtn.style.display = 'none';
                }, 300);
            } else {
                backBtn.style.display = 'block';
                setTimeout(() => {
                    backBtn.style.transform = 'translateX(0)';
                    backBtn.style.opacity = '1';
                }, 100);
            }
            
            // Scroll fluide vers le haut
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        function createPageTransitionEffect() {
            // Créer des particules d'effet de transition
            for (let i = 0; i < 8; i++) {
                const particle = document.createElement('div');
                particle.style.position = 'fixed';
                particle.style.width = '6px';
                particle.style.height = '6px';
                particle.style.background = 'var(--secondary-gradient)';
                particle.style.borderRadius = '50%';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '9999';
                particle.style.left = Math.random() * window.innerWidth + 'px';
                particle.style.top = window.innerHeight + 'px';
                particle.style.opacity = '0.8';
                
                document.body.appendChild(particle);
                
                // Animation de la particule
                const animation = particle.animate([
                    { transform: 'translateY(0) scale(1)', opacity: 0.8 },
                    { transform: 'translateY(-' + (window.innerHeight + 100) + 'px) scale(0)', opacity: 0 }
                ], {
                    duration: 1500 + Math.random() * 1000,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                });
                
                animation.onfinish = function() {
                    document.body.removeChild(particle);
                };
            }
        }
        
        // Animation au chargement
        document.addEventListener('DOMContentLoaded', function() {
            // Notification de succès
            showSuccessNotification('🎭 CulturaPulse chargé avec succès!');
            
            // Animation des cartes
            const cards = document.querySelectorAll('.nav-card');
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(50px) scale(0.9)';
                card.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1)';
                }, (index * 150) + 300);
            });
            
            // Animation du header
            const header = document.querySelector('.header');
            if (header) {
                header.style.opacity = '0';
                header.style.transform = 'translateY(-30px)';
                setTimeout(() => {
                    header.style.transition = 'all 1s ease';
                    header.style.opacity = '1';
                    header.style.transform = 'translateY(0)';
                }, 100);
            }
            
            // Ajouter les formes flottantes
            addFloatingShapes();
            
            // Ajouter les rayons lumineux
            addLightRays();
            
            // Effet épique de chargement
            setTimeout(() => {
                triggerEpicPageLoad();
            }, 2000);
        });
        
        function showSuccessNotification(message) {
            const notification = document.createElement('div');
            notification.className = 'success-notification';
            notification.textContent = message;
            document.body.appendChild(notification);
            
            setTimeout(() => notification.classList.add('show'), 100);
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => document.body.removeChild(notification), 500);
            }, 3000);
        }
        
        function addFloatingShapes() {
            const shapesContainer = document.createElement('div');
            shapesContainer.className = 'floating-shapes';
            
            for (let i = 0; i < 3; i++) {
                const shape = document.createElement('div');
                shape.className = 'shape';
                shapesContainer.appendChild(shape);
            }
            
            document.body.appendChild(shapesContainer);
        }
        
        function addLightRays() {
            const raysContainer = document.createElement('div');
            raysContainer.className = 'light-rays';
            
            for (let i = 0; i < 5; i++) {
                const ray = document.createElement('div');
                ray.className = 'ray';
                raysContainer.appendChild(ray);
            }
            
            document.body.appendChild(raysContainer);
        }
        
        function createAdvancedParticleSystem() {
            // Système de particules procédural avancé
            for (let i = 0; i < 12; i++) {
                const particle = document.createElement('div');
                particle.style.position = 'fixed';
                particle.style.width = (4 + Math.random() * 8) + 'px';
                particle.style.height = particle.style.width;
                particle.style.background = 'var(--secondary-gradient)';
                particle.style.borderRadius = '50%';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '1';
                particle.style.left = Math.random() * window.innerWidth + 'px';
                particle.style.top = (window.innerHeight + 50) + 'px';
                particle.style.opacity = '0.6';
                
                document.body.appendChild(particle);
                
                // Animation complexe avec rotation et pulsation
                const animation = particle.animate([
                    { 
                        transform: 'translateY(0) rotate(0deg) scale(1)', 
                        opacity: 0.6,
                        filter: 'blur(0px)'
                    },
                    { 
                        transform: 'translateY(-' + (window.innerHeight / 2) + 'px) rotate(180deg) scale(1.5)', 
                        opacity: 1,
                        filter: 'blur(1px)'
                    },
                    { 
                        transform: 'translateY(-' + (window.innerHeight + 100) + 'px) rotate(360deg) scale(0.5)', 
                        opacity: 0,
                        filter: 'blur(2px)'
                    }
                ], {
                    duration: 3000 + Math.random() * 2000,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                });
                
                animation.onfinish = function() {
                    document.body.removeChild(particle);
                };
            }
        }
        
        function triggerEpicPageLoad() {
            // Effet épique au chargement de page
            createAdvancedParticleSystem();
            
            // Impulsion lumineuse
            const flash = document.createElement('div');
            flash.style.position = 'fixed';
            flash.style.top = '0';
            flash.style.left = '0';
            flash.style.width = '100%';
            flash.style.height = '100%';
            flash.style.background = 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)';
            flash.style.pointerEvents = 'none';
            flash.style.zIndex = '9999';
            flash.style.opacity = '0';
            
            document.body.appendChild(flash);
            
            // Animation de flash
            flash.animate([
                { opacity: 0 },
                { opacity: 1 },
                { opacity: 0 }
            ], {
                duration: 500,
                easing: 'ease-out'
            }).onfinish = () => {
                document.body.removeChild(flash);
            };
        }
        
        function initMicroInteractions() {
            // Interactions au survol de la souris
            document.addEventListener('mousemove', (e) => {
                const cards = document.querySelectorAll('.nav-card');
                cards.forEach(card => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;
                    
                    const distance = Math.sqrt(x * x + y * y);
                    if (distance < 200) {
                        const strength = 1 - (distance / 200);
                        const rotateX = (y / rect.height) * 15 * strength;
                        const rotateY = (x / rect.width) * 15 * strength;
                        
                        card.style.transform = 'perspective(1000px) rotateX(' + (-rotateX) + 'deg) rotateY(' + rotateY + 'deg) scale(' + (1 + strength * 0.05) + ')';
                    } else {
                        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
                    }
                });
            });
            
            // Effet de souffle au clic
            document.addEventListener('click', (e) => {
                createClickRipple(e.clientX, e.clientY);
            });
            
            // Konami Code Easter Egg
            let konamiCode = [];
            const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // UP UP DOWN DOWN LEFT RIGHT LEFT RIGHT B A
            
            document.addEventListener('keydown', (e) => {
                konamiCode.push(e.keyCode);
                if (konamiCode.length > konamiSequence.length) {
                    konamiCode.shift();
                }
                
                if (konamiCode.join(',') === konamiSequence.join(',')) {
                    triggerSecretMode();
                    konamiCode = [];
                }
            });
        }
        
        function createClickRipple(x, y) {
            const ripple = document.createElement('div');
            ripple.style.cssText = 'position: fixed; top: ' + y + 'px; left: ' + x + 'px; width: 4px; height: 4px; background: var(--secondary-gradient); border-radius: 50%; transform: translate(-50%, -50%); pointer-events: none; z-index: 1000;';
            document.body.appendChild(ripple);
            
            ripple.animate([
                { width: '4px', height: '4px', opacity: 1 },
                { width: '100px', height: '100px', opacity: 0 }
            ], {
                duration: 600,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => {
                document.body.removeChild(ripple);
            };
        }
        
        function triggerSecretMode() {
            // Mode secret activé !
            showSuccessNotification('🎆 Mode Secret Activé! Konami Code Détecté!');
            
            // Transformation épique de l'interface
            document.body.style.animation = 'secretTransform 3s ease-in-out';
            
            // Ajout d'un style temporaire
            const style = document.createElement('style');
            style.textContent = '@keyframes secretTransform { 0% { filter: hue-rotate(0deg) saturate(1); } 25% { filter: hue-rotate(90deg) saturate(1.5); } 50% { filter: hue-rotate(180deg) saturate(2); } 75% { filter: hue-rotate(270deg) saturate(1.5); } 100% { filter: hue-rotate(360deg) saturate(1); } }';
            document.head.appendChild(style);
            
            // Pluie d'étoiles
            for (let i = 0; i < 50; i++) {
                setTimeout(() => createStar(), i * 100);
            }
            
            setTimeout(() => {
                document.body.style.animation = '';
                document.head.removeChild(style);
            }, 3000);
        }
        
        function createStar() {
            const star = document.createElement('div');
            star.textContent = '✨';
            star.style.cssText = 'position: fixed; top: -20px; left: ' + (Math.random() * window.innerWidth) + 'px; font-size: ' + (12 + Math.random() * 20) + 'px; pointer-events: none; z-index: 1000; animation: starFall ' + (2 + Math.random() * 3) + 's linear forwards;';
            
            document.body.appendChild(star);
            
            setTimeout(() => {
                if (document.body.contains(star)) {
                    document.body.removeChild(star);
                }
            }, 5000);
        }
    </script>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  console.log(`📝 ${new Date().toLocaleTimeString()} - ${req.method} ${req.url}`);
  
  // Définir les headers CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  const url = req.url;
  
  // Route pour la page d'accueil
  if (url === '/' || url === '/home') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(mainHTML);
    return;
  }
  
  // Route pour la page de démonstration API
  if (url === '/api-demo') {
    try {
      const apiDemoHTML = fs.readFileSync(path.join(__dirname, 'api-demo.html'), 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(apiDemoHTML);
    } catch (error) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Page API Demo non trouvée');
    }
    return;
  }
  
  // Route pour le tableau de bord administrateur
  if (url === '/admin') {
    try {
      const adminHTML = fs.readFileSync(path.join(__dirname, 'admin-dashboard.html'), 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(adminHTML);
    } catch (error) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Page Admin non trouvée');
    }
    return;
  }
  
  // Route pour le moniteur de performance ultra
  if (url === '/performance') {
    try {
      const perfHTML = fs.readFileSync(path.join(__dirname, 'performance-monitor.html'), 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(perfHTML);
    } catch (error) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Page Performance non trouvée');
    }
    return;
  }
  
  // Route pour le customizer de thèmes
  if (url === '/themes') {
    const themeHTML = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>🎨 CulturaPulse - Theme Customizer</title><style>:root{--neon:#00f5ff;--pink:#ff10f0;--yellow:#ffff00}*{margin:0;padding:0;box-sizing:border-box}body{font-family:monospace;background:linear-gradient(45deg,#000428,#004e92);color:#fff;min-height:100vh;padding:20px}.header{text-align:center;margin-bottom:40px}.title{font-size:3rem;background:linear-gradient(45deg,var(--neon),var(--pink),var(--yellow));-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:glow 2s infinite}.controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px}.panel{background:rgba(0,0,0,0.3);border:1px solid var(--neon);border-radius:10px;padding:20px}.slider{width:100%;margin:10px 0}.color-preview{width:100%;height:50px;border:1px solid #fff;margin:10px 0;border-radius:5px}@keyframes glow{0%,100%{text-shadow:0 0 20px var(--neon)}50%{text-shadow:0 0 40px var(--pink)}}</style></head><body><div class="header"><h1 class="title">🎨 Theme Customizer</h1><p>Personnalisez CulturaPulse en temps réel</p></div><div class="controls"><div class="panel"><h3>Couleurs Primaires</h3><input type="range" class="slider" min="0" max="360" value="180" onchange="updateTheme()"><div class="color-preview" id="primary"></div></div><div class="panel"><h3>Effets Néon</h3><input type="range" class="slider" min="0" max="100" value="50" onchange="updateEffects()"></div></div><script>function updateTheme(){window.parent.postMessage({type:'themeUpdate',hue:event.target.value},'*')}function updateEffects(){window.parent.postMessage({type:'effectUpdate',intensity:event.target.value},'*')}</script></body></html>`;
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(themeHTML);
    return;
  }
  
  // API endpoints avancées
  if (url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      version: '2.0.0-enhanced',
      features: ['advanced-animations', 'glassmorphism-ui', 'real-time-stats', 'floating-shapes'],
      performance: {
        memory: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + 'MB',
        cpu: 'Optimal',
        responseTime: '< 50ms'
      }
    }));
    return;
  }
  
  if (url === '/api/stats') {
    const randomOffset = Math.floor(Math.random() * 10);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      users: 1247 + randomOffset,
      posts: 8942 + (randomOffset * 3),
      events: 156 + Math.floor(randomOffset / 2),
      playlists: 89 + Math.floor(randomOffset / 3),
      engagement: (95.2 + (randomOffset * 0.1)).toFixed(1),
      trends: {
        music: '+12% cette semaine',
        fashion: '+8% cette semaine', 
        events: '+15% cette semaine'
      },
      realTime: new Date().toLocaleTimeString('fr-FR'),
      growth: {
        daily: '+2.3%',
        weekly: '+18.7%',
        monthly: '+42.1%'
      }
    }));
    return;
  }
  
  if (url === '/api/trending') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      music: [
        { title: 'Afrobeats Fusion Mix', artist: 'DJ CulturaPulse', plays: 25847, trend: '+95%' },
        { title: 'Electronic Dreams', artist: 'Neon Lights', plays: 18392, trend: '+67%' },
        { title: 'Jazz & Soul Revival', artist: 'Modern Classics', plays: 15678, trend: '+45%' }
      ],
      fashion: [
        { style: 'Streetwear Moderne', likes: 3429, trend: '+95%', popularity: 'Very High' },
        { style: 'Mode Durable', likes: 2847, trend: '+88%', popularity: 'High' },
        { style: 'Fusion Culturelle', likes: 2156, trend: '+76%', popularity: 'Rising' }
      ],
      events: [
        { name: 'Fashion Week Paris', attendees: 892, date: '2024-03-20', status: 'Hot' },
        { name: 'Art Numérique Expo', attendees: 654, date: '2024-03-22', status: 'Trending' },
        { name: 'Festival Musiques du Monde', attendees: 1247, date: '2024-03-25', status: 'Sold Out' }
      ]
    }));
    return;
  }
  
  if (url === '/api/user/profile') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      name: 'Utilisateur CulturaPulse',
      level: 'Culture Explorer',
      points: 2847,
      badge: '🎭 Culture Master',
      achievements: ['Découvreur Musical', 'Fashion Influencer', 'Community Builder', 'Trend Setter'],
      preferences: {
        music: ['Electronic', 'Hip-Hop', 'Jazz', 'Afrobeats'],
        fashion: ['Streetwear', 'Minimalist', 'Eco-Fashion'],
        events: ['Concerts', 'Art Galleries', 'Fashion Shows']
      },
      activity: {
        playlistsCreated: 23,
        looksShared: 47,
        eventsAttended: 12,
        friendsConnected: 156,
        totalLikes: 892,
        weeklyActivity: '+25%'
      },
      streak: {
        current: 14,
        longest: 28,
        status: 'On Fire! 🔥'
      }
    }));
    return;
  }
  
  if (url === '/api/dashboard/feed') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      posts: [
        {
          id: 1,
          user: '@marie_style',
          content: 'Look minimaliste parfait pour l\'automne 🍂',
          likes: 89,
          comments: 12,
          time: '2h ago',
          type: 'fashion'
        },
        {
          id: 2,
          user: '@dj_alex',
          content: 'Playlist "Underground Beats" - 2h de pure énergie 🎵',
          likes: 156,
          comments: 23,
          time: '4h ago',
          type: 'music'
        },
        {
          id: 3,
          user: '@event_master',
          content: 'Soirée Fashion & Music au Louvre - Samedi 20h',
          likes: 234,
          comments: 45,
          time: '6h ago',
          type: 'event'
        }
      ],
      hasMore: true,
      nextPage: 2
    }));
    return;
  }
  
  // Toutes les autres routes renvoient vers la page principale
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(mainHTML);
});

// Gestion des erreurs avancée
server.on('error', (err) => {
  console.error('\n❌ =====================================');
  console.error('   ERREUR SERVEUR CULTURAPULSE');
  console.error('=====================================');
  console.error(`🔥 Type: ${err.code || 'Unknown'}`);
  console.error(`📝 Message: ${err.message}`);
  console.error(`⏰ Timestamp: ${new Date().toISOString()}`);
  console.error('=====================================\n');
  
  // Suggestions de résolution
  if (err.code === 'EADDRINUSE') {
    console.log('💡 Solution suggérée: Port 3000 déjà utilisé');
    console.log('   Essayez: netstat -ano | findstr :3000');
    console.log('   Ou changez le port dans le code\n');
  }
});

// Gestion propre de l'arrêt
process.on('SIGTERM', () => {
  console.log('\n🛑 Arrêt propre du serveur CulturaPulse...');
  server.close(() => {
    console.log('✅ Serveur fermé correctement\n');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\n🛑 Arrêt du serveur CulturaPulse (Ctrl+C)...');
  server.close(() => {
    console.log('✅ Au revoir! 👋\n');
    process.exit(0);
  });
});

// Démarrage du serveur
server.listen(port, () => {
  console.log(`\n🎭 =====================================`);
  console.log(`   CulturaPulse Enhanced Server v2.0`);
  console.log(`=====================================`);
  console.log(`🚀 Serveur ACTIF: http://localhost:${port}`);
  console.log(`✨ Animations avancées: ACTIVÉES`);
  console.log(`🎨 Interface glassmorphisme: ACTIVÉE`);
  console.log(`⚡ Performance optimisée: ACTIVÉE`);
  console.log(`📊 APIs enrichies: DISPONIBLES`);
  console.log(`🌟 Formes flottantes: ANIMÉES`);
  console.log(`📱 Design responsive: OPTIMISÉ`);
  console.log(`=====================================\n`);
  
  // API endpoints disponibles
  console.log(`📋 Endpoints API disponibles:`);
  console.log(`   GET /api/health - Statut du système`);
  console.log(`   GET /api/stats - Statistiques en temps réel`);
  console.log(`   GET /api/trending - Tendances culturelles`);
  console.log(`   GET /api/user/profile - Profil utilisateur`);
  console.log(`   GET /api/dashboard/feed - Feed social`);
  console.log(`\n🎯 Prêt pour l'expérience CulturaPulse!\n`);
});

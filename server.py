#!/usr/bin/env python3
import http.server
import socketserver
import os
import json
from datetime import datetime

PORT = 3000

class CulturaPulseHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # API endpoints
        if self.path == '/api/health':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {
                "status": "healthy",
                "timestamp": datetime.now().isoformat(),
                "version": "2.0.0"
            }
            self.wfile.write(json.dumps(response).encode())
            return
        
        if self.path == '/api/stats':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {
                "users": 1247,
                "posts": 8942,
                "events": 156,
                "playlists": 89,
                "engagement": 95.2
            }
            self.wfile.write(json.dumps(response).encode())
            return
        
        # Serve index.html for all other routes
        if self.path == '/' or not os.path.exists(self.path[1:]):
            self.path = '/index.html'
        
        return super().do_GET()
    
    def log_message(self, format, *args):
        print(f"🌐 {datetime.now().strftime('%H:%M:%S')} - {format % args}")

# Changer vers le répertoire du projet
os.chdir(os.path.dirname(os.path.abspath(__file__)))

print("🚀 CulturaPulse Server démarrage...")
print(f"📁 Répertoire: {os.getcwd()}")

with socketserver.TCPServer(("", PORT), CulturaPulseHandler) as httpd:
    print(f"✅ Serveur CulturaPulse actif sur http://localhost:{PORT}")
    print("🎭 Application disponible - Ctrl+C pour arrêter")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n🛑 Serveur arrêté")

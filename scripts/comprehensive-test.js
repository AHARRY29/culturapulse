const http = require('http');
const { spawn } = require('child_process');

console.log('🚀 CulturaPulse - Test Complet Final\n');

// Endpoints à tester
const endpoints = [
  { url: 'http://localhost:3000/api/ping', name: 'API Ping' },
  { url: 'http://localhost:3000/api/health', name: 'API Health' },
  { url: 'http://localhost:3000/api/events', name: 'API Events' },
  { url: 'http://localhost:3000/fr', name: 'Page FR' },
  { url: 'http://localhost:3000/en', name: 'Page EN' },
  { url: 'http://localhost:3000/fr/test', name: 'Test Page FR' }
];

async function testEndpoint(endpoint) {
  return new Promise((resolve) => {
    const req = http.get(endpoint.url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const success = res.statusCode === 200;
        console.log(`${success ? '✅' : '❌'} ${endpoint.name}: ${res.statusCode}`);
        if (!success && data) {
          console.log(`   Response: ${data.substring(0, 200)}...`);
        }
        resolve({ success, status: res.statusCode });
      });
    });
    
    req.on('error', (error) => {
      console.log(`❌ ${endpoint.name}: ERROR - ${error.message}`);
      resolve({ success: false, error: error.message });
    });
    
    req.setTimeout(8000, () => {
      req.destroy();
      console.log(`⏰ ${endpoint.name}: TIMEOUT`);
      resolve({ success: false, error: 'timeout' });
    });
  });
}

async function runComprehensiveTest() {
  console.log('Démarrage du serveur Next.js...\n');
  
  // Démarrer le serveur
  const serverProcess = spawn('npm', ['run', 'dev'], { 
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: true
  });
  
  // Attendre que le serveur démarre
  await new Promise(resolve => setTimeout(resolve, 8000));
  
  console.log('🧪 Tests des endpoints:\n');
  
  const results = [];
  
  for (const endpoint of endpoints) {
    const result = await testEndpoint(endpoint);
    results.push({ ...endpoint, ...result });
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log('\n📊 Résultats finaux:');
  console.log('='.repeat(50));
  
  const successful = results.filter(r => r.success).length;
  const total = results.length;
  
  console.log(`Total: ${successful}/${total} endpoints fonctionnels`);
  
  if (successful === total) {
    console.log('\n🎉 SUCCÈS COMPLET! Tous les endpoints fonctionnent correctement.');
  } else {
    console.log('\n⚠️ Certains endpoints présentent encore des problèmes:');
    results.filter(r => !r.success).forEach(r => {
      console.log(`- ${r.name}: ${r.error || r.status}`);
    });
  }
  
  // Arrêter le serveur
  console.log('\n🛑 Arrêt du serveur...');
  serverProcess.kill();
  
  return { successful, total };
}

// Exécuter le test
runComprehensiveTest().then(result => {
  process.exit(result.successful === result.total ? 0 : 1);
}).catch(error => {
  console.error('❌ Erreur lors du test:', error);
  process.exit(1);
});

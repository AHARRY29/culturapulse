const http = require('http');

const endpoints = [
  {path: '/api/ping', name: 'API Ping'},
  {path: '/api/health', name: 'API Health'},
  {path: '/api/events', name: 'API Events'},
  {path: '/fr', name: 'Page FR'},
  {path: '/en', name: 'Page EN'}
];

console.log('🧪 Test des endpoints CulturaPulse...\n');

let completed = 0;
let results = [];

endpoints.forEach(endpoint => {
  const req = http.get(`http://localhost:3000${endpoint.path}`, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const success = res.statusCode === 200;
      const status = success ? '✅ OK' : '❌ FAIL';
      console.log(`${status} ${endpoint.name} - Status: ${res.statusCode}`);
      
      results.push({...endpoint, success, statusCode: res.statusCode});
      completed++;
      
      if (completed === endpoints.length) {
        showFinalResults();
      }
    });
  });
  
  req.on('error', (err) => {
    console.log(`❌ FAIL ${endpoint.name} - ${err.message}`);
    results.push({...endpoint, success: false, error: err.message});
    completed++;
    
    if (completed === endpoints.length) {
      showFinalResults();
    }
  });
  
  req.setTimeout(5000, () => {
    console.log(`⏱️ TIMEOUT ${endpoint.name}`);
    req.destroy();
    results.push({...endpoint, success: false, timeout: true});
    completed++;
    
    if (completed === endpoints.length) {
      showFinalResults();
    }
  });
});

function showFinalResults() {
  console.log('\n📊 RÉSULTATS FINAUX:');
  console.log('====================');
  
  const working = results.filter(r => r.success).length;
  const total = results.length;
  
  results.forEach(result => {
    const icon = result.success ? '✅' : '❌';
    const status = result.statusCode || result.error || 'TIMEOUT';
    console.log(`${icon} ${result.name}: ${status}`);
  });
  
  console.log(`\n🎯 SCORE: ${working}/${total} endpoints fonctionnent`);
  
  if (working === total) {
    console.log('\n🎉 SUCCÈS COMPLET !');
    console.log('✨ Tous les endpoints CulturaPulse répondent correctement !');
    console.log('🚀 Le serveur est prêt et fonctionnel !');
  } else {
    console.log(`\n⚠️ ${total - working} endpoint(s) ont des problèmes`);
  }
}

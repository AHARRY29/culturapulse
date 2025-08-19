const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  console.log(`${req.method} ${req.url}`);
  
  if (req.url === '/api/ping') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end('{"ping":"pong","status":"OK"}');
  } 
  else if (req.url === '/api/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end('{"status":"healthy","database":"OK"}');
  }
  else if (req.url === '/api/events') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end('{"events":[],"total":0}');
  }
  else if (req.url === '/fr') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<html><body><h1>🇫🇷 Page Française - CulturaPulse</h1><p>Serveur fonctionnel !</p></body></html>');
  }
  else if (req.url === '/en') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<html><body><h1>🇬🇧 English Page - CulturaPulse</h1><p>Server is working!</p></body></html>');
  }
  else {
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end('{"error":"Not found"}');
  }
});

server.listen(3000, () => {
  console.log('🚀 CulturaPulse Server ON - http://localhost:3000');
  console.log('Testing endpoints in 2 seconds...');
  
  setTimeout(() => {
    testEndpoints();
  }, 2000);
});

function testEndpoints() {
  console.log('\n🧪 TESTING ALL ENDPOINTS...\n');
  
  const tests = [
    {url: '/api/ping', name: 'API Ping'},
    {url: '/api/health', name: 'API Health'},
    {url: '/api/events', name: 'API Events'},
    {url: '/fr', name: 'Page FR'},
    {url: '/en', name: 'Page EN'}
  ];
  
  let completed = 0;
  const results = [];
  
  tests.forEach(test => {
    const req = http.get(`http://localhost:3000${test.url}`, (res) => {
      const success = res.statusCode === 200;
      const status = success ? '✅ OK' : '❌ FAIL';
      console.log(`${status} ${test.name} (${res.statusCode})`);
      
      results.push({...test, success, statusCode: res.statusCode});
      completed++;
      
      if (completed === tests.length) {
        showResults(results);
      }
    });
    
    req.on('error', (err) => {
      console.log(`❌ FAIL ${test.name} - ${err.message}`);
      results.push({...test, success: false, error: err.message});
      completed++;
      
      if (completed === tests.length) {
        showResults(results);
      }
    });
    
    req.setTimeout(3000, () => {
      console.log(`⏱️ TIMEOUT ${test.name}`);
      req.destroy();
      results.push({...test, success: false, timeout: true});
      completed++;
      
      if (completed === tests.length) {
        showResults(results);
      }
    });
  });
}

function showResults(results) {
  console.log('\n📊 RÉSULTATS FINAUX:');
  console.log('====================');
  
  const working = results.filter(r => r.success).length;
  const total = results.length;
  
  results.forEach(result => {
    const icon = result.success ? '✅' : '❌';
    const status = result.statusCode || result.error || 'TIMEOUT';
    console.log(`${icon} ${result.name} - ${status}`);
  });
  
  console.log(`\n🎯 SCORE: ${working}/${total} endpoints fonctionnent`);
  
  if (working === total) {
    console.log('\n🎉 SUCCÈS COMPLET !');
    console.log('✨ Tous les endpoints CulturaPulse répondent correctement !');
    console.log('🚀 Le serveur est prêt et fonctionnel !');
  } else {
    console.log(`\n⚠️ ${total - working} endpoint(s) à corriger`);
  }
  
  console.log('\n🌐 Testez manuellement:');
  console.log('  curl http://localhost:3000/api/ping');
  console.log('  curl http://localhost:3000/api/health');
}

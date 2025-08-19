const http = require('http');

console.log('🔥 TEST FINAL - CulturaPulse Endpoints\n');

const tests = [
  { path: '/api/ping', name: 'API Ping' },
  { path: '/api/health', name: 'API Health' }, 
  { path: '/api/events', name: 'API Events' },
  { path: '/fr', name: 'Page Française' },
  { path: '/en', name: 'Page Anglaise' }
];

let results = [];

function testEndpoint(test) {
  return new Promise((resolve) => {
    console.log(`Testing ${test.name}...`);
    
    const req = http.get({
      hostname: 'localhost',
      port: 3000,
      path: test.path,
      timeout: 3000
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const result = {
          endpoint: test.path,
          status: res.statusCode,
          success: res.statusCode === 200,
          response: data.substring(0, 200)
        };
        results.push(result);
        
        if (result.success) {
          console.log(`✅ ${test.name} - OK (${res.statusCode})`);
        } else {
          console.log(`❌ ${test.name} - FAIL (${res.statusCode})`);
        }
        resolve(result);
      });
    });
    
    req.on('error', (err) => {
      console.log(`❌ ${test.name} - ERROR: ${err.message}`);
      results.push({
        endpoint: test.path,
        status: 'ERROR',
        success: false,
        error: err.message
      });
      resolve(null);
    });
    
    req.on('timeout', () => {
      console.log(`❌ ${test.name} - TIMEOUT`);
      req.destroy();
      resolve(null);
    });
  });
}

async function runAllTests() {
  console.log('Démarrage des tests...\n');
  
  for (const test of tests) {
    await testEndpoint(test);
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log('\n📊 RÉSULTATS FINAUX:');
  console.log('========================');
  
  const successful = results.filter(r => r.success).length;
  const total = results.length;
  
  results.forEach(result => {
    const status = result.success ? '✅ OK' : '❌ FAIL';
    console.log(`${status} ${result.endpoint} (${result.status})`);
  });
  
  console.log(`\n🎯 Score: ${successful}/${total} endpoints fonctionnent`);
  
  if (successful === total) {
    console.log('🚀 SUCCÈS! Tous les endpoints répondent correctement!');
  } else {
    console.log('⚠️  Certains endpoints ont des problèmes.');
  }
}

runAllTests().catch(console.error);

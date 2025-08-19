const http = require('http');

console.log('🔥 Test des endpoints CulturaPulse...\n');

const endpoints = [
  '/api/ping',
  '/api/health', 
  '/api/events',
  '/fr',
  '/en'
];

function testEndpoint(path) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:3000${path}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const status = res.statusCode === 200 ? '✅' : '❌';
        console.log(`${status} ${path} - Status: ${res.statusCode}`);
        if (data.length < 100) {
          console.log(`   Response: ${data.trim()}\n`);
        } else {
          console.log(`   Response: ${data.substring(0,100)}...\n`);
        }
        resolve();
      });
    });
    
    req.on('error', (err) => {
      console.log(`❌ ${path} - Error: ${err.message}\n`);
      resolve();
    });
    
    req.setTimeout(5000, () => {
      console.log(`❌ ${path} - Timeout\n`);
      req.destroy();
      resolve();
    });
  });
}

async function runTests() {
  for (const endpoint of endpoints) {
    await testEndpoint(endpoint);
  }
  console.log('🎯 Tests terminés!');
}

runTests();

const http = require('http');

const BASE_URL = 'http://localhost:3000';

function testEndpoint(path) {
  return new Promise((resolve) => {
    const req = http.get(`${BASE_URL}${path}`, (res) => {
      console.log(`${path} - Status: ${res.statusCode}`);
      resolve({ path, status: res.statusCode, success: res.statusCode < 400 });
    });
    
    req.on('error', (err) => {
      console.log(`${path} - Error: ${err.message}`);
      resolve({ path, status: 0, success: false, error: err.message });
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      console.log(`${path} - Timeout`);
      resolve({ path, status: 0, success: false, error: 'Timeout' });
    });
  });
}

async function quickTest() {
  console.log('🚀 Quick CulturaPulse Test\n');
  
  const endpoints = [
    '/api/health',
    '/fr',
    '/en',
    '/api/events',
    '/about',
    '/login'
  ];
  
  const results = [];
  
  for (const endpoint of endpoints) {
    const result = await testEndpoint(endpoint);
    results.push(result);
  }
  
  const successful = results.filter(r => r.success).length;
  console.log(`\n✅ Results: ${successful}/${results.length} successful`);
  
  return results;
}

quickTest().catch(console.error);

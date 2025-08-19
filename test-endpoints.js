const http = require('http');

const testEndpoints = [
  'http://localhost:3000/api/ping',
  'http://localhost:3000/api/health',
  'http://localhost:3000/fr',
  'http://localhost:3000/en',
  'http://localhost:3000/api/events'
];

async function testUrl(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({
          url,
          status: res.statusCode,
          headers: res.headers,
          body: data.substring(0, 200) // Premières 200 chars
        });
      });
    });
    
    req.on('error', (error) => {
      resolve({
        url,
        status: 'ERROR',
        error: error.message
      });
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      resolve({
        url,
        status: 'TIMEOUT',
        error: 'Request timeout'
      });
    });
  });
}

async function runTests() {
  console.log('Testing CulturaPulse endpoints...\n');
  
  for (const url of testEndpoints) {
    const result = await testUrl(url);
    console.log(`${url}: ${result.status}`);
    if (result.error) {
      console.log(`  Error: ${result.error}`);
    } else if (result.status >= 400) {
      console.log(`  Response: ${result.body}`);
    }
    console.log('');
  }
}

runTests().catch(console.error);

const http = require('http');

function testEndpoint(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`${url}: ${res.statusCode}`);
        if (res.statusCode !== 200) {
          console.log(`Response: ${data.substring(0, 200)}...`);
        }
        resolve();
      });
    });
    req.on('error', (err) => {
      console.log(`${url}: ERROR - ${err.message}`);
      resolve();
    });
    req.setTimeout(5000, () => {
      console.log(`${url}: TIMEOUT`);
      req.destroy();
      resolve();
    });
  });
}

async function runTests() {
  console.log('Quick CulturaPulse Test\n');
  await testEndpoint('http://localhost:3000/api/ping');
  await testEndpoint('http://localhost:3000/api/health');
  await testEndpoint('http://localhost:3000/fr/test');
  console.log('\nTest complete.');
}

runTests();

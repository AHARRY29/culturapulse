const http = require('http');

function pingTest() {
  const req = http.get('http://localhost:3000/api/ping', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log(`✅ PING OK - Status: ${res.statusCode}`);
      console.log(`Response: ${data}`);
      process.exit(0);
    });
  });
  
  req.on('error', (err) => {
    console.log(`❌ PING FAIL - ${err.message}`);
    process.exit(1);
  });
  
  req.setTimeout(2000, () => {
    console.log(`❌ PING TIMEOUT`);
    req.destroy();
    process.exit(1);
  });
}

pingTest();

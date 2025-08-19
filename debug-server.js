const http = require('http');

console.log('🔧 Starting simple HTTP server test...');

const server = http.createServer((req, res) => {
  console.log(`📥 ${req.method} ${req.url}`);
  
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  if (req.url === '/api/ping') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end('{"ping":"pong","time":' + Date.now() + '}');
  } 
  else if (req.url === '/api/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end('{"status":"healthy","uptime":' + Math.floor(process.uptime()) + '}');
  }
  else if (req.url === '/api/events') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end('{"events":[],"total":0}');
  }
  else if (req.url === '/fr') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<h1>🇫🇷 Page Française</h1>');
  }
  else if (req.url === '/en') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<h1>🇬🇧 English Page</h1>');
  }
  else {
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end('{"error":"Not found"}');
  }
});

server.on('error', (err) => {
  console.error('❌ Server error:', err.message);
  process.exit(1);
});

server.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
  
  // Auto-test endpoints after 1 second
  setTimeout(() => {
    testAllEndpoints();
  }, 1000);
});

function testAllEndpoints() {
  console.log('\n🧪 Testing all endpoints...');
  
  const endpoints = ['/api/ping', '/api/health', '/api/events', '/fr', '/en'];
  let completed = 0;
  let results = [];
  
  endpoints.forEach(endpoint => {
    const req = http.get(`http://localhost:3000${endpoint}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const status = res.statusCode === 200 ? '✅' : '❌';
        console.log(`${status} ${endpoint} - ${res.statusCode}`);
        results.push({endpoint, status: res.statusCode, ok: res.statusCode === 200});
        completed++;
        
        if (completed === endpoints.length) {
          showFinalResults(results);
        }
      });
    });
    
    req.on('error', (err) => {
      console.log(`❌ ${endpoint} - ERROR: ${err.message}`);
      results.push({endpoint, status: 'ERROR', ok: false});
      completed++;
      
      if (completed === endpoints.length) {
        showFinalResults(results);
      }
    });
  });
}

function showFinalResults(results) {
  console.log('\n📊 FINAL RESULTS:');
  console.log('=================');
  
  const successful = results.filter(r => r.ok).length;
  const total = results.length;
  
  results.forEach(result => {
    const icon = result.ok ? '✅' : '❌';
    console.log(`${icon} ${result.endpoint} (${result.status})`);
  });
  
  console.log(`\n🎯 SUCCESS RATE: ${successful}/${total} endpoints working`);
  
  if (successful === total) {
    console.log('🎉 ALL ENDPOINTS ARE WORKING!');
    console.log('✨ CulturaPulse server is fully functional!');
  } else {
    console.log('⚠️ Some endpoints need attention');
  }
}

process.on('SIGINT', () => {
  console.log('\n🛑 Stopping debug session...');
  server.close();
  process.exit(0);
});

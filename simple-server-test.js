const http = require('http');

// Test simple pour voir si le port 3000 est disponible
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ 
    message: 'Simple test server works',
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  }));
});

server.listen(3000, () => {
  console.log('✅ Simple test server running on http://localhost:3000');
});

// Test automatique après 2 secondes
setTimeout(() => {
  http.get('http://localhost:3000/test', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('✅ Self-test successful:', data);
      server.close();
      process.exit(0);
    });
  }).on('error', (err) => {
    console.error('❌ Self-test failed:', err.message);
    server.close();
    process.exit(1);
  });
}, 2000);

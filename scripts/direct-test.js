const https = require('https');
const http = require('http');
const querystring = require('querystring');

// Test direct des endpoints CulturaPulse
class DirectTester {
  constructor() {
    this.baseUrl = 'http://localhost:3000';
    this.results = [];
  }

  async makeRequest(path, options = {}) {
    return new Promise((resolve) => {
      const url = `${this.baseUrl}${path}`;
      const method = options.method || 'GET';
      const body = options.body || null;
      
      const reqOptions = {
        method,
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'CulturaPulse-Tester',
          ...options.headers
        }
      };

      console.log(`Testing ${method} ${path}...`);
      
      const req = http.request(url, reqOptions, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          const result = {
            path,
            method,
            status: res.statusCode,
            headers: res.headers,
            body: data.substring(0, 500), // First 500 chars
            success: res.statusCode < 400
          };
          this.results.push(result);
          console.log(`✓ ${path} - ${res.statusCode}`);
          resolve(result);
        });
      });

      req.on('error', (err) => {
        const result = {
          path,
          method,
          status: 0,
          error: err.message,
          success: false
        };
        this.results.push(result);
        console.log(`✗ ${path} - ${err.message}`);
        resolve(result);
      });

      req.setTimeout(8000, () => {
        req.destroy();
        const result = {
          path,
          method,
          status: 0,
          error: 'Timeout',
          success: false
        };
        this.results.push(result);
        console.log(`⏱ ${path} - Timeout`);
        resolve(result);
      });

      if (body) {
        req.write(body);
      }
      req.end();
    });
  }

  async testCoreEndpoints() {
    console.log('\n=== CORE ENDPOINTS ===');
    
    await this.makeRequest('/api/health');
    await this.makeRequest('/fr');
    await this.makeRequest('/en');
    await this.makeRequest('/api/events');
    
    // Test AI recommendations
    await this.makeRequest('/api/recommendations/playlist', {
      method: 'POST',
      body: JSON.stringify({
        musicGenres: ['rap français'],
        artists: ['Orelsan']
      })
    });

    await this.makeRequest('/api/recommendations/look', {
      method: 'POST', 
      body: JSON.stringify({
        clothingStyles: ['streetwear'],
        favoriteColors: ['noir'],
        season: 'automne'
      })
    });
  }

  async testPages() {
    console.log('\n=== PAGES TEST ===');
    
    const pages = [
      '/about',
      '/contact', 
      '/login',
      '/fr/dashboard',
      '/fr/discover',
      '/fr/social',
      '/ai-test'
    ];

    for (const page of pages) {
      await this.makeRequest(page);
    }
  }

  async testSocialAPI() {
    console.log('\n=== SOCIAL API ===');
    
    await this.makeRequest('/api/social/posts');
    await this.makeRequest('/api/user/preferences');
  }

  generateSummary() {
    console.log('\n=== TEST SUMMARY ===');
    
    const total = this.results.length;
    const successful = this.results.filter(r => r.success).length;
    const failed = this.results.filter(r => !r.success).length;
    
    console.log(`Total tests: ${total}`);
    console.log(`Successful: ${successful} (${Math.round(successful/total*100)}%)`);
    console.log(`Failed: ${failed}`);
    
    if (failed > 0) {
      console.log('\nFAILED TESTS:');
      this.results.filter(r => !r.success).forEach(r => {
        console.log(`- ${r.method} ${r.path}: ${r.error || r.status}`);
      });
    }

    // Identify working features
    const workingFeatures = [];
    if (this.results.find(r => r.path === '/api/health' && r.success)) {
      workingFeatures.push('✅ Health Check');
    }
    if (this.results.find(r => r.path === '/fr' && r.success)) {
      workingFeatures.push('✅ i18n (French)');
    }
    if (this.results.find(r => r.path === '/api/recommendations/playlist' && r.success)) {
      workingFeatures.push('✅ AI Playlist Generation');
    }
    if (this.results.find(r => r.path === '/api/recommendations/look' && r.success)) {
      workingFeatures.push('✅ AI Look Generation');
    }
    if (this.results.find(r => r.path === '/api/events' && r.success)) {
      workingFeatures.push('✅ Events API');
    }

    console.log('\nWORKING FEATURES:');
    workingFeatures.forEach(f => console.log(f));
    
    return { total, successful, failed, workingFeatures };
  }

  async runFullTest() {
    console.log('🚀 Starting CulturaPulse Direct Tests');
    console.log('=====================================');
    
    await this.testCoreEndpoints();
    await this.testPages();
    await this.testSocialAPI();
    
    return this.generateSummary();
  }
}

// Run the tests
(async () => {
  const tester = new DirectTester();
  try {
    // Wait a bit for server to be ready
    console.log('Waiting for server startup...');
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const results = await tester.runFullTest();
    
    // Save results
    const fs = require('fs');
    fs.writeFileSync('./direct-test-results.json', JSON.stringify({
      timestamp: new Date().toISOString(),
      ...results,
      details: tester.results
    }, null, 2));
    
    console.log('\n📊 Results saved to direct-test-results.json');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
})();

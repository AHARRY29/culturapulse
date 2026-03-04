// Script de test complet pour CulturaPulse
// Uses Node 20+ global fetch and minimal ANSI color helpers (no external deps)
const c = {
  blue: (s) => `\x1b[34m${s}\x1b[0m`,
  cyan: (s) => `\x1b[36m${s}\x1b[0m`,
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  gray: (s) => `\x1b[90m${s}\x1b[0m`,
  white: (s) => `\x1b[37m${s}\x1b[0m`,
  magenta: (s) => `\x1b[35m${s}\x1b[0m`,
  bold: (s) => `\x1b[1m${s}\x1b[0m`,
};
const color = (name) => (s) => (c[name] ? c[name](s) : s);

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const LOCALES = ['fr', 'en', 'es', 'de', 'it'];

// Timeout config for CI stability
const DEFAULT_TIMEOUT_MS = parseInt(process.env.TEST_TIMEOUT_MS || '5000', 10);

async function fetchWithTimeout(url, options = {}, ms = DEFAULT_TIMEOUT_MS) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    return res;
  } finally {
    clearTimeout(id);
  }
}

class AppTester {
  constructor() {
    this.results = [];
    this.errors = [];
  }

  async testEndpoint(name, url, options = {}) {
    try {
      console.log(c.blue(`Testing: ${name}`));
      const response = await fetchWithTimeout(`${BASE_URL}${url}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        }
      });
      
      const status = response.status;
      const success = status >= 200 && status < 400;
      
      this.results.push({
        name,
        url,
        status,
        success
      });
      
      if (success) {
        console.log(c.green(`✓ ${name} - Status: ${status}`));
      } else {
        console.log(c.yellow(`⚠ ${name} - Status: ${status}`));
      }
      
      return { status, success, response };
    } catch (error) {
      const msg = (error && (error.name === 'AbortError' || error.code === 'ABORT_ERR'))
        ? 'Timeout'
        : (error && error.message) || 'Unknown error';
      console.log(c.red(`✗ ${name} - Error: ${msg}`));
      this.errors.push({ name, url, error: msg });
      return { status: 0, success: false, error: msg };
    }
  }

  async testPages() {
    console.log(c.cyan('\n=== Testing Pages ===\n'));
    
    // Pages publiques
    await this.testEndpoint('Homepage (FR)', '/fr');
    await this.testEndpoint('Homepage (EN)', '/en');
    await this.testEndpoint('About', '/about');
    await this.testEndpoint('Contact', '/contact');
    await this.testEndpoint('FAQ', '/faq');
    await this.testEndpoint('Privacy', '/privacy');
    await this.testEndpoint('Terms', '/terms');
    
    // Pages avec locale
    for (const locale of ['fr', 'en']) {
      await this.testEndpoint(`Dashboard (${locale})`, `/${locale}/dashboard`);
      await this.testEndpoint(`Discover (${locale})`, `/${locale}/discover`);
      await this.testEndpoint(`Social Feed (${locale})`, `/${locale}/social`);
      await this.testEndpoint(`Admin (${locale})`, `/${locale}/admin`);
    }
    
    // Pages d'authentification
    await this.testEndpoint('Login', '/login');
    await this.testEndpoint('Register', '/register');
    await this.testEndpoint('Logout', '/logout');
    await this.testEndpoint('Error', '/error');
  }

  async testAPIs() {
    console.log(c.cyan('\n=== Testing API Endpoints ===\n'));
    
    // Health check
    await this.testEndpoint('Health Check', '/api/health');
    
    // Events APIs
    await this.testEndpoint('Get Events', '/api/events');
    await this.testEndpoint('Get Event Details', '/api/events/1');
    
    // Recommendations APIs
    await this.testEndpoint('Get Playlist Recommendations', '/api/recommendations/playlist', {
      method: 'POST',
      body: JSON.stringify({ 
        mood: 'energetic',
        genre: 'electronic',
        useCache: false 
      })
    });
    
    await this.testEndpoint('Get Look Recommendations', '/api/recommendations/look', {
      method: 'POST',
      body: JSON.stringify({ 
        style: 'modern',
        occasion: 'concert',
        useCache: false 
      })
    });
    
    // Social APIs
    await this.testEndpoint('Get Social Posts', '/api/social/posts');
    
    // User Preferences
    await this.testEndpoint('Get User Preferences', '/api/user/preferences');
  }

  async testFeatures() {
    console.log(c.cyan('\n=== Testing Features ===\n'));
    
    // Test i18n
    console.log(c.blue('Testing Internationalization...'));
    for (const locale of LOCALES) {
      const result = await this.testEndpoint(`i18n - ${locale}`, `/${locale}`);
      if (result.success && result.response) {
        const text = await result.response.text();
        const hasLocale = text.includes(`"locale":"${locale}"`) || text.includes(`lang="${locale}"`);
        console.log(color(hasLocale ? 'green' : 'yellow')(
          `  ${locale}: ${hasLocale ? 'Locale detected' : 'Locale not detected'}`
        ));
      }
    }
    
    // Test AI endpoints
    console.log(c.blue('\nTesting AI Features...'));
    await this.testEndpoint('AI Test Page', '/ai-test');
    await this.testEndpoint('AI Recommendations', '/api/ai/recommendations');
  }

  async testResponsive() {
    console.log(c.cyan('\n=== Testing Responsive Design ===\n'));
    
    const viewports = [
      { name: 'Mobile', width: 375, height: 667 },
      { name: 'Tablet', width: 768, height: 1024 },
      { name: 'Desktop', width: 1920, height: 1080 }
    ];
    
    for (const viewport of viewports) {
      console.log(c.blue(`Testing ${viewport.name} viewport (${viewport.width}x${viewport.height})`));
      // Note: Real viewport testing requires browser automation
      console.log(c.gray('  Note: Full responsive testing requires browser automation'));
    }
  }

  generateReport() {
    console.log(c.cyan('\n=== Test Report ===\n'));
    
    const total = this.results.length;
    const successful = this.results.filter(r => r.success).length;
    const failed = this.results.filter(r => !r.success).length;
    const errorCount = this.errors.length;
    
    console.log(c.white('Summary:'));
    console.log(c.green(`  ✓ Successful: ${successful}/${total}`));
    if (failed > 0) {
      console.log(c.yellow(`  ⚠ Failed: ${failed}/${total}`));
    }
    if (errorCount > 0) {
      console.log(c.red(`  ✗ Errors: ${errorCount}`));
    }
    
    if (failed > 0) {
      console.log(c.yellow('\nFailed Tests:'));
      this.results.filter(r => !r.success).forEach(r => {
        console.log(c.yellow(`  - ${r.name}: Status ${r.status}`));
      });
    }
    
    if (errorCount > 0) {
      console.log(c.red('\nErrors:'));
      this.errors.forEach(e => {
        console.log(c.red(`  - ${e.name}: ${e.error}`));
      });
    }
    
    // Calculate success rate
    const successRate = Math.round((successful / total) * 100);
    console.log(c.cyan(`\nOverall Success Rate: ${successRate}%`));
    
    if (successRate === 100) {
      console.log(c.bold(c.green('\n🎉 All tests passed successfully!')));
    } else if (successRate >= 80) {
      console.log(c.bold(c.yellow('\n⚠️  Most tests passed, but some issues need attention.')));
    } else {
      console.log(c.bold(c.red('\n❌ Multiple tests failed. Please review the errors.')));
    }
    
    return {
      total,
      successful,
      failed,
      errors: errorCount,
      successRate
    };
  }

  async runAllTests() {
    console.log(c.bold(c.magenta('\n🚀 Starting CulturaPulse Comprehensive Test Suite\n')));
    console.log(c.gray('Testing URL: ' + BASE_URL));
    console.log(c.gray('Time: ' + new Date().toLocaleString()));
    console.log(c.gray('='.repeat(50)));
    
    await this.testPages();
    await this.testAPIs();
    await this.testFeatures();
    await this.testResponsive();
    
    return this.generateReport();
  }
}

// Run tests
(async () => {
  const tester = new AppTester();
  try {
    const report = await tester.runAllTests();
    
    // Save report to file
    const fs = require('fs');
    const reportPath = './test-report.json';
    fs.writeFileSync(reportPath, JSON.stringify({
      timestamp: new Date().toISOString(),
      ...report,
      results: tester.results,
      errors: tester.errors
    }, null, 2));
    
    console.log(c.gray(`\nReport saved to ${reportPath}`));
  } catch (error) {
    console.error(c.red('Test suite failed:'), error);
    process.exit(1);
  }
})();

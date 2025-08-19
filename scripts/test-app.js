// Script de test complet pour CulturaPulse
const fetch = require('node-fetch');
const chalk = require('chalk');

const BASE_URL = 'http://localhost:3000';
const LOCALES = ['fr', 'en', 'es', 'de', 'it'];

class AppTester {
  constructor() {
    this.results = [];
    this.errors = [];
  }

  async testEndpoint(name, url, options = {}) {
    try {
      console.log(chalk.blue(`Testing: ${name}`));
      const response = await fetch(`${BASE_URL}${url}`, {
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
        console.log(chalk.green(`✓ ${name} - Status: ${status}`));
      } else {
        console.log(chalk.yellow(`⚠ ${name} - Status: ${status}`));
      }
      
      return { status, success, response };
    } catch (error) {
      console.log(chalk.red(`✗ ${name} - Error: ${error.message}`));
      this.errors.push({ name, url, error: error.message });
      return { status: 0, success: false, error };
    }
  }

  async testPages() {
    console.log(chalk.cyan('\n=== Testing Pages ===\n'));
    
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
    console.log(chalk.cyan('\n=== Testing API Endpoints ===\n'));
    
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
    console.log(chalk.cyan('\n=== Testing Features ===\n'));
    
    // Test i18n
    console.log(chalk.blue('Testing Internationalization...'));
    for (const locale of LOCALES) {
      const result = await this.testEndpoint(`i18n - ${locale}`, `/${locale}`);
      if (result.success && result.response) {
        const text = await result.response.text();
        const hasLocale = text.includes(`"locale":"${locale}"`) || text.includes(`lang="${locale}"`);
        console.log(chalk[hasLocale ? 'green' : 'yellow'](
          `  ${locale}: ${hasLocale ? 'Locale detected' : 'Locale not detected'}`
        ));
      }
    }
    
    // Test AI endpoints
    console.log(chalk.blue('\nTesting AI Features...'));
    await this.testEndpoint('AI Test Page', '/ai-test');
    await this.testEndpoint('AI Recommendations', '/api/ai/recommendations');
  }

  async testResponsive() {
    console.log(chalk.cyan('\n=== Testing Responsive Design ===\n'));
    
    const viewports = [
      { name: 'Mobile', width: 375, height: 667 },
      { name: 'Tablet', width: 768, height: 1024 },
      { name: 'Desktop', width: 1920, height: 1080 }
    ];
    
    for (const viewport of viewports) {
      console.log(chalk.blue(`Testing ${viewport.name} viewport (${viewport.width}x${viewport.height})`));
      // Note: Real viewport testing requires browser automation
      console.log(chalk.gray('  Note: Full responsive testing requires browser automation'));
    }
  }

  generateReport() {
    console.log(chalk.cyan('\n=== Test Report ===\n'));
    
    const total = this.results.length;
    const successful = this.results.filter(r => r.success).length;
    const failed = this.results.filter(r => !r.success).length;
    const errorCount = this.errors.length;
    
    console.log(chalk.white('Summary:'));
    console.log(chalk.green(`  ✓ Successful: ${successful}/${total}`));
    if (failed > 0) {
      console.log(chalk.yellow(`  ⚠ Failed: ${failed}/${total}`));
    }
    if (errorCount > 0) {
      console.log(chalk.red(`  ✗ Errors: ${errorCount}`));
    }
    
    if (failed > 0) {
      console.log(chalk.yellow('\nFailed Tests:'));
      this.results.filter(r => !r.success).forEach(r => {
        console.log(chalk.yellow(`  - ${r.name}: Status ${r.status}`));
      });
    }
    
    if (errorCount > 0) {
      console.log(chalk.red('\nErrors:'));
      this.errors.forEach(e => {
        console.log(chalk.red(`  - ${e.name}: ${e.error}`));
      });
    }
    
    // Calculate success rate
    const successRate = Math.round((successful / total) * 100);
    console.log(chalk.cyan(`\nOverall Success Rate: ${successRate}%`));
    
    if (successRate === 100) {
      console.log(chalk.green.bold('\n🎉 All tests passed successfully!'));
    } else if (successRate >= 80) {
      console.log(chalk.yellow.bold('\n⚠️  Most tests passed, but some issues need attention.'));
    } else {
      console.log(chalk.red.bold('\n❌ Multiple tests failed. Please review the errors.'));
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
    console.log(chalk.magenta.bold('\n🚀 Starting CulturaPulse Comprehensive Test Suite\n'));
    console.log(chalk.gray('Testing URL: ' + BASE_URL));
    console.log(chalk.gray('Time: ' + new Date().toLocaleString()));
    console.log(chalk.gray('=' .repeat(50)));
    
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
    
    console.log(chalk.gray(`\nReport saved to ${reportPath}`));
  } catch (error) {
    console.error(chalk.red('Test suite failed:'), error);
    process.exit(1);
  }
})();

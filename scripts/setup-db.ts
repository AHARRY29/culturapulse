#!/usr/bin/env tsx

/**
 * Script d'initialisation de la base de données CulturaPulse
 * 
 * Usage:
 * npm run setup:db
 * ou
 * npx tsx scripts/setup-db.ts
 */

import { initializeDatabase } from '../src/lib/database/setup';

async function main() {
  console.log('🚀 Initialisation de CulturaPulse...\n');

  try {
    await initializeDatabase();
    console.log('\n✅ CulturaPulse est prêt à être utilisé !');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Échec de l\'initialisation:', error);
    process.exit(1);
  }
}

// Exécuter le script
main().catch((error) => {
  console.error('Erreur fatale:', error);
  process.exit(1);
});

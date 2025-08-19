// Export simple du client Redis de remplacement
export { redis } from './simple-redis';
export { cache } from '@/lib/cache/simple-cache';

// Export par défaut
import { cache as defaultCache } from '@/lib/cache/simple-cache';
export default defaultCache;

export { authOptions } from '@/lib/auth';
import { authOptions } from '@/lib/auth';

/** Compatibilité rétro — certaines routes appellent getAuthOptions() */
export function getAuthOptions() {
  return authOptions;
}

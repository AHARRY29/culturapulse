import { authOptions } from '@/app/api/auth/[...nextauth]/route';

/**
 * Helper qui renvoie authOptions avec un cast explicite en any
 * pour contourner les erreurs de typage NextAuth liées à session.strategy
 */
export const getAuthOptions = () => {
  return authOptions as any;
};

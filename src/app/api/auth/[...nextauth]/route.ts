import NextAuth from 'next-auth/next';
import { authOptions } from '@/lib/auth';

// Cast explicite en any pour éviter les erreurs de typage NextAuth
const handler = NextAuth(authOptions as any);

export { handler as GET, handler as POST };

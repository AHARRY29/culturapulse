import NextAuth from 'next-auth/next';
import type { JWT } from 'next-auth/jwt';
import type { User } from 'next-auth';

import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import DiscordProvider from 'next-auth/providers/discord';

import prisma from '@/lib/prisma';

// Configuration NextAuth pour UrbanPulse
export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mot de passe", type: "password" }
      },
      async authorize(credentials) {
        if (credentials?.email === "demo@urbanpulse.fr" && credentials?.password === "demopwd123") {
          return {
            id: "1", 
            name: "Utilisateur Demo",
            email: "demo@urbanpulse.fr",
            image: "/assets/images/avatar-placeholder.jpg",
            role: "user", 
          } as User; // User est étendu via next-auth.d.ts
        }
        return null;
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code"
        }
      }
    }),
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID || "",
      clientSecret: process.env.DISCORD_CLIENT_SECRET || ""
    })
  ],
  pages: {
    signIn: '/login',
    signOut: '/logout',
    error: '/error',
    newUser: '/register'
  },
  session: {
    // Force le typage de strategy à "jwt" pour correspondre au type union attendu
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },
  callbacks: {
    async jwt({ token, user }: { token: JWT; user: any }) {
      // Lors de la connexion initiale, l'objet `user` est disponible.
      // On transfère toutes ses propriétés (par défaut et personnalisées) au token.
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.picture = user.image; // `image` sur User devient `picture` sur JWT
        token.role = user.role;
        token.subscriptionStatus = user.subscriptionStatus;
        token.subscriptionTier = user.subscriptionTier;
        token.isBetaTester = user.isBetaTester;
      }
      return token;
    },
    async session({ session, token }: { session: any; token: JWT }) {
      // On reconstruit l'objet `user` de la session à partir des informations du token.
      // C'est l'approche la plus robuste pour garantir que tous les types étendus sont appliqués.
      if (session.user) {
        session.user = {
          id: token.id as string,
          name: token.name as string,
          email: token.email as string,
          image: token.picture as string | undefined, // `picture` sur JWT devient `image` sur Session
          role: token.role as string | undefined,
          subscriptionStatus: token.subscriptionStatus as string | undefined,
          subscriptionTier: token.subscriptionTier as string | undefined,
          isBetaTester: token.isBetaTester as boolean | undefined,
        };
      }
      return session;
    }
  },
  secret: process.env.NEXTAUTH_SECRET || "default_secret_for_development",
};

// Cast explicite en any pour éviter les erreurs de typage NextAuth
const handler = NextAuth(authOptions as any);

export { handler as GET, handler as POST };

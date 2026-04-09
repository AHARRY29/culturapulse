import { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import DiscordProvider from "next-auth/providers/discord";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "./prisma";
import { JWT } from "next-auth/jwt";
import { compare } from "bcrypt";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma as any),
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Mot de passe', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email
          }
        });

        // Le schéma a été mis à jour, mais les types peuvent ne pas être encore régénérés
        // On utilise un cast pour éviter les erreurs TypeScript
        const userWithPassword = user as any;
        
        if (!userWithPassword || !userWithPassword.hashedPassword) {
          return null;
        }

        // Comparaison sécurisée du mot de passe
        const isCorrectPassword = await compare(credentials.password, userWithPassword.hashedPassword);

        if (!isCorrectPassword) {
          return null;
        }

        // Cast to NextAuth User — Prisma User has string|null, NextAuth expects string|undefined
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return user as any;
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID || "",
      clientSecret: process.env.DISCORD_CLIENT_SECRET || "",
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID || "",
      clientSecret: process.env.GITHUB_SECRET || "",
    }),
  ],
  pages: {
    signIn: "/auth/login",
    signOut: "/logout",
    error: "/error",
    newUser: "/register",
  },
  session: {
    strategy: "jwt" as const,
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },
  callbacks: {
    async jwt({ token, user }: { token: JWT; user: any }) {
      // Lors de la connexion initiale, l'objet `user` est disponible.
      // On transfère toutes ses propriétés au token.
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
      // Reconstruct l'objet `user` de la session à partir des informations du token.
      if (session.user) {
        session.user = {
          id: token.id as string,
          name: token.name as string,
          email: token.email as string,
          image: token.picture as string | undefined,
          role: token.role as string | undefined,
          subscriptionStatus: token.subscriptionStatus as string | undefined,
          subscriptionTier: token.subscriptionTier as string | undefined,
          isBetaTester: token.isBetaTester as boolean | undefined,
        };
      }
      return session;
    }
  },
  secret: process.env.NEXTAUTH_SECRET || "dev_secret_change_me"
};

// Augment next-auth types
// Les types NextAuth sont maintenant étendus dans src/types/next-auth.d.ts

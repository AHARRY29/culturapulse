'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { UserPlus, Github, Eye, EyeOff, Loader2, CheckCircle } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || 'fr';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || 'Une erreur est survenue.');
      return;
    }

    setSuccess(true);

    // Auto sign-in after registration
    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    if (!result?.error) {
      router.push(`/${locale}/discover`);
      router.refresh();
    } else {
      // Registration succeeded but auto-login failed — redirect to login
      setTimeout(() => router.push(`/${locale}/auth/login`), 1500);
    }
  };

  const handleOAuth = async (provider: string) => {
    setOauthLoading(provider);
    await signIn(provider, { callbackUrl: `/${locale}/discover` });
  };

  if (success) {
    return (
      <div className="min-h-screen bg-charbon flex items-center justify-center px-4">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-neon mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Compte créé !</h2>
          <p className="text-pur/60">Connexion en cours...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-charbon flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href={`/${locale}/`} className="inline-block">
            <span className="font-montserrat text-3xl font-bold">
              <span className="text-white">Cultura</span>
              <span className="text-neon">Pulse</span>
            </span>
          </Link>
          <h1 className="mt-4 text-xl font-semibold text-white">Rejoignez la communauté</h1>
          <p className="mt-1 text-sm text-pur/60">
            Déjà membre ?{' '}
            <Link href={`/${locale}/auth/login`} className="text-neon hover:text-teal-300 transition-colors">
              Se connecter
            </Link>
          </p>
        </div>

        <div className="bg-secondaire rounded-2xl border border-white/5 p-8 shadow-2xl">
          {/* OAuth Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => handleOAuth('google')}
              disabled={!!oauthLoading}
              className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-all disabled:opacity-50"
            >
              {oauthLoading === 'google' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              )}
              S&apos;inscrire avec Google
            </button>

            <button
              onClick={() => handleOAuth('github')}
              disabled={!!oauthLoading}
              className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-all disabled:opacity-50"
            >
              {oauthLoading === 'github' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Github className="w-4 h-4" />
              )}
              S&apos;inscrire avec GitHub
            </button>
          </div>

          {/* Separator */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-secondaire text-pur/40">ou avec votre email</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg px-4 py-3">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-xs font-medium text-pur/60 mb-1.5">
                Nom complet
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-charbon border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-pur/30 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/30 transition-all"
                placeholder="Jean Dupont"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-medium text-pur/60 mb-1.5">
                Adresse email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-charbon border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-pur/30 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/30 transition-all"
                placeholder="vous@exemple.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-pur/60 mb-1.5">
                Mot de passe <span className="text-pur/30">(8 caractères min.)</span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-charbon border border-white/10 rounded-xl px-4 py-2.5 pr-10 text-white text-sm placeholder-pur/30 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/30 transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-pur/40 hover:text-pur/70"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {/* Password strength indicator */}
              {password.length > 0 && (
                <div className="flex gap-1 mt-2">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        password.length >= (i + 1) * 3
                          ? password.length >= 12 ? 'bg-neon' : password.length >= 8 ? 'bg-yellow-400' : 'bg-red-500'
                          : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-neon to-teal-500 hover:from-neon hover:to-purple-500 text-charbon font-semibold py-2.5 rounded-xl transition-all duration-300 disabled:opacity-70 mt-2"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <UserPlus className="w-4 h-4" />
              )}
              {loading ? 'Création...' : 'Créer mon compte'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-pur/30">
            En créant un compte, vous acceptez nos{' '}
            <Link href={`/${locale}/terms`} className="text-neon/70 hover:text-neon">CGU</Link>
            {' '}et notre{' '}
            <Link href={`/${locale}/privacy`} className="text-neon/70 hover:text-neon">politique de confidentialité</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

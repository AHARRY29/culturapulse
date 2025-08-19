import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Register() {
  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold mb-2 text-pur">Rejoins UrbanPulse</h1>
      <p className="text-pur/70 mb-8">
        Crée ton compte pour découvrir des playlists et looks personnalisés.
      </p>

      {/* Social Sign Up */}
      <div className="flex flex-col space-y-3 mb-6">
        <button className="flex items-center justify-center w-full bg-secondaire hover:bg-secondaire/80 text-pur py-2.5 px-4 rounded-lg transition-all">
          <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
            <path
              fill="white"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#4285F4"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#34A853"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#FBBC05"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
            <path fill="none" d="M1 1h22v22H1z" />
          </svg>
          Continuer avec Google
        </button>

        <button className="flex items-center justify-center w-full bg-[#5865F2] hover:bg-[#5865F2]/90 text-white py-2.5 px-4 rounded-lg transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="mr-3" viewBox="0 0 16 16">
            <path d="M13.545 2.907a13.227 13.227 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.19 12.19 0 0 0-3.658 0 8.258 8.258 0 0 0-.412-.833.051.051 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.041.041 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032c.001.014.01.028.021.037a13.276 13.276 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019c.308-.42.582-.863.818-1.329a.05.05 0 0 0-.01-.059.051.051 0 0 0-.018-.011 8.875 8.875 0 0 1-1.248-.595.05.05 0 0 1-.02-.066.051.051 0 0 1 .015-.019c.084-.063.168-.129.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.052.052 0 0 1 .053.007c.08.066.164.132.248.195a.051.051 0 0 1-.004.085 8.254 8.254 0 0 1-1.249.594.05.05 0 0 0-.03.03.052.052 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.235 13.235 0 0 0 4.001-2.02.049.049 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.034.034 0 0 0-.02-.019Zm-8.198 7.307c-.789 0-1.438-.724-1.438-1.612 0-.889.637-1.613 1.438-1.613.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612Zm5.316 0c-.788 0-1.438-.724-1.438-1.612 0-.889.637-1.613 1.438-1.613.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612Z"/>
          </svg>
          Continuer avec Discord
        </button>
      </div>

      {/* Separator */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-secondaire/50"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-charbon text-pur/50">ou avec email</span>
        </div>
      </div>

      {/* Email Sign Up Form */}
      <form className="space-y-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-pur/90 mb-1">
            Adresse email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="w-full px-4 py-2.5 bg-secondaire border border-secondaire/50 text-pur rounded-lg focus:ring-2 focus:ring-neon/50 focus:border-neon outline-none transition-all"
            placeholder="ton-email@exemple.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-pur/90 mb-1">
            Mot de passe
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            className="w-full px-4 py-2.5 bg-secondaire border border-secondaire/50 text-pur rounded-lg focus:ring-2 focus:ring-neon/50 focus:border-neon outline-none transition-all"
            placeholder="Minimum 8 caractères"
          />
          <p className="mt-1 text-xs text-pur/50">
            8 caractères minimum avec au moins 1 chiffre
          </p>
        </div>

        <div>
          <label htmlFor="password-confirm" className="block text-sm font-medium text-pur/90 mb-1">
            Confirmer le mot de passe
          </label>
          <input
            id="password-confirm"
            name="password-confirm"
            type="password"
            autoComplete="new-password"
            required
            className="w-full px-4 py-2.5 bg-secondaire border border-secondaire/50 text-pur rounded-lg focus:ring-2 focus:ring-neon/50 focus:border-neon outline-none transition-all"
          />
        </div>

        <div className="flex items-center">
          <input
            id="terms"
            name="terms"
            type="checkbox"
            required
            className="h-4 w-4 text-neon border-secondaire/50 focus:ring-neon/50 bg-secondaire rounded"
          />
          <label htmlFor="terms" className="ml-2 block text-sm text-pur/70">
            J'accepte les{' '}
            <Link href="/terms" className="text-neon hover:underline">
              conditions d'utilisation
            </Link>{' '}
            et la{' '}
            <Link href="/privacy" className="text-neon hover:underline">
              politique de confidentialité
            </Link>
          </label>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center bg-neon text-charbon font-semibold py-2.5 px-4 rounded-lg hover:bg-neon/90 transition-all"
        >
          Créer mon compte
          <ArrowRight size={18} className="ml-2" />
        </button>
      </form>

      {/* Login link */}
      <p className="mt-8 text-center text-sm text-pur/70">
        Déjà un compte ?{' '}
        <Link href="/login" className="text-neon hover:underline font-medium">
          Se connecter
        </Link>
      </p>
      
      {/* Beta note */}
      <div className="mt-8 p-3 bg-secondaire/30 border border-secondaire/50 rounded-lg text-sm text-pur/80">
        <p className="text-center">
          <span className="bg-neon/20 text-neon text-xs px-2 py-0.5 rounded-full mr-1">BETA</span>
          UrbanPulse est actuellement en bêta fermée. Les inscriptions sont limitées.
        </p>
      </div>
    </div>
  );
}

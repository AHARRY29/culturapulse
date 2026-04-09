'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AlertTriangleIcon, ArrowLeftIcon } from 'lucide-react';

function ErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  const getErrorMessage = (error: string | null) => {
    switch (error) {
      case 'Configuration':
        return 'Erreur de configuration du service d\'authentification.';
      case 'AccessDenied':
        return 'Accès refusé. Vous n\'avez pas les permissions nécessaires.';
      case 'Verification':
        return 'Le token de vérification est invalide ou expiré.';
      case 'Default':
      default:
        return 'Une erreur d\'authentification est survenue. Veuillez réessayer.';
    }
  };

  return (
    <div className="min-h-screen bg-charbon flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-secondaire rounded-lg shadow-xl p-8">
        <div className="text-center">
          <AlertTriangleIcon className="mx-auto h-16 w-16 text-orange-500 mb-6" />
          <h1 className="text-2xl font-bold text-pur mb-4">
            Erreur d'authentification
          </h1>
          <p className="text-pur/70 mb-8">
            {getErrorMessage(error)}
          </p>
          
          <div className="space-y-4">
            <Link
              href="/login"
              className="w-full bg-neon text-charbon font-semibold py-3 px-4 rounded-lg hover:bg-neon/90 transition-all inline-flex items-center justify-center"
            >
              Retour à la connexion
            </Link>
            
            <Link
              href="/"
              className="w-full bg-transparent border border-pur/20 text-pur font-medium py-3 px-4 rounded-lg hover:bg-pur/5 transition-all inline-flex items-center justify-center"
            >
              <ArrowLeftIcon size={16} className="mr-2" />
              Retour à l'accueil
            </Link>
          </div>

          {error && (
            <div className="mt-6 p-3 bg-orange-500/10 border border-orange-500/20 rounded text-xs text-orange-300">
              Code d'erreur: {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AuthErrorPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-charbon flex items-center justify-center">
        <div className="animate-pulse text-white/50">Chargement...</div>
      </div>
    }>
      <ErrorContent />
    </Suspense>
  );
}

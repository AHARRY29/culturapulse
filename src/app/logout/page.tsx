'use client';

import { signOut } from 'next-auth/react';
import { LogOutIcon } from 'lucide-react';

export default function LogoutPage() {
  // Déconnexion automatique au clic
  const handleLogout = () => {
    signOut({ callbackUrl: '/' });
  };
  
  // Auto logout après un court délai
  setTimeout(() => {
    signOut({ callbackUrl: '/' });
  }, 1000);

  return (
    <div className="min-h-screen bg-charbon flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-secondaire rounded-lg shadow-xl p-8">
        <div className="text-center">
          <LogOutIcon className="mx-auto h-16 w-16 text-neon mb-6 animate-pulse" />
          <h1 className="text-2xl font-bold text-pur mb-4">
            Déconnexion en cours...
          </h1>
          <p className="text-pur/70">
            Vous allez être redirigé vers l'accueil dans un instant.
          </p>
          
          <div className="mt-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon mx-auto"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

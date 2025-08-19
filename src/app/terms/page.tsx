import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Conditions d\'Utilisation - UrbanPulse',
  description: 'Conditions générales d\'utilisation de la plateforme UrbanPulse',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Conditions d'Utilisation</h1>
        <p className="text-lg mb-8">Cette page est en cours de construction.</p>
        <p className="mb-4">En utilisant UrbanPulse, vous acceptez de respecter nos conditions d'utilisation.</p>
      </div>
    </div>
  );
}

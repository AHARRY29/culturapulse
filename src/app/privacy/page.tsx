import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Politique de Confidentialité - UrbanPulse',
  description: 'Politique de confidentialité et protection des données personnelles sur UrbanPulse',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Politique de Confidentialité</h1>
        <p className="text-lg mb-8">Cette page est en cours de construction.</p>
        <p className="mb-4">UrbanPulse s'engage à protéger vos données personnelles et votre vie privée.</p>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Confidentialité — CulturaPulse',
  description: 'Politique de confidentialité de CulturaPulse.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12 max-w-3xl prose prose-invert">
        <h1 className="text-3xl font-bold mb-6 text-white">Politique de Confidentialité</h1>
        <p className="text-white/70">Dernière mise à jour : mars 2025</p>
        <p className="text-white/70 mt-4">CulturaPulse collecte uniquement les données nécessaires au fonctionnement de la plateforme. Vos données ne sont jamais vendues à des tiers.</p>
        <h2 className="text-xl font-semibold text-white mt-8 mb-3">Données collectées</h2>
        <ul className="text-white/70 space-y-2 list-disc list-inside">
          <li>Adresse email et nom (authentification)</li>
          <li>Préférences musicales et mode (recommandations IA)</li>
          <li>Activité sur la plateforme (amélioration du service)</li>
        </ul>
        <h2 className="text-xl font-semibold text-white mt-8 mb-3">Vos droits (RGPD)</h2>
        <p className="text-white/70">Vous pouvez accéder, modifier ou supprimer vos données à tout moment depuis les paramètres de votre compte ou en nous contactant à <a href="mailto:privacy@culturapulse.com" className="text-violet-400">privacy@culturapulse.com</a>.</p>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import { Shield, Lock, Eye, Database, Trash2, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Confidentialité | Worldwide Cultural Heritage',
  description: 'Politique de confidentialité de Worldwide Cultural Heritage — vos données vous appartiennent.',
};

export default function PrivacyPage() {
  const sections = [
    {
      icon: Database,
      title: 'Données collectées',
      content: 'Nous collectons uniquement les informations nécessaires à votre expérience : adresse email, nom d\'affichage, et vos préférences culturelles (genres musicaux, styles mode). Aucune donnée de localisation en temps réel. Aucun suivi de comportement hors de notre plateforme.',
    },
    {
      icon: Eye,
      title: 'Utilisation des données',
      content: 'Vos données servent exclusivement à personnaliser vos recommandations culturelles et à améliorer notre service. Nous n\'utilisons pas vos données pour de la publicité ciblée. Nous ne revendons jamais vos informations à des tiers.',
    },
    {
      icon: Lock,
      title: 'Sécurité',
      content: 'Vos mots de passe sont hashés avec bcrypt (12 rounds). Les communications sont chiffrées en TLS 1.3. Nos bases de données sont hébergées sur Neon (PostgreSQL) avec chiffrement au repos. Tokens d\'authentification JWT signés avec NEXTAUTH_SECRET.',
    },
    {
      icon: Shield,
      title: 'Vos droits (RGPD)',
      content: 'Vous avez le droit d\'accéder à toutes vos données, de les corriger, de les exporter en format JSON, et de demander leur suppression définitive. Ces actions sont disponibles dans votre profil ou en nous contactant.',
    },
    {
      icon: Database,
      title: 'Cookies',
      content: 'Nous utilisons uniquement des cookies essentiels au fonctionnement (session d\'authentification NextAuth). Pas de cookies analytiques tiers. Pas de tracking publicitaire. Pas de cookies de profilage.',
    },
    {
      icon: Mail,
      title: 'Contact DPO',
      content: 'Pour toute question relative à vos données personnelles, contactez notre Délégué à la Protection des Données : privacy@culturapulse.com — Réponse garantie sous 72h.',
    },
  ];

  return (
    <div className="min-h-screen bg-charbon pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-neon/10 border border-neon/20 rounded-full px-4 py-1.5 mb-6 text-neon text-sm">
            <Shield className="w-4 h-4" />
            RGPD Compliant
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Politique de Confidentialité</h1>
          <p className="text-pur/60">Dernière mise à jour : Mars 2026</p>
          <p className="text-pur/60 mt-3 text-sm">
            Chez Worldwide Cultural Heritage, la vie privée est une valeur, pas une case à cocher.
          </p>
        </div>

        <div className="space-y-4">
          {sections.map(({ icon: Icon, title, content }) => (
            <div key={title} className="bg-secondaire rounded-2xl border border-white/5 p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-neon" />
                </div>
                <div>
                  <h2 className="text-white font-semibold mb-2">{title}</h2>
                  <p className="text-pur/60 text-sm leading-relaxed">{content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-neon/5 border border-neon/10 rounded-2xl p-6 text-center">
          <Trash2 className="w-8 h-8 text-neon/50 mx-auto mb-3" />
          <h3 className="text-white font-semibold mb-2">Supprimer mon compte</h3>
          <p className="text-pur/50 text-sm mb-4">
            Vous pouvez supprimer votre compte et toutes vos données à tout moment depuis les paramètres de votre profil. La suppression est définitive et immédiate.
          </p>
          <a href="mailto:privacy@culturapulse.com" className="text-neon text-sm hover:text-teal-300 transition-colors">
            privacy@culturapulse.com
          </a>
        </div>
      </div>
    </div>
  );
}

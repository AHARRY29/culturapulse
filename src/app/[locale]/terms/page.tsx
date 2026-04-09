import type { Metadata } from 'next';
import { FileText, Users, Ban, AlertCircle, Scale, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'CGU | Worldwide Cultural Heritage',
  description: 'Conditions Générales d\'Utilisation de Worldwide Cultural Heritage.',
};

export default function TermsPage() {
  const sections = [
    {
      icon: Users,
      title: '1. Acceptation des CGU',
      content: 'En utilisant Worldwide Cultural Heritage, vous acceptez ces conditions. Si vous n\'acceptez pas, vous ne devez pas utiliser nos services. Ces CGU peuvent être mises à jour ; vous serez notifié par email des changements substantiels.',
    },
    {
      icon: FileText,
      title: '2. Utilisation du Service',
      content: 'Worldwide Cultural Heritage est une plateforme de découverte culturelle. Vous pouvez créer un compte, partager du contenu, interagir avec la communauté et utiliser nos recommandations IA. Votre compte est personnel et non transférable. Vous êtes responsable de sa sécurité.',
    },
    {
      icon: Ban,
      title: '3. Contenu Interdit',
      content: 'Il est interdit de publier du contenu discriminatoire, haineux, violent, sexuellement explicite, ou portant atteinte aux droits d\'auteur. Sont également interdits : le spam, l\'usurpation d\'identité, le scraping automatisé, et toute tentative de compromettre la sécurité de la plateforme.',
    },
    {
      icon: FileText,
      title: '4. Propriété Intellectuelle',
      content: 'Le contenu que vous publiez vous appartient. Vous accordez à Worldwide Cultural Heritage une licence non-exclusive pour l\'afficher sur notre plateforme. Le nom Worldwide Cultural Heritage, le logo et les algorithmes sont la propriété exclusive de Worldwide Cultural Heritage SAS.',
    },
    {
      icon: AlertCircle,
      title: '5. Limitation de Responsabilité',
      content: 'Worldwide Cultural Heritage est fourni "en l\'état". Nous ne garantissons pas une disponibilité 100% du service. Nous ne sommes pas responsables des contenus générés par les utilisateurs ni des recommandations IA qui restent des suggestions.',
    },
    {
      icon: Scale,
      title: '6. Droit Applicable',
      content: 'Ces CGU sont régies par le droit français. Tout litige sera soumis à la juridiction compétente du Tribunal de Commerce de Paris. En cas de litige, une tentative de résolution amiable sera préalablement tentée.',
    },
  ];

  return (
    <div className="min-h-screen bg-charbon pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6 text-pur/60 text-sm">
            <FileText className="w-4 h-4" />
            Légal
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Conditions Générales d&apos;Utilisation</h1>
          <p className="text-pur/60">Version en vigueur depuis le 1er janvier 2026</p>
        </div>

        <div className="space-y-4">
          {sections.map(({ icon: Icon, title, content }) => (
            <div key={title} className="bg-secondaire rounded-2xl border border-white/5 p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-pur/50" />
                </div>
                <div>
                  <h2 className="text-white font-semibold mb-2">{title}</h2>
                  <p className="text-pur/60 text-sm leading-relaxed">{content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-pur/40 text-sm">
            Questions ? {' '}
            <a href="mailto:legal@culturapulse.com" className="text-neon hover:text-teal-300 transition-colors">
              legal@culturapulse.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

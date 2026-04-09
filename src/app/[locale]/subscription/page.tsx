import type { Metadata } from 'next';
import Link from 'next/link';
import { Sparkles, Check, Zap, Globe, Music, Shirt, Users, Crown } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Abonnement VIP | Worldwide Cultural Heritage',
  description: 'Débloquez toutes les fonctionnalités premium de Worldwide Cultural Heritage avec l\'abonnement VIP.',
};

interface Props { params: { locale: string } }

export default function SubscriptionPage({ params: { locale } }: Props) {
  const plans = [
    {
      name: 'Gratuit',
      price: '0€',
      period: '/mois',
      description: 'L\'essentiel pour explorer',
      color: 'border-white/10',
      badge: null,
      features: [
        'Accès aux événements publics',
        'Feed social en lecture',
        '5 recommandations IA / jour',
        'Profil basique',
        '30 langues disponibles',
      ],
      cta: 'Continuer gratuitement',
      href: `/${locale}/discover`,
      ctaStyle: 'border border-white/20 text-white hover:bg-white/5',
    },
    {
      name: 'VIP',
      price: '9,99€',
      period: '/mois',
      description: 'L\'expérience culturelle complète',
      color: 'border-neon/30',
      badge: 'Populaire',
      features: [
        'Tout le plan Gratuit',
        'Recommandations IA illimitées',
        'Playlists IA sauvegardées',
        'Looks IA en PDF',
        'Badge VIP sur le profil',
        'Accès anticipé aux événements',
        'Statistiques de profil avancées',
        'Support prioritaire',
      ],
      cta: 'Passer VIP',
      href: `/${locale}/subscription/checkout`,
      ctaStyle: 'bg-gradient-to-r from-neon to-teal-500 hover:from-neon hover:to-purple-500 text-charbon font-bold shadow-lg shadow-neon/20',
    },
    {
      name: 'Créateur',
      price: '24,99€',
      period: '/mois',
      description: 'Pour les artistes et créateurs',
      color: 'border-purple-500/30',
      badge: null,
      features: [
        'Tout le plan VIP',
        'Monétisation de contenu',
        'Page créateur dédiée',
        'Analytics audience détaillées',
        'Outils de collaboration',
        'API accès direct',
        'Co-branding possible',
      ],
      cta: 'Devenir Créateur',
      href: `/${locale}/subscription/checkout?plan=creator`,
      ctaStyle: 'border border-purple-500/50 text-purple-300 hover:bg-purple-500/10',
    },
  ];

  const faq = [
    { q: 'Comment fonctionne l\'abonnement VIP ?', a: 'L\'abonnement est mensuel et sans engagement. Vous pouvez annuler à tout moment depuis votre profil. Le paiement est sécurisé via Stripe.' },
    { q: 'Puis-je essayer VIP gratuitement ?', a: '14 jours d\'essai gratuit sont offerts pour tout premier abonnement VIP. Aucune carte bancaire requise pendant l\'essai.' },
    { q: 'Que se passe-t-il si j\'annule ?', a: 'Vous gardez l\'accès VIP jusqu\'à la fin de la période payée. Ensuite, votre compte revient automatiquement au plan Gratuit.' },
    { q: 'Les paiements sont-ils sécurisés ?', a: 'Oui, tous les paiements passent par Stripe, le standard de l\'industrie. Worldwide Cultural Heritage ne stocke jamais vos informations bancaires.' },
  ];

  return (
    <div className="min-h-screen bg-charbon pt-20 pb-16">
      {/* Hero */}
      <section className="relative py-16 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-neon/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-neon/20 to-purple-500/20 border border-neon/20 rounded-full px-4 py-1.5 mb-6 text-neon text-sm">
            <Crown className="w-4 h-4" />
            Abonnements Worldwide Cultural Heritage
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Débloquez votre{' '}
            <span className="bg-gradient-to-r from-neon to-teal-400 bg-clip-text text-transparent">expérience culturelle</span>
          </h1>
          <p className="text-pur/60 text-lg">Sans publicité. Sans tracking. Juste de la culture, amplifiée.</p>
        </div>
      </section>

      {/* Plans */}
      <section className="max-w-5xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-secondaire rounded-2xl border ${plan.color} p-6 flex flex-col ${
                plan.badge ? 'ring-1 ring-neon/20 shadow-xl shadow-neon/5' : ''
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-neon to-teal-400 text-charbon text-xs font-bold px-4 py-1 rounded-full">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <p className="text-pur/60 text-sm font-medium">{plan.name}</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-pur/40 text-sm">{plan.period}</span>
                </div>
                <p className="text-pur/50 text-sm mt-2">{plan.description}</p>
              </div>

              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-pur/70">
                    <Check className="w-4 h-4 text-neon shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl transition-all duration-300 text-sm ${plan.ctaStyle}`}
              >
                {plan.badge && <Sparkles className="w-4 h-4" />}
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Features highlight */}
      <section className="max-w-4xl mx-auto px-6 mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Ce que vous débloquez avec VIP</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Zap, label: 'IA illimitée', desc: 'Playlists et looks sans limite' },
            { icon: Globe, label: '195+ cultures', desc: 'Accès complet à toutes les cultures' },
            { icon: Music, label: 'Playlists sauvées', desc: 'Exportez et partagez' },
            { icon: Users, label: 'Communauté VIP', desc: 'Accès aux groupes exclusifs' },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="bg-secondaire rounded-2xl border border-neon/10 p-4 text-center">
              <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5 text-neon" />
              </div>
              <p className="text-white font-medium text-sm">{label}</p>
              <p className="text-pur/50 text-xs mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Questions fréquentes</h2>
        <div className="space-y-3">
          {faq.map(({ q, a }) => (
            <div key={q} className="bg-secondaire rounded-2xl border border-white/5 p-5">
              <h3 className="text-white font-semibold text-sm mb-2">{q}</h3>
              <p className="text-pur/60 text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

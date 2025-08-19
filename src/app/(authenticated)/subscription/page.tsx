import { CheckCircle2, Sparkles, Star, Infinity, Lock, CheckCheck, ChevronRight } from 'lucide-react';

export default function SubscriptionPage() {
  return (
    <div className="min-h-screen bg-charbon pb-16">
      {/* En-tête */}
      <div className="bg-secondaire py-12 mb-10">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-neon/20 rounded-full p-3">
              <Sparkles size={32} className="text-neon" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-pur mb-3">Passe au niveau supérieur</h1>
          <p className="text-pur/70 max-w-xl mx-auto">
            Deviens membre VIP et accède à des fonctionnalités exclusives pour maximiser ton expérience UrbanPulse
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Comparaison des plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          {/* Plan gratuit */}
          <div className="bg-secondaire/80 rounded-xl overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-bold text-pur mb-1">Plan Gratuit</h2>
              <p className="text-pur/70 text-sm mb-4">Découvre les bases</p>
              
              <div className="flex items-baseline mb-6">
                <span className="text-3xl font-bold text-pur">0€</span>
                <span className="text-pur/50 ml-1">/mois</span>
              </div>
              
              <button className="w-full py-2.5 px-4 rounded-lg border border-pur/20 text-pur/80 mb-6">
                Plan actuel
              </button>
              
              <div className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-pur/50 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur/80">Recommandations hebdomadaires</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-pur/50 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur/80">2 refresh IA par jour</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-pur/50 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur/80">Profil de base</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-pur/50 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur/80">Accès au feed communautaire</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Plan VIP */}
          <div className="bg-secondaire rounded-xl overflow-hidden relative transform md:scale-105 border-2 border-neon">
            <div className="absolute top-0 right-0 bg-neon text-charbon text-xs font-medium py-1 px-3 rounded-bl-lg">
              POPULAIRE
            </div>
            <div className="p-6">
              <div className="flex items-center mb-1">
                <h2 className="text-xl font-bold text-pur">Plan VIP</h2>
                <Star size={16} className="text-neon fill-neon ml-2" />
              </div>
              <p className="text-pur/70 text-sm mb-4">L'expérience complète</p>
              
              <div className="flex items-baseline mb-6">
                <span className="text-3xl font-bold text-neon">5€</span>
                <span className="text-pur/50 ml-1">/mois</span>
              </div>
              
              <button className="w-full py-2.5 px-4 rounded-lg bg-neon hover:bg-neon/90 text-charbon font-medium transition-all mb-6">
                S'abonner maintenant
              </button>
              
              <div className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-neon mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur">Recommandations quotidiennes</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-neon mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur">Refresh IA illimités</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-neon mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur">Filtres avancés de préférences</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-neon mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur">Contenu exclusif</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-neon mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur">Accès Discord premium</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-neon mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur">Nouvelles fonctionnalités en avant-première</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-neon mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur">Support prioritaire</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Plan Creator */}
          <div className="bg-secondaire/80 rounded-xl overflow-hidden">
            <div className="p-6">
              <div className="flex items-center mb-1">
                <h2 className="text-xl font-bold text-pur">Plan Creator</h2>
                <Infinity size={16} className="text-purple-400 ml-2" />
              </div>
              <p className="text-pur/70 text-sm mb-4">Pour les influenceurs</p>
              
              <div className="flex items-baseline mb-6">
                <span className="text-3xl font-bold text-pur">15€</span>
                <span className="text-pur/50 ml-1">/mois</span>
              </div>
              
              <button className="w-full py-2.5 px-4 rounded-lg border border-pur/20 bg-secondaire/50 hover:bg-secondaire text-pur transition-all mb-6">
                Bientôt disponible
                <Lock size={14} className="inline-block ml-1" />
              </button>
              
              <div className="space-y-3">
                <div className="flex items-start">
                  <CheckCheck size={18} className="text-purple-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur/80">Tout ce qui est inclus dans le plan VIP</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-purple-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur/80">Publication de contenu original</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-purple-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur/80">Analytics et statistiques</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-purple-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur/80">Mise en avant sur la plateforme</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 size={18} className="text-purple-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-pur/80">Programme d'affiliation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* FAQ */}
        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="text-2xl font-bold text-pur mb-8 text-center">Questions fréquentes</h2>
          
          <div className="space-y-6">
            <div className="bg-secondaire rounded-lg p-6">
              <h3 className="text-lg font-medium text-pur mb-2">Comment fonctionne la facturation ?</h3>
              <p className="text-pur/70">
                La facturation est mensuelle et automatique. Tu peux annuler à tout moment depuis ton profil. 
                Aucun engagement de durée n'est requis.
              </p>
            </div>
            
            <div className="bg-secondaire rounded-lg p-6">
              <h3 className="text-lg font-medium text-pur mb-2">Quels moyens de paiement sont acceptés ?</h3>
              <p className="text-pur/70">
                Nous acceptons les cartes de crédit (Visa, Mastercard, American Express), ainsi que Apple Pay et Google Pay.
              </p>
            </div>
            
            <div className="bg-secondaire rounded-lg p-6">
              <h3 className="text-lg font-medium text-pur mb-2">Puis-je changer de plan ?</h3>
              <p className="text-pur/70">
                Oui, tu peux changer de plan à tout moment. La facturation sera ajustée au prorata pour le reste du mois.
              </p>
            </div>
            
            <div className="bg-secondaire rounded-lg p-6">
              <h3 className="text-lg font-medium text-pur mb-2">Y a-t-il une période d'essai ?</h3>
              <p className="text-pur/70">
                Oui, nous offrons 7 jours d'essai gratuit pour le plan VIP. Tu peux annuler à tout moment pendant cette période sans être facturé.
              </p>
            </div>
          </div>
        </div>
        
        {/* CTA final */}
        <div className="bg-gradient-to-r from-neon/20 to-purple-500/20 rounded-xl p-8 max-w-3xl mx-auto mt-16">
          <div className="text-center">
            <h3 className="text-xl font-bold text-pur mb-3">Prêt à améliorer ton expérience ?</h3>
            <p className="text-pur/70 mb-6 max-w-lg mx-auto">
              Avec seulement 5€ par mois, débloquer toutes les fonctionnalités VIP et rejoins notre communauté de passionnés.
            </p>
            <button className="inline-flex items-center bg-neon hover:bg-neon/90 text-charbon font-medium py-2.5 px-5 rounded-lg transition-all">
              Devenir VIP maintenant
              <ChevronRight size={18} className="ml-1" />
            </button>
          </div>
        </div>
        
        {/* Trust badges */}
        <div className="flex justify-center items-center gap-8 mt-16 flex-wrap">
          <div className="flex items-center text-pur/50">
            <svg className="w-10 h-10 mr-2" viewBox="0 0 32 32" fill="none">
              <path d="M22.5 10.5H9.5V21.5H22.5V10.5Z" fill="currentColor"/>
              <path d="M28 5H4V27H28V5Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="square"/>
            </svg>
            Paiement sécurisé
          </div>
          
          <div className="flex items-center text-pur/50">
            <svg className="w-10 h-10 mr-2" viewBox="0 0 32 32" fill="none">
              <path d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/>
              <path d="M16 8V16H24" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="square"/>
            </svg>
            Annulation à tout moment
          </div>
          
          <div className="flex items-center text-pur/50">
            <svg className="w-10 h-10 mr-2" viewBox="0 0 32 32" fill="none">
              <path d="M9 22H23V24H9V22Z" fill="currentColor"/>
              <path d="M5 8H27V18H5V8Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="square"/>
              <path d="M9 18V24" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="square"/>
              <path d="M23 18V24" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="square"/>
            </svg>
            Protection des données
          </div>
        </div>
      </div>
    </div>
  );
}

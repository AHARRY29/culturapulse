import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact — CulturaPulse',
  description: 'Contactez l\'équipe CulturaPulse pour toute question, suggestion ou partenariat.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12 max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-white">Contact</h1>
        <p className="text-white/70 text-lg mb-8">
          Une question, une suggestion, une idée de collaboration ? Écris-nous.
        </p>
        <div className="space-y-4">
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h2 className="font-semibold text-white mb-2">Email général</h2>
            <a href="mailto:contact@culturapulse.com" className="text-violet-400 hover:text-violet-300 transition-colors">
              contact@culturapulse.com
            </a>
          </div>
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h2 className="font-semibold text-white mb-2">Partenariats & Presse</h2>
            <a href="mailto:partnerships@culturapulse.com" className="text-violet-400 hover:text-violet-300 transition-colors">
              partnerships@culturapulse.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Conditions d\'utilisation — CulturaPulse',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12 max-w-3xl">
        <h1 className="text-3xl font-bold mb-6 text-white">Conditions d&apos;utilisation</h1>
        <p className="text-white/70">En utilisant CulturaPulse, vous acceptez de respecter notre communauté et les contenus culturels partagés. L&apos;utilisation est soumise à la loi française.</p>
        <p className="text-white/70 mt-4">Pour toute question : <a href="mailto:legal@culturapulse.com" className="text-violet-400">legal@culturapulse.com</a></p>
      </div>
    </div>
  );
}

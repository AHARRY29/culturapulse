import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ - UrbanPulse',
  description: 'Foire aux questions concernant UrbanPulse, votre plateforme de curation culturelle',
};

export default function FAQPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Foire Aux Questions</h1>
        <p className="text-lg mb-8">Cette page est en cours de construction.</p>
      </div>
    </div>
  );
}

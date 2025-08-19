import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact - UrbanPulse',
  description: 'Contactez l\'équipe UrbanPulse pour toute question ou suggestion',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Contact</h1>
        <p className="text-lg mb-8">Cette page est en cours de construction.</p>
        <p className="mb-4">Pour nous contacter : <a href="mailto:contact@urbanpulse.com" className="text-neon hover:underline">contact@urbanpulse.com</a></p>
      </div>
    </div>
  );
}

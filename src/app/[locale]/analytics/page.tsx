import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Analytics — Worldwide Cultural Heritage',
};

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-4 text-white">Analytics Culturels</h1>
        <p className="text-white/70 text-lg">Insights sur les tendances culturelles mondiales. Disponible bientôt.</p>
      </div>
    </div>
  );
}

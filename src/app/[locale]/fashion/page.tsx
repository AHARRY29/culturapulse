import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mode — CulturaPulse',
  description: 'Tendances mode mondiales et looks personnalisés par IA sur CulturaPulse.',
};

export default function FashionPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">Mode & Culture</h1>
        <p className="text-white/70 text-lg mb-8 max-w-2xl">
          De l&apos;Afrique à Tokyo, en passant par Paris et São Paulo — les tendances mode les plus inspirantes du monde, adaptées à ton style.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Streetwear', 'Vintage', 'Batik & Wax', 'Harajuku', 'Sartorial', 'Sustainable'].map((style) => (
            <div key={style} className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-violet-500/30 transition-colors cursor-pointer">
              <h3 className="font-semibold text-white">{style}</h3>
              <p className="text-white/50 text-sm mt-1">Explorer →</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

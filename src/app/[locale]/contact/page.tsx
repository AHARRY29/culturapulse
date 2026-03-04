'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { Mail, MessageSquare, Send, Loader2, CheckCircle, MapPin, Twitter } from 'lucide-react';

export default function ContactPage() {
  const params = useParams();

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const locale = (params?.locale as string) || 'fr';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, locale }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Erreur lors de l\'envoi');
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur inattendue');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-charbon flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <CheckCircle className="w-16 h-16 text-neon mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Message envoyé !</h2>
          <p className="text-pur/60">Nous vous répondrons dans les 48h. Merci pour votre message.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-charbon pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-neon/10 border border-neon/20 rounded-full px-4 py-1.5 mb-6 text-neon text-sm">
            <MessageSquare className="w-4 h-4" />
            Support
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Contactez-nous</h1>
          <p className="text-pur/60 text-lg">Une question, une idée, un partenariat ? On est là.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            <div className="bg-secondaire rounded-2xl border border-white/5 p-5">
              <Mail className="w-6 h-6 text-neon mb-3" />
              <h3 className="text-white font-semibold mb-1">Email</h3>
              <p className="text-pur/60 text-sm">hello@culturapulse.com</p>
              <p className="text-pur/40 text-xs mt-1">Réponse sous 48h</p>
            </div>
            <div className="bg-secondaire rounded-2xl border border-white/5 p-5">
              <Twitter className="w-6 h-6 text-blue-400 mb-3" />
              <h3 className="text-white font-semibold mb-1">Twitter / X</h3>
              <p className="text-pur/60 text-sm">@culturapulse</p>
              <p className="text-pur/40 text-xs mt-1">DM ouverts</p>
            </div>
            <div className="bg-secondaire rounded-2xl border border-white/5 p-5">
              <MapPin className="w-6 h-6 text-purple-400 mb-3" />
              <h3 className="text-white font-semibold mb-1">Siège</h3>
              <p className="text-pur/60 text-sm">Paris, France</p>
              <p className="text-pur/40 text-xs mt-1">+ bureaux à Abidjan, Séoul</p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-2">
            <div className="bg-secondaire rounded-2xl border border-white/5 p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-pur/60 mb-1.5">Nom complet</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-charbon border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-pur/30 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/30 transition-all"
                      placeholder="Jean Dupont"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-pur/60 mb-1.5">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-charbon border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-pur/30 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/30 transition-all"
                      placeholder="vous@exemple.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-pur/60 mb-1.5">Sujet</label>
                  <select
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    required
                    className="w-full bg-charbon border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/30 transition-all"
                  >
                    <option value="">Choisir un sujet</option>
                    <option value="support">Support technique</option>
                    <option value="partnership">Partenariat</option>
                    <option value="press">Presse / Médias</option>
                    <option value="feedback">Retour d&apos;expérience</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-pur/60 mb-1.5">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-charbon border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-pur/30 focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/30 transition-all resize-none"
                    placeholder="Votre message..."
                  />
                </div>
                {error && (
                  <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-neon to-teal-500 hover:from-neon hover:to-purple-500 text-charbon font-semibold py-3 rounded-xl transition-all duration-300 disabled:opacity-70"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {loading ? 'Envoi...' : 'Envoyer le message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

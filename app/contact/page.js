'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';

export default function Contact() {
  const { showToast } = useStore();
  const [sent, setSent] = useState(false);

  return (
    <main className="container">
      <div className="page-head">
        <h1>Contact &amp; aide</h1>
        <p>Une question sur une commande, une taille, un retour ? On répond vite.</p>
      </div>

      <div className="contact-grid">
        <div>
          <div className="contact-card" data-reveal>
            <h4>📦 Livraison</h4>
            <p>Expédition sous 24h (commande avant 15h). Livraison suivie 48h partout en France. Offerte dès 80 € d'achat.</p>
          </div>
          <div className="contact-card" data-reveal>
            <h4>↺ Retours &amp; échanges</h4>
            <p>Changement de taille ou remboursement gratuits sous 14 jours. Écris-nous, on s'occupe de tout.</p>
          </div>
          <div className="contact-card" data-reveal>
            <h4>📏 Guide des tailles</h4>
            <p>Nos ensembles taillent normalement. Entre deux tailles ? Prends la plus grande pour un look oversize.</p>
          </div>
          <div className="contact-card" data-reveal>
            <h4>💬 Nous joindre</h4>
            <p>Instagram : @ngkkits · TikTok : @ngkkits<br />E-mail : contact@ngkkits.fr<br />Réponse en moins de 2h (9h–20h).</p>
          </div>
        </div>

        <form data-reveal className="contact-form" onSubmit={e => { e.preventDefault(); setSent(true); showToast('Message envoyé ✦ On te répond vite !'); }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>Écris-nous</h3>
          <input required placeholder="Ton prénom" />
          <input required type="email" placeholder="Ton e-mail" />
          <input placeholder="N° de commande (optionnel)" />
          <textarea required placeholder="Ton message…" />
          <button className="btn btn-dark" type="submit" style={{ width: '100%' }}>
            {sent ? 'Message envoyé ✓' : 'Envoyer le message'}
          </button>
        </form>
      </div>
    </main>
  );
}

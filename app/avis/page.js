'use client';

import { REVIEWS } from '@/lib/products';

export default function Avis() {
  return (
    <main className="container">
      <div className="page-head">
        <h1>Avis clients</h1>
        <p>Ce que pensent nos clients de leurs kits NGK.</p>
      </div>

      <div className="rating-summary" data-reveal>
        <div className="big">4,9<small>/5</small></div>
        <div>
          <div style={{ color: '#f5a623', letterSpacing: '.15em', fontSize: '1.2rem' }}>★★★★★</div>
          <p style={{ color: 'var(--muted)', fontSize: '.9rem' }}>Basé sur 2 500+ avis vérifiés</p>
        </div>
        <div style={{ display: 'grid', gap: '.3rem', minWidth: '220px' }}>
          {[['Qualité des ensembles', 98], ['Rapidité de livraison', 96], ['Service client', 94]].map(([label, pct]) => (
            <label key={label} style={{ fontSize: '.85rem' }}>
              {label} — <b>{pct}%</b>
              <progress value={pct} max="100" style={{ width: '100%', accentColor: '#111' }} />
            </label>
          ))}
        </div>
      </div>

      <div className="reviews-grid">
        {REVIEWS.map((r, i) => (
          <div className="review-card" key={i} data-reveal>
            <div className="review-stars">★★★★★</div>
            <p>« {r.t} »</p>
            <div className="review-who">
              <div className="review-avatar">{r.c}</div>
              <div><b>{r.n}</b><span>Achat vérifié · {r.d}</span></div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

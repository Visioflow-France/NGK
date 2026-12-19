'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { eur, savePct } from '@/lib/products';

export default function ProductCard({ p, onQuickView }) {
  const { addToCart } = useStore();
  const [liked, setLiked] = useState(false);
  return (
    <article className="product-card">
      <div className="pc-img-wrap">
        {p.badge === 'new'
          ? <span className="pc-badge new">Nouveau</span>
          : <span className="pc-badge">-{savePct(p)}%</span>}
        <button className={`pc-heart ${liked ? 'liked' : ''}`} aria-label="Favori"
                onClick={() => setLiked(l => !l)}>{liked ? '♥' : '♡'}</button>
        {p.img
          ? <img src={p.img} alt={p.name} loading="lazy" />
          : <div style={{ display: 'grid', placeItems: 'center', height: '100%', background: p.grad, color: '#fff', fontWeight: 900, fontSize: '2rem' }}>{p.art}</div>}
        {onQuickView && (
          <button className="pc-add" onClick={() => onQuickView(p)}>Aperçu rapide</button>
        )}
      </div>
      <div className="pc-info">
        <span className="pc-brand">{p.brand}</span>
        <h3 className="pc-name">
          <a href="#" onClick={e => { e.preventDefault(); onQuickView?.(p); }}>{p.name}</a>
        </h3>
        <div className="pc-price">
          <span className="now">{eur(p.price)}</span>
          <span className="old">{eur(p.old)}</span>
          <span className="pct">-{savePct(p)}%</span>
        </div>
      </div>
    </article>
  );
}

'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { eur, savePct } from '@/lib/products';

export default function QuickView({ product, onClose }) {
  const { addToCart } = useStore();
  const [size, setSize] = useState(product.sizes[Math.floor(product.sizes.length / 2)]);
  const [color, setColor] = useState(0);

  if (!product) return null;
  return (
    <>
      <div className="qv-overlay open" onClick={onClose} />
      <div className="qv-modal open">
        <button className="qv-close" onClick={onClose} aria-label="Fermer">✕</button>
        <div className="qv-visual">
          {product.img
            ? <img src={product.img} alt={product.name} />
            : <div style={{ display: 'grid', placeItems: 'center', height: '100%', background: product.grad, color: '#fff', fontWeight: 900, fontSize: '3rem' }}>{product.art}</div>}
        </div>
        <div className="qv-info">
          <span className="qv-brand">{product.brand}</span>
          <h3>{product.name}</h3>
          <div className="qv-price">
            <span className="now">{eur(product.price)}</span>
            <span className="old">{eur(product.old)}</span>
            <span className="pct">-{savePct(product)}%</span>
          </div>
          <p className="qv-desc">{product.desc}</p>
          <div className="qv-label">Taille</div>
          <div className="qv-sizes">
            {product.sizes.map(s => (
              <button key={s} className={`qv-size ${s === size ? 'selected' : ''}`} onClick={() => setSize(s)}>{s}</button>
            ))}
          </div>
          <div className="qv-label">Coloris</div>
          <div className="qv-colors">
            {product.colors.map((c, i) => (
              <button key={c} className={`qv-color ${i === color ? 'selected' : ''}`}
                      style={{ background: c }} aria-label="Coloris" onClick={() => setColor(i)} />
            ))}
          </div>
          <button className="btn btn-dark" onClick={() => {
            addToCart(product.id, size, color);
            onClose();
            window.dispatchEvent(new Event('ngk-open-cart'));
          }}>Ajouter au panier</button>
        </div>
      </div>
    </>
  );
}

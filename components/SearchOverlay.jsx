'use client';

import { useEffect, useRef, useState } from 'react';
import { useStore } from '@/lib/store';
import { eur } from '@/lib/products';

export default function SearchOverlay() {
  const { products } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const onOpen = () => { setOpen(true); setTimeout(() => inputRef.current?.focus(), 100); };
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('ngk-open-search', onOpen);
    document.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('ngk-open-search', onOpen); document.removeEventListener('keydown', onKey); };
  }, []);

  const res = q.trim().length >= 2
    ? products.filter(p => (p.brand + ' ' + p.name).toLowerCase().includes(q.trim().toLowerCase())).slice(0, 8)
    : [];

  if (!open) return null;
  return (
    <div className="search-overlay open" onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="search-box">
        <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)}
               placeholder="Rechercher…" />
        <button className="search-close" onClick={() => setOpen(false)}>✕</button>
      </div>
      <div className="search-results">
        {res.map(p => (
          <a className="sr-item" key={p.id} href={`/boutique.html?produit=${p.id}`} onClick={() => setOpen(false)}>
            <div className="sr-thumb">{p.img && <img src={p.img} alt="" />}</div>
            <div className="sr-meta"><small>{p.brand}</small><b>{p.name}</b></div>
            <span className="sr-p">{eur(p.price)}</span>
          </a>
        ))}
        {q.trim().length >= 2 && !res.length && (
          <p style={{ color: 'var(--muted)', textAlign: 'center' }}>Aucun résultat pour « {q} »</p>
        )}
      </div>
    </div>
  );
}

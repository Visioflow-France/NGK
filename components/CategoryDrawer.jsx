'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';

const BRANDS = ['Nike', '1977', 'Under Armour', 'Adidas'];

export default function CategoryDrawer() {
  const { products } = useStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('ngk-open-drawer', onOpen);
    document.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('ngk-open-drawer', onOpen); document.removeEventListener('keydown', onKey); };
  }, []);

  const countBy = brand => products.filter(p => p.brand === brand).length;

  return (
    <>
      <div className={`scrim ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`side-drawer ${open ? 'open' : ''}`}>
        <div className="sd-head">
          <b>NGK — Menu</b>
          <button className="sd-close" onClick={() => setOpen(false)} aria-label="Fermer">✕</button>
        </div>

        <div className="sd-group">
          <h4>Marques</h4>
          {BRANDS.map(b => (
            <a key={b} href={`/boutique.html?marque=${encodeURIComponent(b)}`} onClick={() => setOpen(false)}>
              {b}<span>{countBy(b)}</span>
            </a>
          ))}
        </div>

        <div className="sd-group">
          <h4>Catégories</h4>
          <a href="/boutique.html?nouveaute=1" onClick={() => setOpen(false)}>Nouveautés<span>Voir</span></a>
          <a href="/boutique.html?promo=1" onClick={() => setOpen(false)}>Promotions<span>Voir</span></a>
          <a href="/boutique.html" onClick={() => setOpen(false)}>Ensembles complets<span>{products.length}</span></a>
        </div>

        <div className="sd-group">
          <h4>Informations</h4>
          <a href="/avis.html" onClick={() => setOpen(false)}>Avis clients</a>
          <a href="/contact.html" onClick={() => setOpen(false)}>Contact &amp; aide</a>
          <a href="/dashboard.html" onClick={() => setOpen(false)}>Dashboard vendeur</a>
        </div>

        <a className="sd-cta" href="/boutique.html" onClick={() => setOpen(false)}>Voir toute la boutique</a>
      </aside>
    </>
  );
}

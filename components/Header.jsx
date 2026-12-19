'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';

export default function Header() {
  const { cart } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openSearch = () => window.dispatchEvent(new Event('ngk-open-search'));
  const openCart = () => window.dispatchEvent(new Event('ngk-open-cart'));

  return (
    <>
      <div className="promo-bar">
        Livraison 48h partout en France ✦ Retours gratuits 14 jours ✦ <b>-10% avec le code NGK10</b>
      </div>
      <header className={`header ${scrolled ? 'shadow' : ''}`}>
        <div className="container header-main">
          <button className="burger" aria-label="Menu" onClick={() => window.dispatchEvent(new Event('ngk-open-drawer'))}>
            <span /><span /><span />
          </button>
          <a href="/" className="logo" title="NGK — New Gen Kits">
            NGK<small>NEW GEN KITS</small>
          </a>
          <button className="header-search" onClick={openSearch} aria-label="Rechercher">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            <input readOnly placeholder="Rechercher un ensemble, une marque…" tabIndex={-1} />
          </button>
          <div className="header-icons">
            <a href="/dashboard.html" className="h-icon" aria-label="Dashboard" title="Dashboard vendeur">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>
            </a>
            <button className="h-icon" aria-label="Rechercher" onClick={openSearch}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            </button>
            <button className="h-icon" aria-label="Panier" onClick={openCart}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
              {count > 0 && <span key={count} className="h-count pop">{count}</span>}
            </button>
          </div>
        </div>
        <nav className="container header-nav">
          <a href="/">Accueil</a>
          <a href="/boutique.html">Boutique</a>
          <a href="/boutique.html?marque=Nike">Nike</a>
          <a href="/boutique.html?marque=1977">1977</a>
          <a href="/boutique.html?marque=Under%20Armour">Under Armour</a>
          <a href="/boutique.html?marque=Adidas">Adidas</a>
          <a href="/avis.html">Avis clients</a>
          <a href="/contact.html">Contact</a>
        </nav>
      </header>
    </>
  );
}

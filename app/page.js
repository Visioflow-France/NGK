'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';
import QuickView from '@/components/QuickView';

const CATS = [
  ['Nike', 'p20.jpg', 'marque=Nike'],
  ['1977', 'p3.jpg', 'marque=1977'],
  ['Under Armour', 'p25.jpg', 'marque=Under%20Armour'],
  ['Adidas', 'p15.jpg', 'marque=Adidas'],
];

export default function Home() {
  const { products, showToast } = useStore();
  const [qv, setQv] = useState(null);
  const news = products.filter(p => p.badge === 'new').concat(products).slice(0, 5);
  const best = products.slice(0, 5);

  return (
    <main className="container">
      <section className="hero-banner">
        <img src="/products/hero.jpg" alt="Collection automne NGK Kits" />
        <div className="hero-overlay">
          <h1>Ensembles premium, prix cassés</h1>
          <p>Nike, 1977 Essentials, Under Armour, Adidas — 100% authentique, livré en 48h.</p>
          <a href="/boutique.html" className="btn btn-light big">Découvrir la collection</a>
        </div>
      </section>

      <section className="home-section" data-reveal>
        <h2>Acheter par marque <a href="/boutique.html">Tout voir →</a></h2>
        <div className="cat-tiles">
          {CATS.map(([name, img, qs]) => (
            <a key={name} href={`/boutique?${qs}`} className="cat-tile">
              <img src={`/products/${img}`} alt={name} loading="lazy" />
              <b>{name}</b>
              <span>Dès 54,99 €</span>
            </a>
          ))}
        </div>
      </section>

      <section className="home-section" data-reveal>
        <h2>Nouveautés <a href="/boutique.html?nouveaute=1">Tout voir →</a></h2>
        <div className="products-grid">
          {news.map(p => <ProductCard key={`n-${p.id}`} p={p} onQuickView={setQv} />)}
        </div>
      </section>

      <section className="benefits" data-reveal>
        <div className="benefit"><div className="b-icon">◈</div><b>100% authentique</b><span>Vérifié pièce par pièce</span></div>
        <div className="benefit"><div className="b-icon">⚡</div><b>Expédition 24h</b><span>Livraison suivie 48h</span></div>
        <div className="benefit"><div className="b-icon">↺</div><b>Retours gratuits</b><span>Sous 14 jours</span></div>
        <div className="benefit"><div className="b-icon">✦</div><b>Jusqu'à -60%</b><span>vs prix boutique</span></div>
      </section>

      <section className="home-section" data-reveal>
        <h2>Les mieux notés <a href="/boutique.html">Tout voir →</a></h2>
        <div className="products-grid">
          {best.map(p => <ProductCard key={`b-${p.id}`} p={p} onQuickView={setQv} />)}
        </div>
      </section>

      <section className="newsletter" data-reveal>
        <h3>-10% sur ta première commande</h3>
        <p>Inscris-toi à la newsletter et reçois ton code promo immédiatement.</p>
        <form className="newsletter-form" onSubmit={e => { e.preventDefault(); e.target.reset(); showToast('Inscription confirmée ✦ Ton code : NGK10'); }}>
          <input type="email" required placeholder="Ton adresse e-mail" />
          <button className="btn btn-dark" type="submit">Je m'inscris</button>
        </form>
      </section>

      {qv && <QuickView product={qv} onClose={() => setQv(null)} />}
    </main>
  );
}

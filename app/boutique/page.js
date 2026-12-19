'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';
import QuickView from '@/components/QuickView';

const BRANDS = ['Nike', '1977', 'Under Armour', 'Adidas'];

function Boutique() {
  const { products } = useStore();
  const [brands, setBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(100);
  const [qv, setQv] = useState(null);
  const [params, setParams] = useState(null);

  // lecture des paramètres d'URL (?marque=, ?nouveaute=1, ?promo=1, ?produit=id)
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    setParams({
      marque: sp.get('marque'),
      nouveaute: sp.get('nouveaute') === '1',
      promo: sp.get('promo') === '1',
      produit: sp.get('produit'),
    });
    if (sp.get('marque')) setBrands([sp.get('marque')]);
  }, []);

  // ouvrir la quick view si ?produit=id (depuis la recherche)
  useEffect(() => {
    if (!params?.produit) return;
    const p = products.find(x => x.id === +params.produit);
    if (p) setQv(p);
  }, [params, products]);

  const counts = useMemo(() => {
    const c = {};
    products.forEach(p => { c[p.brand] = (c[p.brand] || 0) + 1; });
    return c;
  }, [products]);

  const shown = useMemo(() => {
    let list = products;
    if (brands.length) list = list.filter(p => brands.includes(p.brand));
    if (params?.nouveaute) list = list.filter(p => p.badge === 'new');
    if (params?.promo) list = list.filter(p => p.old - p.price >= 40);
    list = list.filter(p => p.price <= maxPrice);
    return list;
  }, [products, brands, maxPrice, params]);

  const toggleBrand = b =>
    setBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);

  return (
    <main className="container">
      <div className="page-head" data-reveal>
        <h1>{brands.length === 1 ? brands[0] : params?.nouveaute ? 'Nouveautés' : params?.promo ? 'Promotions' : 'Boutique'}</h1>
        <p>{shown.length} produit{shown.length > 1 ? 's' : ''} · Livraison 48h · Retours gratuits 14 jours</p>
      </div>

      <div className="shop-layout">
        <aside className="filters-panel" data-reveal>
          <h3>Marque</h3>
          {BRANDS.map(b => (
            <label key={b} className="f-check">
              <input type="checkbox" checked={brands.includes(b)} onChange={() => toggleBrand(b)} />
              {b}
              <span className="count">{counts[b] || 0}</span>
            </label>
          ))}
          <h3>Prix maximum</h3>
          <div className="f-label"><span>Jusqu'à</span><b>{maxPrice.toFixed(0)} €</b></div>
          <input type="range" min="50" max="100" step="5" value={maxPrice}
                 onChange={e => setMaxPrice(+e.target.value)} style={{ width: '100%', accentColor: '#111' }} />
          <h3>Filtres rapides</h3>
          <div className="f-check" style={{ cursor: 'pointer' }}>
            <a href="/boutique.html?nouveaute=1" style={{ fontSize: '.92rem' }}>Nouveautés uniquement</a>
          </div>
          <div className="f-check" style={{ cursor: 'pointer' }}>
            <a href="/boutique.html?promo=1" style={{ fontSize: '.92rem' }}>Grosses promos (-40€+)</a>
          </div>
        </aside>

        <div>
          <div className="results-bar" data-reveal>
            <p>{shown.length} résultat{shown.length > 1 ? 's' : ''}</p>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
              {brands.map(b => (
                <span key={b} className="chip">{b}<button onClick={() => toggleBrand(b)}>✕</button></span>
              ))}
              {params?.nouveaute && <span className="chip">Nouveautés<button onClick={() => history.replaceState(null, '', '/boutique.html') & setParams({ ...params, nouveaute: false })}>✕</button></span>}
              {params?.promo && <span className="chip">Promos<button onClick={() => history.replaceState(null, '', '/boutique.html') & setParams({ ...params, promo: false })}>✕</button></span>}
            </div>
          </div>

          <div className="products-grid">
            {shown.map(p => <ProductCard key={p.id} p={p} onQuickView={setQv} />)}
            {!shown.length && <p className="empty-msg">Aucun produit ne correspond à ces filtres.</p>}
          </div>
        </div>
      </div>

      {qv && <QuickView product={qv} onClose={() => setQv(null)} />}
    </main>
  );
}

export default function BoutiquePage() {
  return (
    <Suspense>
      <Boutique />
    </Suspense>
  );
}

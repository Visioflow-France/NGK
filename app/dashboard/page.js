'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { SEED_PRODUCTS, eur } from '@/lib/products';

const BRANDS = ['Nike', '1977', 'Under Armour', 'Adidas'];
const GRADS = [
  'linear-gradient(135deg,#2a2a2a,#4a4a4a)', 'linear-gradient(135deg,#3a2f1b,#8a6d3b)',
  'linear-gradient(135deg,#10131c,#2c3e63)', 'linear-gradient(135deg,#161616,#3d3d3d)',
  'linear-gradient(135deg,#1b2a1b,#2e5a2e)', 'linear-gradient(135deg,#20161a,#5a2a3d)',
];

const emptyForm = {
  id: null, brand: 'Nike', name: '', price: '', old: '',
  art: '', grad: GRADS[0], badge: '', desc: '', img: '',
  sizes: 'S,M,L,XL', colors: '#1a1a1a,#5a5a5a',
};

export default function Dashboard() {
  const {
    products, orders, upsertProduct, hideProduct, restoreProduct,
    resetCatalog, customProducts, hiddenIds, showToast,
  } = useStore();

  const [tab, setTab] = useState('products');
  const [form, setForm] = useState(null);

  const stats = useMemo(() => {
    const revenue = orders.reduce((s, o) => s + o.total, 0);
    const itemsSold = orders.reduce((s, o) => s + o.items.reduce((x, i) => x + i.qty, 0), 0);
    const avg = orders.length ? revenue / orders.length : 0;
    return { revenue, orders: orders.length, itemsSold, avg, stock: products.length };
  }, [orders, products]);

  const allRows = useMemo(() => {
    const rows = products.map(p => ({ ...p, hidden: false }));
    hiddenIds.forEach(id => {
      if (!rows.some(r => r.id === id)) {
        const p = customProducts.find(x => x.id === id) ?? SEED_PRODUCTS.find(x => x.id === id);
        if (p) rows.push({ ...p, hidden: true });
      }
    });
    return rows;
  }, [products, hiddenIds, customProducts]);

  const startEdit = p => setForm({
    id: p.id, brand: p.brand, name: p.name, price: String(p.price), old: String(p.old),
    art: p.art, grad: p.grad, badge: p.badge ?? '', desc: p.desc, img: p.img ?? '',
    sizes: p.sizes.join(','), colors: p.colors.join(','),
  });

  const startNew = () => setForm({ ...emptyForm, id: Math.floor(Math.random() * 1e6) + 100 });

  const saveForm = () => {
    if (!form.name.trim() || !form.price || !form.old) return showToast('Nom et prix obligatoires');
    const p = {
      id: form.id, brand: form.brand, name: form.name.trim(),
      price: parseFloat(form.price), old: parseFloat(form.old),
      art: (form.art || form.name).slice(0, 5).toUpperCase(), grad: form.grad,
      badge: form.badge || null, desc: form.desc || 'Nouvel arrivage NGK KITS.',
      img: form.img.trim() || null,
      sizes: form.sizes.split(',').map(s => s.trim()).filter(Boolean),
      colors: form.colors.split(',').map(c => c.trim()).filter(Boolean),
    };
    upsertProduct(p);
    restoreProduct(p.id);
    setForm(null);
    showToast('Produit enregistré ✦');
  };

  return (
    <main className="dash">
      <div className="dash-head">
        <h1>Dashboard <em>vendeur</em></h1>
        <div className="dash-actions">
          <Link href="/" className="dash-btn">← Voir la boutique</Link>
          <button className="dash-btn" onClick={() => { resetCatalog(); showToast('Catalogue réinitialisé'); }}>Réinitialiser le catalogue</button>
          <button className="dash-btn primary" onClick={startNew}>+ Nouveau produit</button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Chiffre d&apos;affaires</div>
          <div className="value">{eur(stats.revenue)}</div>
          <div className="delta">{orders.length ? `${orders.length} commande${orders.length > 1 ? 's' : ''}` : 'Aucune commande'}</div>
        </div>
        <div className="stat-card">
          <div className="label">Articles vendus</div>
          <div className="value">{stats.itemsSold}</div>
          <div className="delta">toutes commandes</div>
        </div>
        <div className="stat-card">
          <div className="label">Panier moyen</div>
          <div className="value">{eur(stats.avg)}</div>
          <div className="delta">code NGK10 inclus</div>
        </div>
        <div className="stat-card">
          <div className="label">Kits en ligne</div>
          <div className="value">{stats.stock}</div>
          <div className="delta">{hiddenIds.length} masqué{hiddenIds.length > 1 ? 's' : ''}</div>
        </div>
      </div>

      <div className="filters" style={{ maxWidth: 'none', marginBottom: '1.4rem' }}>
        <button className={`filter-btn ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>
          Produits ({allRows.length})
        </button>
        <button className={`filter-btn ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>
          Commandes ({orders.length})
        </button>
      </div>

      {tab === 'products' && (
        <div className="dash-section">
          <div className="table-wrap">
            <table className="dash-table">
              <thead>
                <tr><th>Produit</th><th>Marque</th><th>Prix</th><th>Barre</th><th>Statut</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {allRows.map(p => (
                  <tr key={p.id}>
                    <td>
                      <div className="prod-id">
                        <div className="mini-visual" style={{ background: p.grad }}>
                          {p.img ? <img src={p.img} alt="" /> : p.art}
                        </div>
                        <b>{p.name}</b>
                      </div>
                    </td>
                    <td>{p.brand}</td>
                    <td><b>{eur(p.price)}</b></td>
                    <td><s>{eur(p.old)}</s></td>
                    <td>
                      {p.hidden
                        ? <span className="badge-pill hidden-pill">Masqué</span>
                        : <span className="badge-pill">En ligne</span>}
                    </td>
                    <td>
                      <div className="actions">
                        <button className="icon-btn" title="Modifier" onClick={() => startEdit(p)}>✎</button>
                        {p.hidden
                          ? <button className="icon-btn" title="Restaurer" onClick={() => restoreProduct(p.id)}>↺</button>
                          : <button className="icon-btn danger" title="Masquer" onClick={() => hideProduct(p.id)}>✕</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="dash-section">
          <div className="table-wrap">
            {orders.length ? (
              <table className="dash-table">
                <thead>
                  <tr><th>Commande</th><th>Date</th><th>Articles</th><th>Total</th><th>Statut</th></tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id}>
                      <td><b>{o.id}</b></td>
                      <td>{new Date(o.date).toLocaleString('fr-FR')}</td>
                      <td>{o.items.map(i => `${i.qty}× ${i.name} (${i.size})`).join(', ')}</td>
                      <td><b>{eur(o.total)}</b></td>
                      <td><span className="badge-pill order-pill">{o.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="dash-empty">Aucune commande pour l&apos;instant.<br />Passe une commande test depuis la boutique pour la voir apparaître ici.</p>
            )}
          </div>
        </div>
      )}

      {form && (
        <div className="form-overlay" onClick={e => { if (e.target === e.currentTarget) setForm(null); }}>
          <div className="form-modal">
            <h3>{SEED_PRODUCTS.some(s => s.id === form.id) || customProducts.some(s => s.id === form.id) ? 'Modifier le produit' : 'Nouveau produit'}</h3>
            <div className="form-grid">
              <div className="form-field full">
                <label>Nom</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Ensemble Tech Fleece" />
              </div>
              <div className="form-field">
                <label>Marque</label>
                <select value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })}>
                  {BRANDS.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label>Visuel (texte)</label>
                <input value={form.art} onChange={e => setForm({ ...form, art: e.target.value })} placeholder="TF" maxLength={5} />
              </div>
              <div className="form-field">
                <label>Prix (€)</label>
                <input type="number" step="0.01" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="89.99" />
              </div>
              <div className="form-field">
                <label>Prix barré (€)</label>
                <input type="number" step="0.01" value={form.old} onChange={e => setForm({ ...form, old: e.target.value })} placeholder="149.99" />
              </div>
              <div className="form-field">
                <label>Badge</label>
                <select value={form.badge} onChange={e => setForm({ ...form, badge: e.target.value })}>
                  <option value="">Aucun</option><option value="new">Nouveau</option><option value="hot">Populaire</option>
                </select>
              </div>
              <div className="form-field">
                <label>Coloris (dégradé)</label>
                <select value={form.grad} onChange={e => setForm({ ...form, grad: e.target.value })}>
                  {GRADS.map(g => <option key={g} value={g}>{g.slice(26, 40)}…</option>)}
                </select>
              </div>
              <div className="form-field">
                <label>Tailles (séparées par virgule)</label>
                <input value={form.sizes} onChange={e => setForm({ ...form, sizes: e.target.value })} placeholder="S,M,L,XL" />
              </div>
              <div className="form-field">
                <label>Coloris (hex, virgule)</label>
                <input value={form.colors} onChange={e => setForm({ ...form, colors: e.target.value })} placeholder="#1a1a1a,#5a5a5a" />
              </div>
              <div className="form-field full">
                <label>Photo (URL ou /products/xxx.jpg)</label>
                <input value={form.img} onChange={e => setForm({ ...form, img: e.target.value })} placeholder="/products/p1.jpg ou https://…" />
              </div>
              <div className="form-field full">
                <label>Description</label>
                <textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} placeholder="Description du kit…" />
              </div>
            </div>
            <div className="form-actions">
              <button className="dash-btn" onClick={() => setForm(null)}>Annuler</button>
              <button className="dash-btn primary" onClick={saveForm}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

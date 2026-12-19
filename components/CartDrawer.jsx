'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { eur } from '@/lib/products';

export default function CartDrawer() {
  const { ready, cart, removeFromCart, setQty, totals, promo, setPromo, checkout, products, showToast } = useStore();
  const [open, setOpen] = useState(false);
  const [promoInput, setPromoInput] = useState('');

  useEffect(() => {
    const openCart = () => setOpen(true);
    window.addEventListener('ngk-open-cart', openCart);
    return () => window.removeEventListener('ngk-open-cart', openCart);
  }, []);

  const count = cart.reduce((s, i) => s + i.qty, 0);
  if (!ready) return null;

  return (
    <>
      <div className={`cart-overlay ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="cart-head">
          <h3>Panier ({count})</h3>
          <button className="cart-close" onClick={() => setOpen(false)} aria-label="Fermer">✕</button>
        </div>
        <div className="cart-items">
          {!cart.length ? (
            <p className="cart-empty">Ton panier est vide.<br />Ajoute un kit et reviens 😉</p>
          ) : cart.map(i => {
            const p = products.find(x => x.id === i.id);
            if (!p) return null;
            return (
              <div className="cart-item" key={i.key}>
                <div className="ci-visual">
                  {p.img ? <img src={p.img} alt={p.name} /> : <div style={{ background: p.grad, width: '100%', height: '100%' }} />}
                </div>
                <div className="ci-info">
                  <b>{p.name}</b>
                  <span>{p.brand} · Taille {i.size}</span>
                  <div className="ci-line">
                    <div className="ci-qty">
                      <button aria-label="Diminuer" onClick={() => setQty(i.key, i.qty - 1)}>−</button>
                      {i.qty}
                      <button aria-label="Augmenter" onClick={() => setQty(i.key, i.qty + 1)}>+</button>
                    </div>
                    <b>{eur(p.price * i.qty)}</b>
                  </div>
                  <button className="ci-remove" onClick={() => removeFromCart(i.key)}>Retirer</button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="cart-foot">
          <div className="cart-row"><span>Sous-total</span><b>{eur(totals.sub)}</b></div>
          <div className="promo-row">
            <input value={promoInput} onChange={e => setPromoInput(e.target.value)}
                   placeholder="Code promo (NGK10)" />
            <button onClick={() => {
              if (promoInput.trim().toUpperCase() === 'NGK10') { setPromo(true); showToast('Code NGK10 appliqué : -10% 🎉'); }
              else showToast('Code promo invalide');
            }}>OK</button>
          </div>
          {promo && <div className="cart-row discount"><span>Réduction -10%</span><b>-{eur(totals.disc)}</b></div>}
          <div className="cart-row total"><span>Total</span><b>{eur(totals.total)}</b></div>
          <button className="checkout-btn" onClick={() => {
            if (!cart.length) return showToast('Ton panier est vide');
            const order = checkout();
            setOpen(false);
            showToast(`Commande ${order.id} confirmée ✦ Merci !`);
          }}>Passer commande</button>
          <p className="cart-note">Livraison offerte dès 80 € · Retours gratuits 14 jours</p>
        </div>
      </aside>
    </>
  );
}

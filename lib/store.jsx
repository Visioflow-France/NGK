'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';import { SEED_PRODUCTS } from './products';

const StoreCtx = createContext(null);

function load(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [customProducts, setCustomProducts] = useState([]);   // produits créés/édités via dashboard
  const [hiddenIds, setHiddenIds] = useState([]);             // produits masqués via dashboard
  const [orders, setOrders] = useState([]);
  const [promo, setPromo] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  // hydratation depuis localStorage (côté client uniquement)
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setCart(load('ngk-cart', []));
    setCustomProducts(load('ngk-custom-products', []));
    setHiddenIds(load('ngk-hidden', []));
    setOrders(load('ngk-orders', []));
    setPromo(localStorage.getItem('ngk-promo') === '1');
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem('ngk-cart', JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem('ngk-custom-products', JSON.stringify(customProducts)); }, [customProducts, ready]);
  useEffect(() => { if (ready) localStorage.setItem('ngk-hidden', JSON.stringify(hiddenIds)); }, [hiddenIds, ready]);
  useEffect(() => { if (ready) localStorage.setItem('ngk-orders', JSON.stringify(orders)); }, [orders, ready]);
  useEffect(() => { if (ready) localStorage.setItem('ngk-promo', promo ? '1' : '0'); }, [promo, ready]);

  // produits = catalogue par défaut (non masqués) fusionné avec les modifs/créations
  const products = useMemo(() => {
    const overrides = new Map(customProducts.map(p => [p.id, p]));
    const base = SEED_PRODUCTS
      .filter(p => !hiddenIds.includes(p.id))
      .map(p => overrides.get(p.id) ?? p);
    const extra = customProducts.filter(p => !SEED_PRODUCTS.some(s => s.id === p.id));
    return [...base, ...extra];
  }, [customProducts, hiddenIds]);

  const byId = useCallback(id => products.find(p => p.id === id), [products]);

  const addToCart = useCallback((id, size, colorIdx = 0) => {
    setCart(prev => {
      const p = [...SEED_PRODUCTS, ...customProducts].find(x => x.id === id);
      if (!p) return prev;
      const size_ = size || p.sizes[Math.floor(p.sizes.length / 2)];
      const key = `${id}-${size_}-${colorIdx}`;
      const found = prev.find(i => i.key === key);
      if (found) return prev.map(i => i.key === key ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { key, id, size: size_, colorIdx, qty: 1 }];
    });
    showToast('Kit ajouté au panier ✦');
  }, [customProducts]);

  const removeFromCart = key => setCart(prev => prev.filter(i => i.key !== key));
  const setQty = (key, qty) => setCart(prev =>
    qty <= 0 ? prev.filter(i => i.key !== key) : prev.map(i => i.key === key ? { ...i, qty } : i)
  );

  const totals = useMemo(() => {
    const sub = cart.reduce((s, i) => {
      const p = [...SEED_PRODUCTS, ...customProducts].find(x => x.id === i.id);
      return s + (p ? p.price * i.qty : 0);
    }, 0);
    const disc = promo ? sub * 0.10 : 0;
    return { sub, disc, total: sub - disc };
  }, [cart, customProducts, promo]);

  const checkout = useCallback(customer => {
    const order = {
      id: 'NGK-' + Date.now().toString(36).toUpperCase(),
      date: new Date().toISOString(),
      customer: customer || {},
      items: cart.map(i => {
        const p = [...SEED_PRODUCTS, ...customProducts].find(x => x.id === i.id);
        return { id: i.id, name: p?.name, brand: p?.brand, size: i.size, qty: i.qty, price: p?.price ?? 0 };
      }),
      total: totals.total,
      status: 'nouvelle',
    };
    setOrders(prev => [order, ...prev]);
    setCart([]);
    setPromo(false);
    return order;
  }, [cart, customProducts, totals]);

  // CRUD dashboard
  const upsertProduct = p => setCustomProducts(prev => {
    const found = prev.find(x => x.id === p.id);
    return found ? prev.map(x => x.id === p.id ? p : x) : [...prev, p];
  });
  const hideProduct = id => setHiddenIds(prev => [...prev, id]);
  const restoreProduct = id => setHiddenIds(prev => prev.filter(x => x !== id));
  const resetCatalog = () => { setCustomProducts([]); setHiddenIds([]); };

  function showToast(msg) {
    setToastMsg(msg);
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => setToastMsg(null), 2600);
  }

  const value = {
    ready, products, byId, cart, addToCart, removeFromCart, setQty, totals, promo, setPromo, checkout,
    orders, upsertProduct, hideProduct, restoreProduct, resetCatalog,
    customProducts, hiddenIds, toastMsg, showToast,
  };
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export const useStore = () => useContext(StoreCtx);

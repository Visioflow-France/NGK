/* ============ NGK KITS — script ============ */

// ---------- Données produits ----------
const PRODUCTS = [
  {id:1, brand:'Nike', name:'Ensemble Tech Fleece', price:89.99, old:149.99, art:'TF', grad:'linear-gradient(135deg,#2a2a2a,#4a4a4a)', badge:'hot', desc:'Le Tech Fleece iconique : molleton léger, coupe ajustée, zip intégral. Le kit qui ne se démode jamais.', sizes:['S','M','L','XL'], colors:['#1a1a1a','#5a5a5a','#0d3b2e']},
  {id:2, brand:'Essentials', name:'Ensemble Fear of God', price:74.99, old:129.99, art:'FOG', grad:'linear-gradient(135deg,#3a2f1b,#8a6d3b)', badge:'hot', desc:'Le oversize signé Jerry Lorenzo. Coton épais, sérigraphie gothique, tombé parfait.', sizes:['S','M','L','XL','XXL'], colors:['#2b2b2b','#d8cfc0','#3a2f1b']},
  {id:3, brand:'Under Armour', name:'Ensemble UA Icon', price:64.99, old:99.99, art:'UA', grad:'linear-gradient(135deg,#10131c,#2c3e63)', badge:null, desc:'Performance pure : tissu anti-transpiration, coupe athlétique, logo overstitch.', sizes:['S','M','L','XL'], colors:['#10131c','#1d2b45','#4a4a4a']},
  {id:4, brand:'Adidas', name:'Ensemble Tiro 24', price:69.99, old:109.99, art:'TIRO', grad:'linear-gradient(135deg,#161616,#3d3d3d)', badge:'new', desc:'Le trio training adidas : AEROREADY, pantalon côtelé, les trois bandes à l\'honneur.', sizes:['S','M','L','XL'], colors:['#161616','#ffffff','#0d2b52']},
  {id:5, brand:'Nike', name:'Ensemble Sportswear Club', price:54.99, old:84.99, art:'SW', grad:'linear-gradient(135deg,#22262e,#454b57)', badge:null, desc:'Fleece Club Nike : simple, confortable, efficace. Le basique qui va avec tout.', sizes:['S','M','L','XL','XXL'], colors:['#1f1f1f','#57504a','#33404f']},
  {id:6, brand:'Essentials', name:'Ensemble Essentials Mono', price:79.99, old:139.99, art:'ESS', grad:'linear-gradient(135deg,#4a4238,#9c8644)', badge:'hot', desc:'Version monochrome du classique Essentials. Coton peigné 320g, coupe relaxed.', sizes:['M','L','XL','XXL'], colors:['#1c1c1c','#c9c2b4','#6b3f2a']},
  {id:7, brand:'Under Armour', name:'Ensemble Rival Fleece', price:59.99, old:89.99, art:'RVL', grad:'linear-gradient(135deg,#1a1a22,#3d3d52)', badge:null, desc:'Le Rival Fleece UA : chaleur maximale, poids plume. Parfait pour l\'entraînement comme la ville.', sizes:['S','M','L','XL'], colors:['#1a1a22','#2f2f3d','#5a2d2d']},
  {id:8, brand:'Adidas', name:'Ensemble Beckenbauer', price:84.99, old:119.99, art:'BECK', grad:'linear-gradient(135deg,#1b2a1b,#2e5a2e)', badge:'new', desc:'Le retour du classique 80s : tricot rétro, cols contrastés, style terrace indémodable.', sizes:['S','M','L'], colors:['#1b2a1b','#16233f','#3d3d3d']},
  {id:9, brand:'Nike', name:'Ensemble Matchday', price:94.99, old:154.99, art:'MD', grad:'linear-gradient(135deg,#101418,#2d3a46)', badge:'new', desc:'Inspiré des vestiaires pro : matières techniques, détails Dri-FIT, look stadium.', sizes:['S','M','L','XL'], colors:['#101418','#1d3040','#2b2b2b']},
  {id:10, brand:'Essentials', name:'Ensemble Core Fleece', price:69.99, old:119.99, art:'CORE', grad:'linear-gradient(135deg,#2e2a24,#7a6a4e)', badge:null, desc:'Core Essentials : la porte d\'entrée parfaite dans l\'univers Fear of God.', sizes:['S','M','L','XL'], colors:['#2e2a24','#8f887b','#111111']},
  {id:11, brand:'Under Armour', name:'Ensemble Tech 2.0', price:66.99, old:99.99, art:'T2.0', grad:'linear-gradient(135deg,#141920,#31435f)', badge:null, desc:'UA Tech à séchage rapide, ultra léger. Conçu pour bouger, stylé pour sortir.', sizes:['S','M','L','XL','XXL'], colors:['#141920','#28364a','#3f3f3f']},
  {id:12, brand:'Adidas', name:'Ensemble Adicolor', price:74.99, old:114.99, art:'ADC', grad:'linear-gradient(135deg,#20161a,#5a2a3d)', badge:null, desc:'Adicolor Classics : l\'héritage trefoil dans une palette de coloris profonds.', sizes:['S','M','L','XL'], colors:['#20161a','#16323f','#2e2e2e']},
];

const REVIEWS = [
  {n:'Karim B.', c:'XB', t:'Colis reçu en 2 jours, ensemble Nike impeccable. Taille conforme, je recommande à 100%.', d:'Il y a 3 jours'},
  {n:'Lina M.', c:'LM', t:'Le Essentials FOG est de qualité folle pour le prix. Mon 3ème achat chez NGK.', d:'Il y a 1 semaine'},
  {n:'Yanis T.', c:'YT', t:'Service client au top, échange de taille fait en 48h sans frais. Rien à dire.', d:'Il y a 1 semaine'},
  {n:'Sarah K.', c:'SK', t:'Skeptic au début, conquis au final. Under Armour 100% authentique, vérifié en boutique.', d:'Il y a 2 semaines'},
  {n:'Mehdi A.', c:'MA', t:'Le Tiro 24 est parfait pour le foot et le quotidien. Prix imbattable vu la qualité.', d:'Il y a 2 semaines'},
  {n:'Jade R.', c:'JR', t:'Emballage soigné, petit mot dans le colis, on sent le souci du détail. Bravo.', d:'Il y a 3 semaines'},
];

// ---------- Utilitaires ----------
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const eur = n => n.toFixed(2).replace('.', ',') + ' €';

// ---------- Preloader ----------
window.addEventListener('load', () => {
  setTimeout(() => $('#preloader').classList.add('done'), 1400);
});

// ---------- Curseur ----------
const dot = $('#cursorDot'), ring = $('#cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function loop(){
  rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
  dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
  requestAnimationFrame(loop);
})();
document.addEventListener('mouseover', e => {
  ring.classList.toggle('hovering', !!e.target.closest('a,button,.product-card,.collection-card'));
});

// ---------- Header ----------
window.addEventListener('scroll', () => {
  $('#header').classList.toggle('scrolled', scrollY > 30);
});

// ---------- Menu mobile ----------
const menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
$$('#mobileMenu a').forEach(a => a.addEventListener('click', () => {
  menuBtn.classList.remove('open'); mobileMenu.classList.remove('open');
}));

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => io.observe(el));

// ---------- Compteurs hero ----------
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    counterIO.unobserve(e.target);
    const target = +e.target.dataset.count;
    const t0 = performance.now();
    (function tick(t){
      const p = Math.min((t - t0) / 1600, 1);
      e.target.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  });
}, { threshold: .5 });
$$('[data-count]').forEach(el => counterIO.observe(el));

// ---------- Rendu produits ----------
const grid = $('#productsGrid');
function savePct(p){ return Math.round((1 - p.price / p.old) * 100); }
function cardHTML(p){
  return `
  <article class="product-card" data-id="${p.id}" data-brand="${p.brand}">
    <div class="pc-visual" style="background:${p.grad}">
      ${p.badge === 'new' ? `<span class="pc-badge new">Nouveau</span>` : ''}
      <span class="pc-art">${p.art}</span>
      <button class="pc-quick" data-qv="${p.id}" aria-label="Aperçu rapide">👁</button>
    </div>
    <div class="pc-info">
      <span class="pc-brand">${p.brand}</span>
      <h3 class="pc-name">${p.name}</h3>
      <div class="pc-price"><b>${eur(p.price)}</b><s>${eur(p.old)}</s><span class="pc-save">-${savePct(p)}%</span></div>
      <button class="pc-add" data-add="${p.id}">Ajouter au panier</button>
    </div>
  </article>`;
}
grid.innerHTML = PRODUCTS.map(cardHTML).join('');

// ---------- Filtres ----------
$$('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
  $$('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilter(btn.dataset.filter);
}));
function applyFilter(brand){
  let shown = 0;
  $$('.product-card').forEach((card, i) => {
    const ok = brand === 'all' || card.dataset.brand === brand;
    card.style.display = ok ? '' : 'none';
    if (ok){ shown++; card.style.animation = 'none'; void card.offsetWidth; card.style.animation = `cardIn .5s ${Math.min(i*0.05,.4)}s cubic-bezier(.2,.8,.2,1) both`; }
  });
  $('#emptyMsg').hidden = shown > 0;
}
// Filtre via cartes collections
$$('.collection-card').forEach(c => c.addEventListener('click', () => {
  const b = c.dataset.brandFilter;
  const btn = $$('.filter-btn').find(x => x.dataset.filter === b);
  if (btn) btn.click();
}));

// ---------- Panier ----------
let cart = JSON.parse(localStorage.getItem('ngk-cart') || '[]');
let promoApplied = localStorage.getItem('ngk-promo') === '1';

function saveCart(){
  localStorage.setItem('ngk-cart', JSON.stringify(cart));
  localStorage.setItem('ngk-promo', promoApplied ? '1' : '0');
  renderCart();
}
function addToCart(id, size, color){
  const p = PRODUCTS.find(x => x.id === id);
  size = size || p.sizes[Math.floor(p.sizes.length/2)];
  color = color || 0;
  const key = `${id}-${size}-${color}`;
  const found = cart.find(i => i.key === key);
  if (found) found.qty++;
  else cart.push({key, id, size, colorIdx:color, qty:1});
  saveCart();
  toast(`${p.name} (${size}) ajouté au panier ✦`);
}
function cartTotals(){
  const sub = cart.reduce((s,i) => s + PRODUCTS.find(p => p.id === i.id).price * i.qty, 0);
  const disc = promoApplied ? sub * 0.10 : 0;
  return { sub, disc, total: sub - disc };
}
function renderCart(){
  const count = cart.reduce((s,i) => s + i.qty, 0);
  $('#cartCount').textContent = count;
  $('#cartTotalItems').textContent = `(${count})`;
  const box = $('#cartItems');
  if (!cart.length){
    box.innerHTML = `<p class="cart-empty">Ton panier est vide.<br>Ajoute un kit et reviens 😉</p>`;
  } else {
    box.innerHTML = cart.map(i => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return `
      <div class="cart-item">
        <div class="ci-visual" style="background:${p.grad}">${p.art}</div>
        <div class="ci-info">
          <b>${p.name}</b>
          <span>${p.brand} · Taille ${i.size}</span>
          <span class="ci-price">${eur(p.price * i.qty)}${i.qty > 1 ? ` ×${i.qty}` : ''}</span>
        </div>
        <button class="ci-remove" data-remove="${i.key}" aria-label="Retirer">✕</button>
      </div>`;
    }).join('');
  }
  const { sub, disc, total } = cartTotals();
  $('#cartSubtotal').textContent = eur(sub);
  $('#cartDiscount').textContent = '-' + eur(disc);
  $('#discountRow').hidden = !promoApplied;
  $('#cartTotal').textContent = eur(total);
}
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) addToCart(+add.dataset.add);
  const rm = e.target.closest('[data-remove]');
  if (rm){ cart = cart.filter(i => i.key !== rm.dataset.remove); saveCart(); }
});

// Ouverture panier
const cartDrawer = $('#cartDrawer'), cartOverlay = $('#cartOverlay');
function toggleCart(open){
  cartDrawer.classList.toggle('open', open);
  cartOverlay.classList.toggle('open', open);
}
$('#cartBtn').addEventListener('click', () => toggleCart(true));
$('#cartClose').addEventListener('click', () => toggleCart(false));
cartOverlay.addEventListener('click', () => toggleCart(false));

// Promo
$('#promoBtn').addEventListener('click', () => {
  const code = $('#promoInput').value.trim().toUpperCase();
  if (code === 'NGK10'){ promoApplied = true; saveCart(); toast('Code NGK10 appliqué : -10% 🎉'); }
  else toast('Code promo invalide');
});
$('#checkoutBtn').addEventListener('click', () => {
  if (!cart.length) return toast('Ton panier est vide');
  toast('✦ Merci ! Redirection vers le paiement…');
});

// ---------- Quick view ----------
const qvModal = $('#qvModal'), qvOverlay = $('#qvOverlay');
let qvProduct = null, qvSize = null, qvColor = 0;
grid.addEventListener('click', e => {
  const qv = e.target.closest('[data-qv]');
  if (!qv) return;
  openQV(+qv.dataset.qv);
});
function openQV(id){
  qvProduct = PRODUCTS.find(p => p.id === id);
  qvSize = qvProduct.sizes[Math.floor(qvProduct.sizes.length/2)];
  qvColor = 0;
  $('#qvVisual').style.background = qvProduct.grad;
  $('#qvVisual').innerHTML = `<span class="qv-art">${qvProduct.art}</span>`;
  $('#qvBrand').textContent = qvProduct.brand;
  $('#qvName').textContent = qvProduct.name;
  $('#qvPrice').innerHTML = `<span>${eur(qvProduct.price)}</span><s>${eur(qvProduct.old)}</s>`;
  $('#qvDesc').textContent = qvProduct.desc;
  $('#qvSizes').innerHTML = qvProduct.sizes.map(s => `<button class="qv-size ${s === qvSize ? 'selected' : ''}" data-size="${s}">${s}</button>`).join('');
  $('#qvColors').innerHTML = qvProduct.colors.map((c,i) => `<button class="qv-color ${i === 0 ? 'selected' : ''}" data-color="${i}" style="background:${c}" aria-label="Coloris"></button>`).join('');
  qvModal.classList.add('open'); qvOverlay.classList.add('open');
}
function closeQV(){ qvModal.classList.remove('open'); qvOverlay.classList.remove('open'); }
$('#qvClose').addEventListener('click', closeQV);
qvOverlay.addEventListener('click', closeQV);
$('#qvSizes').addEventListener('click', e => {
  const b = e.target.closest('[data-size]'); if (!b) return;
  qvSize = b.dataset.size;
  $$('#qvSizes .qv-size').forEach(x => x.classList.toggle('selected', x === b));
});
$('#qvColors').addEventListener('click', e => {
  const b = e.target.closest('[data-color]'); if (!b) return;
  qvColor = +b.dataset.color;
  $$('#qvColors .qv-color').forEach(x => x.classList.toggle('selected', x === b));
});
$('#qvAdd').addEventListener('click', () => { addToCart(qvProduct.id, qvSize, qvColor); closeQV(); toggleCart(true); });

// ---------- Recherche ----------
const searchOverlay = $('#searchOverlay'), searchInput = $('#searchInput'), searchResults = $('#searchResults');
$('#searchBtn').addEventListener('click', () => { searchOverlay.classList.add('open'); setTimeout(() => searchInput.focus(), 100); });
$('#searchClose').addEventListener('click', closeSearch);
searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) closeSearch(); });
function closeSearch(){ searchOverlay.classList.remove('open'); searchInput.value = ''; searchResults.innerHTML = ''; }
searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (q.length < 2){ searchResults.innerHTML = ''; return; }
  const res = PRODUCTS.filter(p => (p.brand + ' ' + p.name).toLowerCase().includes(q)).slice(0, 6);
  searchResults.innerHTML = res.length
    ? res.map(p => `<button class="sr-item" data-sr="${p.id}"><span><small>${p.brand}</small><b>${p.name}</b></span><span>${eur(p.price)}</span></button>`).join('')
    : `<p style="color:var(--muted);text-align:center">Aucun résultat pour « ${searchInput.value} »</p>`;
});
searchResults.addEventListener('click', e => {
  const b = e.target.closest('[data-sr]'); if (!b) return;
  closeSearch();
  const card = document.querySelector(`.product-card[data-id="${b.dataset.sr}"]`);
  card?.scrollIntoView({ behavior:'smooth', block:'center' });
  card.style.borderColor = 'var(--accent)';
  setTimeout(() => card.style.borderColor = '', 1600);
});

// ---------- Avis ----------
const track = $('#reviewsTrack');
track.innerHTML = [...REVIEWS, ...REVIEWS].map(r => `
  <div class="review-card">
    <div class="review-stars">★★★★★</div>
    <p>« ${r.t} »</p>
    <div class="review-who">
      <div class="review-avatar">${r.c}</div>
      <div><b>${r.n}</b><span>Achat vérifié · ${r.d}</span></div>
    </div>
  </div>`).join('');

// ---------- Toast ----------
let toastTimer;
function toast(msg){
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// ---------- Échap global ----------
document.addEventListener('keydown', e => {
  if (e.key === 'Escape'){ closeQV(); closeSearch(); toggleCart(false); mobileMenu.classList.remove('open'); menuBtn.classList.remove('open'); }
});

// Init
renderCart();

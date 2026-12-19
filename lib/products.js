// Données de départ — le dashboard peut les surcharger/étendre (localStorage)
export const SEED_PRODUCTS = [
  { id: 1, img: '/products/p20.jpg', brand: 'Nike', name: 'Ensemble Tech Fleece', price: 89.99, old: 149.99, art: 'TF', grad: 'linear-gradient(135deg,#2a2a2a,#4a4a4a)', badge: 'hot', desc: 'Le Tech Fleece iconique : molleton léger, coupe ajustée, zip intégral. Le kit qui ne se démode jamais.', sizes: ['S', 'M', 'L', 'XL'], colors: ['#1a1a1a', '#5a5a5a', '#0d3b2e'] },
  { id: 2, img: '/products/p3.jpg', brand: '1977', name: 'Ensemble 1977 Signature', price: 74.99, old: 129.99, art: 'FOG', grad: 'linear-gradient(135deg,#3a2f1b,#8a6d3b)', badge: 'hot', desc: 'Le oversize signé Jerry Lorenzo. Coton épais, sérigraphie gothique, tombé parfait.', sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['#2b2b2b', '#d8cfc0', '#3a2f1b'] },
  { id: 3, img: '/products/p25.jpg', brand: 'Under Armour', name: 'Ensemble UA Icon', price: 64.99, old: 99.99, art: 'UA', grad: 'linear-gradient(135deg,#10131c,#2c3e63)', badge: null, desc: 'Performance pure : tissu anti-transpiration, coupe athlétique, logo overstitch.', sizes: ['S', 'M', 'L', 'XL'], colors: ['#10131c', '#1d2b45', '#4a4a4a'] },
  { id: 4, img: '/products/p14.jpg', brand: 'Adidas', name: 'Ensemble Tiro 24', price: 69.99, old: 109.99, art: 'TIRO', grad: 'linear-gradient(135deg,#161616,#3d3d3d)', badge: 'new', desc: 'Le trio training adidas : AEROREADY, pantalon côtelé, les trois bandes à l\'honneur.', sizes: ['S', 'M', 'L', 'XL'], colors: ['#161616', '#ffffff', '#0d2b52'] },
  { id: 5, img: '/products/p21.jpg', brand: 'Nike', name: 'Ensemble Sportswear Club', price: 54.99, old: 84.99, art: 'SW', grad: 'linear-gradient(135deg,#22262e,#454b57)', badge: null, desc: 'Fleece Club Nike : simple, confortable, efficace. Le basique qui va avec tout.', sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['#1f1f1f', '#57504a', '#33404f'] },
  { id: 6, img: '/products/p5.jpg', brand: '1977', name: 'Ensemble 1977 Mono', price: 79.99, old: 139.99, art: 'ESS', grad: 'linear-gradient(135deg,#4a4238,#9c8644)', badge: 'hot', desc: 'Version monochrome du 1977. Coton peigné 320g, coupe relaxed.', sizes: ['M', 'L', 'XL', 'XXL'], colors: ['#1c1c1c', '#c9c2b4', '#6b3f2a'] },
  { id: 7, img: '/products/p26.jpg', brand: 'Under Armour', name: 'Ensemble Rival Fleece', price: 59.99, old: 89.99, art: 'RVL', grad: 'linear-gradient(135deg,#1a1a22,#3d3d52)', badge: null, desc: 'Le Rival Fleece UA : chaleur maximale, poids plume. Parfait pour l\'entraînement comme la ville.', sizes: ['S', 'M', 'L', 'XL'], colors: ['#1a1a22', '#2f2f3d', '#5a2d2d'] },
  { id: 8, img: '/products/p15.jpg', brand: 'Adidas', name: 'Ensemble Beckenbauer', price: 84.99, old: 119.99, art: 'BECK', grad: 'linear-gradient(135deg,#1b2a1b,#2e5a2e)', badge: 'new', desc: 'Le retour du classique 80s : tricot rétro, cols contrastés, style terrace indémodable.', sizes: ['S', 'M', 'L'], colors: ['#1b2a1b', '#16233f', '#3d3d3d'] },
  { id: 9, img: '/products/p24.jpg', brand: 'Nike', name: 'Ensemble Matchday', price: 94.99, old: 154.99, art: 'MD', grad: 'linear-gradient(135deg,#101418,#2d3a46)', badge: 'new', desc: 'Inspiré des vestiaires pro : matières techniques, détails Dri-FIT, look stadium.', sizes: ['S', 'M', 'L', 'XL'], colors: ['#101418', '#1d3040', '#2b2b2b'] },
  { id: 10, img: '/products/p11.jpg', brand: '1977', name: 'Ensemble 1977 Core Fleece', price: 69.99, old: 119.99, art: 'CORE', grad: 'linear-gradient(135deg,#2e2a24,#7a6a4e)', badge: null, desc: 'Core 1977 : la porte d\'entrée parfaite dans l\'univers Fear of God.', sizes: ['S', 'M', 'L', 'XL'], colors: ['#2e2a24', '#8f887b', '#111111'] },
  { id: 11, img: '/products/p27.jpg', brand: 'Under Armour', name: 'Ensemble Tech 2.0', price: 66.99, old: 99.99, art: 'T2.0', grad: 'linear-gradient(135deg,#141920,#31435f)', badge: null, desc: 'UA Tech à séchage rapide, ultra léger. Conçu pour bouger, stylé pour sortir.', sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['#141920', '#28364a', '#3f3f3f'] },
  { id: 12, img: '/products/p2.jpg', brand: 'Adidas', name: 'Ensemble Adicolor', price: 74.99, old: 114.99, art: 'ADC', grad: 'linear-gradient(135deg,#20161a,#5a2a3d)', badge: null, desc: 'Adicolor Classics : l\'héritage trefoil dans une palette de coloris profonds.', sizes: ['S', 'M', 'L', 'XL'], colors: ['#20161a', '#16323f', '#2e2e2e'] },
];

export const REVIEWS = [
  { n: 'Karim B.', c: 'XB', t: 'Colis reçu en 2 jours, ensemble Nike impeccable. Taille conforme, je recommande à 100%.', d: 'Il y a 3 jours' },
  { n: 'Lina M.', c: 'LM', t: 'Le 1977 (FOG) est de qualité folle pour le prix. Mon 3ème achat chez NGK.', d: 'Il y a 1 semaine' },
  { n: 'Yanis T.', c: 'YT', t: 'Service client au top, échange de taille fait en 48h sans frais. Rien à dire.', d: 'Il y a 1 semaine' },
  { n: 'Sarah K.', c: 'SK', t: 'Skeptic au début, conquis au final. Under Armour 100% authentique, vérifié en boutique.', d: 'Il y a 2 semaines' },
  { n: 'Mehdi A.', c: 'MA', t: 'Le Tiro 24 est parfait pour le foot et le quotidien. Prix imbattable vu la qualité.', d: 'Il y a 2 semaines' },
  { n: 'Jade R.', c: 'JR', t: 'Emballage soigné, petit mot dans le colis, on sent le souci du détail. Bravo.', d: 'Il y a 3 semaines' },
];

export const eur = n => n.toFixed(2).replace('.', ',') + ' €';
export const savePct = p => Math.round((1 - p.price / p.old) * 100);

# NGK KITS — Déploiement sur Cloudflare

Le site est un **Next.js en export statique** (`output: 'export'`) : le build produit
un dossier `out/` (HTML/CSS/JS pur, zéro serveur) que Cloudflare Pages sert depuis
son CDN — gratuit, ultra rapide, parfait pour ce projet.

## Option A — Déploiement direct en ligne de commande (le plus rapide)

```bash
npm run deploy
```

Cette commande fait `next build` puis déploie `out/` avec Wrangler.
La première fois, Wrangler te demandera de te connecter à ton compte Cloudflare
(une fenêtre navigateur s'ouvre — crée un compte gratuit si besoin).

Tu obtiens une URL du type `https://xxxx.ngk-kits.pages.dev`.

## Option B — Via Git (déploiement automatique à chaque push)

1. Pousse ce dossier dans un repo GitHub/GitLab.
2. Va sur [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Paramètres de build :
   - **Framework preset** : `Next.js (Static HTML Export)`
   - **Build command** : `npx next build`
   - **Build output directory** : `out`
4. **Save and Deploy** — chaque push sur `main` redéploie automatiquement.

## Option C — Drag & drop (sans Git ni CLI)

1. `npm run build`
2. Va sur Cloudflare → Workers & Pages → Create → Pages → **Upload assets**
3. Glisse le dossier `out/`.

## Domaine personnalisé

Dans Cloudflare Pages → ton projet → **Custom domains** → ajoute ton domaine
(s'il est déjà sur Cloudflare, c'est automatique, HTTPS inclus).

## Structure du projet

```
app/
  page.js                 → la boutique (hero, collections, produits, panier…)
  dashboard/page.js       → dashboard vendeur (stats, CRUD produits, commandes)
  layout.js, globals.css  → design system global
components/               → Header, Hero, Shop, CartDrawer, SearchOverlay…
lib/
  products.js             → catalogue de départ (12 kits) + avis
  store.jsx               → état global : panier, produits, commandes (localStorage)
next.config.mjs           → export statique pour Cloudflare
wrangler.toml             → config Cloudflare Pages
legacy-static/            → l'ancienne version HTML/CSS/JS (avant Next.js)
```

## Développement local

```bash
npm run dev      # http://localhost:3000
npm run build    # génère le site statique dans out/
npx serve out    # prévisualiser l'export comme en production
```

## À savoir

- Le dashboard et le panier utilisent **localStorage** : chaque navigateur a ses
  propres données (commandes test, modifications de catalogue). Pour un vrai
  backend multi-appareils, on pourra brancher **Cloudflare D1/KV** plus tard —
  la structure du store est prête pour ça.
- Le dashboard est accessible sur `/dashboard` (lien aussi dans le footer).
  Pour le protéger, on pourra ajouter Cloudflare Access (gratuit) en 2 minutes.

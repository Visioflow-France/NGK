export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <a href="/" className="logo">NGK<em>Kits</em></a>
          <p>Ensembles streetwear &amp; sport authentiques, sélectionnés avec obsession. Livraison 48h partout en France.</p>
          <div className="socials" style={{ marginTop: '1rem' }}>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="TikTok">TT</a>
            <a href="#" aria-label="Snapchat">SC</a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Boutique</h4>
          <a href="/boutique.html">Tous les produits</a>
          <a href="/boutique.html?marque=Nike">Nike</a>
          <a href="/boutique.html?marque=1977">1977</a>
          <a href="/boutique.html?marque=Under%20Armour">Under Armour</a>
          <a href="/boutique.html?marque=Adidas">Adidas</a>
        </div>
        <div className="footer-col">
          <h4>Aide</h4>
          <a href="/contact.html">Livraison &amp; retours</a>
          <a href="/contact.html">Guide des tailles</a>
          <a href="/avis.html">Avis clients</a>
          <a href="/contact.html">Nous contacter</a>
        </div>
        <div className="footer-col">
          <h4>Espace vendeur</h4>
          <a href="/dashboard.html">Dashboard</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 NGK Kits — Tous droits réservés</span>
        <span>Paiement sécurisé 💳</span>
      </div>
    </footer>
  );
}

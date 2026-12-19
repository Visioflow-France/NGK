import './globals.css';
import { StoreProvider } from '@/lib/store';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CategoryDrawer from '@/components/CategoryDrawer';
import CartDrawer from '@/components/CartDrawer';
import SearchOverlay from '@/components/SearchOverlay';
import Toast from '@/components/Toast';
import RevealInit from '@/components/RevealInit';

export const metadata = {
  title: 'NGK — New Gen Kits · Ensembles Nike, 1977, Under Armour & Adidas',
  description: 'Ensembles streetwear et sport authentiques à prix cassés. Livraison 48h en France.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <StoreProvider>
          <Header />
          <CategoryDrawer />
          {children}
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <Toast />
          <RevealInit />
        </StoreProvider>
      </body>
    </html>
  );
}

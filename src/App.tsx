import { useEffect, useState } from 'react';
import { siteConfig } from './config/siteConfig';
import { useScrollParallax } from './hooks/useScrollParallax';
import productsData from './data/products.json';
import { ListItem, Product, ProductColor } from './utils/whatsapp';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { Services } from './components/Services';
import { CustomOrderBuilder } from './components/CustomOrderBuilder';
import { OffersCarousel } from './components/OffersCarousel';
import { ShopByFit } from './components/ShopByFit';
import { Catalog } from './components/Catalog';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ZipperDivider } from './components/ZipperDivider';
import { HowItWorks } from './components/HowItWorks';
import { BulkBanner } from './components/BulkBanner';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { OrderListDrawer } from './components/OrderListDrawer';

const products = productsData as Product[];

export function App() {
  useScrollParallax();
  const [selectedFit, setSelectedFit] = useState<string>('all');
  const [orderList, setOrderList] = useState<ListItem[]>([]);
  const [activeItem, setActiveItem] = useState<{
    product: Product;
    colorIdx: number;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Support browser back/forward navigation and navbar anchor jumps from item page
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      const match = hash.match(/^#item\/([^?]+)(?:\?color=(\d+))?/);
      if (match) {
        const found = products.find((p) => p.id === match[1]);
        if (found) {
          setActiveItem({
            product: found,
            colorIdx: Number(match[2] || 0),
          });
          return;
        }
      }
      setActiveItem(null);
      if (hash && hash !== '#top') {
        const targetId = hash.slice(1);
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openItemPage = (product: Product, colorIdx: number) => {
    window.location.hash = `#item/${product.id}?color=${colorIdx}`;
    setActiveItem({ product, colorIdx });
  };

  const closeItemPage = () => {
    window.location.hash = '#catalog';
    setActiveItem(null);
    window.setTimeout(() => {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAddToList = (
    product: Product,
    color: ProductColor,
    size?: string,
    qty = 1
  ) => {
    setOrderList((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.color.name === color.name &&
          item.size === size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(10, next[idx].quantity + qty),
        };
        return next;
      }
      return [...prev, { product, color, size, quantity: Math.min(10, qty) }];
    });
    showToast(
      `Added ${qty} × ${product.name} (${color.name}${size ? `, ${size}` : ''})`
    );
  };

  const handleUpdateQty = (
    productId: string,
    colorName: string,
    size: string | undefined,
    delta: number
  ) => {
    setOrderList((prev) =>
      prev.map((item) =>
        item.product.id === productId &&
        item.color.name === colorName &&
        item.size === size
          ? {
              ...item,
              quantity: Math.max(1, Math.min(10, item.quantity + delta)),
            }
          : item
      )
    );
  };

  const isInCart = (productId: string, colorName: string, size: string) =>
    orderList.some(
      (item) =>
        item.product.id === productId &&
        item.color.name === colorName &&
        item.size === size
    );

  const handleRemoveItem = (
    productId: string,
    colorName: string,
    size: string | undefined
  ) => {
    setOrderList((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.color.name === colorName &&
            item.size === size
          )
      )
    );
  };

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        {activeItem ? (
          <ProductDetailPage
            product={activeItem.product}
            initialColorIdx={activeItem.colorIdx}
            onBack={closeItemPage}
            isInCart={isInCart}
            onAddToList={handleAddToList}
          />
        ) : (
          <>
            <Hero />
            <Ticker />
            <Services />
            <CustomOrderBuilder />
            <OffersCarousel />
            {siteConfig.features.showShopByFit && (
              <ShopByFit onSelectFit={setSelectedFit} />
            )}
            <Catalog
              products={products}
              selectedFit={selectedFit}
              onSelectFit={setSelectedFit}
              onQuickView={openItemPage}
            />
            <ZipperDivider />
            <HowItWorks />
            <BulkBanner />
            <Testimonials />
          </>
        )}
      </main>
      <Footer />
      <OrderListDrawer
        items={orderList}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={() => setOrderList([])}
      />
      {toast && (
        <div className="zo-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
      <FloatingWhatsApp />
    </>
  );
}

export default App;
